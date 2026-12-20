#!/usr/bin/env node
/**
 * Fail if generated output.yaml drifts from the documented public SDK surface.
 *
 * Allowed operations are the union of:
 *   - customer-endpoints.json
 *   - tenanted-endpoints.json, minus partner-only operations per
 *     partner-surface.mjs (same rule as developer-docs)
 *
 * developer-docs is authoritative. The JSON and partner-surface copies under
 * .speakeasy/allowlists/ are vendored for CI.
 *
 * Usage:
 *   node scripts/check-sdk-surface.mjs
 *   node scripts/check-sdk-surface.mjs --spec output.yaml
 *   node scripts/check-sdk-surface.mjs --self-test
 */

import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { isPartnerSurface } from "../.speakeasy/allowlists/partner-surface.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const HTTP_METHODS = new Set([
  "get",
  "put",
  "post",
  "patch",
  "delete",
  "head",
  "options",
  "trace",
]);
const TENANTED_FEED_RE =
  /docs\.trykintsugi\.com\/reference\/tenanted-\d{4}-\d{2}-\d{2}\.json|modelNamespace:\s*tenanted/;

function parseArgs(argv) {
  const args = {
    spec: join(ROOT, "output.yaml"),
    workflow: join(ROOT, ".speakeasy/workflow.yaml"),
    customerAllowlist: join(ROOT, ".speakeasy/allowlists/customer-endpoints.json"),
    tenantedAllowlist: join(ROOT, ".speakeasy/allowlists/tenanted-endpoints.json"),
    requireTenanted: null,
    selfTest: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--self-test") args.selfTest = true;
    else if (arg === "--spec") args.spec = resolve(argv[++i]);
    else if (arg === "--workflow") args.workflow = resolve(argv[++i]);
    else if (arg === "--customer-allowlist") args.customerAllowlist = resolve(argv[++i]);
    else if (arg === "--tenanted-allowlist") args.tenantedAllowlist = resolve(argv[++i]);
    else if (arg === "--require-tenanted") args.requireTenanted = true;
    else if (arg === "--no-require-tenanted") args.requireTenanted = false;
    else if (arg === "--help" || arg === "-h") {
      console.log(`Usage: node scripts/check-sdk-surface.mjs [--spec output.yaml] [--self-test]`);
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return args;
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function opKey(method, path) {
  return `${method.toLowerCase()} ${path}`;
}

function unquote(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/**
 * Extract operations from a Speakeasy-generated OpenAPI YAML document without
 * a YAML library. Relies on the generator's stable indentation: paths at 2
 * spaces, methods at 4, tags as a list under the operation.
 */
export function parseOpenApiOperations(yamlText) {
  const lines = yamlText.split(/\r?\n/);
  const operations = [];
  let inPaths = false;
  let currentPath = null;
  let current = null;
  let inTags = false;
  let tagsIndent = 0;

  const finish = () => {
    if (current) operations.push(current);
    current = null;
    inTags = false;
  };

  for (const raw of lines) {
    if (!inPaths) {
      if (/^paths:\s*$/.test(raw)) inPaths = true;
      continue;
    }
    if (raw.length > 0 && !/^\s/.test(raw) && !raw.startsWith("#")) {
      finish();
      break;
    }

    const pathMatch = raw.match(/^  (?! )("?\/[^"]+"?|'?\/[^']+'?):\s*$/);
    if (pathMatch) {
      finish();
      currentPath = unquote(pathMatch[1]);
      continue;
    }

    const methodMatch = raw.match(/^    ([A-Za-z]+):\s*$/);
    if (methodMatch && currentPath && HTTP_METHODS.has(methodMatch[1].toLowerCase())) {
      finish();
      current = {
        method: methodMatch[1].toLowerCase(),
        path: currentPath,
        tags: [],
      };
      continue;
    }

    if (!current) continue;

    const tagsHeader = raw.match(/^(\s+)tags:\s*$/);
    if (tagsHeader) {
      inTags = true;
      tagsIndent = tagsHeader[1].length;
      continue;
    }

    if (inTags) {
      const tagItem = raw.match(/^(\s+)-\s+(.*)$/);
      if (tagItem && tagItem[1].length > tagsIndent) {
        current.tags.push(unquote(tagItem[2]));
        continue;
      }
      if (raw.trim() !== "" && (/^\s+/.exec(raw)?.[0].length ?? 0) <= tagsIndent) {
        inTags = false;
      }
    }
  }
  finish();
  return operations;
}

function loadAllowlist(path) {
  const entries = readJson(path);
  if (!Array.isArray(entries)) {
    throw new Error(`${path} must be a JSON array of { method, path }`);
  }
  return entries.map((entry) => ({
    method: String(entry.method).toLowerCase(),
    path: String(entry.path),
  }));
}

export function publicTenantedAllowlist(entries, specOperations) {
  const tagsByKey = new Map(
    specOperations.map((op) => [opKey(op.method, op.path), op.tags ?? []]),
  );
  return entries.filter((entry) => {
    const tags = tagsByKey.get(opKey(entry.method, entry.path)) ?? [];
    return !isPartnerSurface({ path: entry.path, tags });
  });
}

export function checkSurface({
  specText,
  workflowText = "",
  customerAllowlist,
  tenantedAllowlist,
  requireTenanted = null,
}) {
  const operations = parseOpenApiOperations(specText);
  const customer = loadAllowlistFromEntries(customerAllowlist);
  const tenantedPublic = publicTenantedAllowlist(
    loadAllowlistFromEntries(tenantedAllowlist),
    operations,
  );

  const customerKeys = new Set(customer.map((e) => opKey(e.method, e.path)));
  const tenantedKeys = new Set(tenantedPublic.map((e) => opKey(e.method, e.path)));
  const allowed = new Set([...customerKeys, ...tenantedKeys]);
  const generated = new Map(
    operations.map((op) => [opKey(op.method, op.path), op]),
  );

  const extras = [];
  for (const op of operations) {
    const key = opKey(op.method, op.path);
    if (isPartnerSurface({ path: op.path, tags: op.tags })) {
      extras.push(`${key} (partner-only)`);
      continue;
    }
    if (!allowed.has(key)) extras.push(key);
  }

  const missingCustomer = [...customerKeys].filter((key) => !generated.has(key));

  const specHasTenanted = operations.some((op) => tenantedKeys.has(opKey(op.method, op.path)));
  const workflowHasTenanted = TENANTED_FEED_RE.test(workflowText);
  const tenantedRequired =
    requireTenanted === null ? specHasTenanted || workflowHasTenanted : requireTenanted;

  const missingTenanted = tenantedRequired
    ? [...tenantedKeys].filter((key) => !generated.has(key))
    : [];

  const errors = [];
  if (extras.length) {
    errors.push(
      `output.yaml contains ${extras.length} operation(s) outside the documented public surface:\n  - ${extras.join("\n  - ")}`,
    );
  }
  if (missingCustomer.length) {
    errors.push(
      `documented customer operations missing from output.yaml (${missingCustomer.length}):\n  - ${missingCustomer.join("\n  - ")}`,
    );
  }
  if (missingTenanted.length) {
    errors.push(
      `documented public Tenanted operations missing from output.yaml (${missingTenanted.length}):\n  - ${missingTenanted.join("\n  - ")}`,
    );
  }

  return {
    ok: errors.length === 0,
    errors,
    counts: {
      generated: operations.length,
      customerAllowlist: customerKeys.size,
      tenantedPublicAllowlist: tenantedKeys.size,
      generatedCustomer: [...generated.keys()].filter((k) => customerKeys.has(k)).length,
      generatedTenanted: [...generated.keys()].filter((k) => tenantedKeys.has(k)).length,
      tenantedRequired,
    },
  };
}

function loadAllowlistFromEntries(entriesOrPath) {
  if (Array.isArray(entriesOrPath)) {
    return entriesOrPath.map((entry) => ({
      method: String(entry.method).toLowerCase(),
      path: String(entry.path),
    }));
  }
  return loadAllowlist(entriesOrPath);
}

function operationsToYaml(entries, extraOps = []) {
  const byPath = new Map();
  for (const entry of [...entries, ...extraOps]) {
    if (!byPath.has(entry.path)) byPath.set(entry.path, []);
    byPath.get(entry.path).push(entry);
  }
  const lines = ["openapi: 3.1.0", "info:", "  title: fixture", "  version: 0.0.0", "paths:"];
  for (const [path, ops] of byPath) {
    lines.push(`  ${path}:`);
    for (const op of ops) {
      lines.push(`    ${op.method}:`);
      lines.push("      tags:");
      for (const tag of op.tags ?? ["Fixture"]) {
        lines.push(`        - ${JSON.stringify(tag)}`);
      }
      lines.push(`      operationId: ${op.method}_${path.replace(/\W+/g, "_")}`);
    }
  }
  return `${lines.join("\n")}\n`;
}

function runSelfTest(args) {
  const customer = loadAllowlist(args.customerAllowlist);
  const tenanted = loadAllowlist(args.tenantedAllowlist);
  const dir = mkdtempSync(join(tmpdir(), "sdk-surface-"));
  const failures = [];

  const expect = (name, result, shouldPass) => {
    if (result.ok !== shouldPass) {
      failures.push(
        `${name}: expected ${shouldPass ? "pass" : "fail"}, got ${result.ok ? "pass" : "fail"}${
          result.errors.length ? `\n${result.errors.join("\n")}` : ""
        }`,
      );
    } else {
      console.log(`self-test ok: ${name}`);
    }
  };

  const customerOnly = operationsToYaml(customer);
  expect(
    "customer-only fixture passes when Tenanted is not required",
    checkSurface({
      specText: customerOnly,
      customerAllowlist: customer,
      tenantedAllowlist: tenanted,
      requireTenanted: false,
    }),
    true,
  );

  expect(
    "customer-only fixture fails when Tenanted input is required",
    checkSurface({
      specText: customerOnly,
      customerAllowlist: customer,
      tenantedAllowlist: tenanted,
      requireTenanted: true,
    }),
    false,
  );

  const merged = operationsToYaml([...customer, ...tenanted]);
  expect(
    "merged customer+tenanted fixture passes",
    checkSurface({
      specText: merged,
      customerAllowlist: customer,
      tenantedAllowlist: tenanted,
      requireTenanted: true,
    }),
    true,
  );

  const extra = operationsToYaml(customer, [
    { method: "get", path: "/internal/secret", tags: ["Internal"] },
  ]);
  expect(
    "extra undocumented operation fails",
    checkSurface({
      specText: extra,
      customerAllowlist: customer,
      tenantedAllowlist: tenanted,
      requireTenanted: false,
    }),
    false,
  );

  const missingCustomer = operationsToYaml(customer.slice(1));
  expect(
    "missing documented customer operation fails",
    checkSurface({
      specText: missingCustomer,
      customerAllowlist: customer,
      tenantedAllowlist: tenanted,
      requireTenanted: false,
    }),
    false,
  );

  const partnerLeak = operationsToYaml([...customer, ...tenanted], [
    { method: "get", path: "/portfolio/summary", tags: ["Portfolio"] },
  ]);
  expect(
    "partner-only Tenanted operation fails",
    checkSurface({
      specText: partnerLeak,
      customerAllowlist: customer,
      tenantedAllowlist: tenanted,
      requireTenanted: true,
    }),
    false,
  );

  const current = checkSurface({
    specText: readFileSync(args.spec, "utf8"),
    workflowText: "",
    customerAllowlist: customer,
    tenantedAllowlist: tenanted,
    requireTenanted: false,
  });
  // Current output.yaml may be customer-only or already merged. Either is fine
  // as long as it stays inside the public allowlists and keeps customer ops.
  expect("current output.yaml stays within the public allowlists", current, true);

  writeFileSync(join(dir, "customer-only.yaml"), customerOnly);
  if (failures.length) {
    console.error(failures.join("\n\n"));
    process.exit(1);
  }
  console.log(`self-test fixtures written under ${dir}`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.selfTest) {
    runSelfTest(args);
    return;
  }

  const result = checkSurface({
    specText: readFileSync(args.spec, "utf8"),
    workflowText: readFileSync(args.workflow, "utf8"),
    customerAllowlist: args.customerAllowlist,
    tenantedAllowlist: args.tenantedAllowlist,
    requireTenanted: args.requireTenanted,
  });

  const { counts } = result;
  console.log(
    `generated=${counts.generated} customer=${counts.generatedCustomer}/${counts.customerAllowlist} tenanted=${counts.generatedTenanted}/${counts.tenantedPublicAllowlist} tenantedRequired=${counts.tenantedRequired}`,
  );
  if (!result.ok) {
    console.error(result.errors.join("\n\n"));
    process.exit(1);
  }
  console.log("SDK surface check passed");
}

const isDirectRun = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isDirectRun) {
  main();
}
