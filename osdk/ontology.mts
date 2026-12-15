import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8130 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSiteContract = defineObject({
  apiName: "SiteContract",
  displayName: "Site Contract",
  pluralDisplayName: "Site Contracts",
  description: "A registered contract governing ongoing care and maintenance of a specific grounds site, including scope boundaries, chemical treatment allowances, and water-stewardship constraint",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    siteAddress: str(),
    contractStart: ts(),
    contractEnd: ts(),
    chemicalAllowed: bool(),
    irrigationScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApplicatorLicense = defineObject({
  apiName: "ApplicatorLicense",
  displayName: "Applicator License",
  pluralDisplayName: "Applicator Licenses",
  description: "A licensing record for an individual authorized to apply pesticides or herbicides, including certification level, expiry tracking, and equipment calibration status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseeName: str(),
    licenseNumber: str(),
    certificationLevel: str(),
    licenseExpiry: ts(),
    equipmentCalibrated: bool(),
    lastCalibrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareOperation = defineObject({
  apiName: "CareOperation",
  displayName: "Care Operation",
  pluralDisplayName: "Care Operations",
  description: "A single dispatched care operation (mowing, trimming, irrigation management, or chemical application) executed at a site, governed by the landscape-care governor's hard gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    roboticsAssisted: bool(),
    windSpeedBuffer: dbl(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual member of the landscape care crew, with role assignment, safety training records, and dispatch eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    role: str(),
    safetyTrainingComplete: bool(),
    dispatchEligible: bool(),
    hireDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIrrigationComplianceRecord = defineObject({
  apiName: "IrrigationComplianceRecord",
  displayName: "Irrigation Compliance Record",
  pluralDisplayName: "Irrigation Compliance Records",
  description: "A compliance tracking record for irrigation management activities at a site, ensuring water-stewardship requirements are met.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    complianceCode: str(),
    waterUsageLiters: dbl(),
    complianceDate: ts(),
    violationFlag: bool(),
    stewardshipScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentHistory = defineObject({
  apiName: "TreatmentHistory",
  displayName: "Treatment History",
  pluralDisplayName: "Treatment Historys",
  description: "A persistent record of chemical or non-chemical treatments applied to a site, forming the grounds-maintenance company's own treatment history rather than a rented platform record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    treatmentType: str(),
    productIdentifier: str(),
    applicationDate: ts(),
    dosagePerHectare: dbl(),
    reentryIntervalHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteContractOperations = defineLink({
  apiName: "siteContractOperations",
  one: {
    object: objSiteContract,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareOperation,
    metadata: {
      apiName: "siteContract",
      displayName: "siteContract",
      pluralDisplayName: "siteContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicatorLicenseOperations = defineLink({
  apiName: "applicatorLicenseOperations",
  one: {
    object: objApplicatorLicense,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareOperation,
    metadata: {
      apiName: "applicatorLicense",
      displayName: "applicatorLicense",
      pluralDisplayName: "applicatorLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewMemberOperations = defineLink({
  apiName: "crewMemberOperations",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareOperation,
    metadata: {
      apiName: "crewMember",
      displayName: "crewMember",
      pluralDisplayName: "crewMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteContractIrrigationRecords = defineLink({
  apiName: "siteContractIrrigationRecords",
  one: {
    object: objSiteContract,
    metadata: {
      apiName: "irrigationRecords",
      displayName: "irrigationRecords",
      pluralDisplayName: "irrigationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIrrigationComplianceRecord,
    metadata: {
      apiName: "siteContract",
      displayName: "siteContract",
      pluralDisplayName: "siteContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCareOperationTreatmentHistory = defineLink({
  apiName: "careOperationTreatmentHistory",
  one: {
    object: objCareOperation,
    metadata: {
      apiName: "treatmentRecords",
      displayName: "treatmentRecords",
      pluralDisplayName: "treatmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentHistory,
    metadata: {
      apiName: "careOperation",
      displayName: "careOperation",
      pluralDisplayName: "careOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSiteContract = defineCreateObjectAction({
  objectType: objSiteContract,
  apiName: "register-site-contract",
  displayName: "Register Site Contract",
  description: "Registers a new site contract with scope boundaries, chemical allowances, and irrigation compliance scope. Required before any care operation can be proposed for the site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    siteAddress: reqStr(),
    contractStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeCareOperation = defineCreateObjectAction({
  objectType: objCareOperation,
  apiName: "propose-care-operation",
  displayName: "Propose Care Operation",
  description: "Submits a proposed care operation (mowing, trimming, irrigation, or chemical application) for governor evaluation. The landscape-care governor evaluates hard gates including applic",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCareOperation = defineCreateObjectAction({
  objectType: objCareOperation,
  apiName: "approve-care-operation",
  displayName: "Approve Care Operation",
  description: "Approves a proposed care operation after all governor hard gates have been satisfied. Transitions the operation status from proposed to approved and records the approving operator",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordIrrigationCompliance = defineCreateObjectAction({
  objectType: objIrrigationComplianceRecord,
  apiName: "record-irrigation-compliance",
  displayName: "Record Irrigation Compliance",
  description: "Records an irrigation compliance check for a site, capturing water usage, stewardship score, and any violation flags detected during the irrigation cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    complianceCode: reqStr(),
    waterUsageLiters: reqDbl(),
    complianceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogTreatmentApplication = defineCreateObjectAction({
  objectType: objTreatmentHistory,
  apiName: "log-treatment-application",
  displayName: "Log Treatment Application",
  description: "Logs a chemical or non-chemical treatment application against a care operation, recording product details, dosage, and reentry interval for the company's own treatment history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    treatmentType: reqStr(),
    productIdentifier: reqStr(),
    applicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCrewDispatchEligibility = defineCreateObjectAction({
  objectType: objCrewMember,
  apiName: "update-crew-dispatch-eligibility",
  displayName: "Update Crew Dispatch Eligibility",
  description: "Updates a crew member's dispatch eligibility based on safety training completion, license status, or role changes. Revokes eligibility if required certifications have lapsed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    role: reqStr(),
    safetyTrainingComplete: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
