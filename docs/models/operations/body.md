# Body


## Supported Types

### `tenanted.RegistrationCreate`

```typescript
const value: tenanted.RegistrationCreate = {
  countryCode: "US",
  stateCode: "CA",
  stateName: "California",
  publicFilingFrequencyEnum: "QUARTERLY",
  registrationDate: new RFCDate("2026-01-01"),
  registrationEmail: "tax@example.com",
  createFilingsFrom: new RFCDate("2026-01-01"),
  salesTaxId: "123-456789",
  periodEndMonth: 2,
  securityQuestions: [
    {
      question: "What was the name of your first pet?",
      answer: "Rex",
    },
  ],
  jurisdictionSpecificFields: {
    "businessName": "Example Inc",
    "registrationType": "SALES_TAX",
  },
};
```

### `tenanted.SstRegistrationCreate`

```typescript
const value: tenanted.SstRegistrationCreate = {
  registrationImportType: "SST",
  username: "Eleanore.Hartmann",
  password: "SWzuMgpl5rJ5OwS",
};
```

### `tenanted.OssRegistrationCreate`

```typescript
const value: tenanted.OssRegistrationCreate = {
  registrationImportType: "OSS",
  ossMemberStateOfIdentificationCode: "IE",
  securityQuestions: [
    {
      question: "What was the name of your first pet?",
      answer: "Rex",
    },
  ],
};
```

### `tenanted.RegistrationRegisterRequest`

```typescript
const value: tenanted.RegistrationRegisterRequest = {
  registrationImportType: "DIRECT_REQUEST",
  countryCode: "US",
  stateCode: "CA",
  locality: "DELTA",
  registrationDate: new RFCDate("2026-01-01"),
  registrationEmail: "tax@example.com",
};
```

