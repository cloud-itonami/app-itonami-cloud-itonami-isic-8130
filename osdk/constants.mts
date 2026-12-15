export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8130" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-813-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.landscapecaremaintenance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8130" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Landscape Care and Maintenance Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8130 landscape care and maintenance service activities covering applicator licensing, irrigation compliance, robotics-assisted operations, and crew dispatch for community groun" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/landscape-care-maintenance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SiteContract": "entityId",
  "ApplicatorLicense": "entityId",
  "CareOperation": "entityId",
  "CrewMember": "entityId",
  "IrrigationComplianceRecord": "entityId",
  "TreatmentHistory": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-site-contract": {
    "objectType": "SiteContract",
    "primaryKey": "entityId"
  },
  "propose-care-operation": {
    "objectType": "CareOperation",
    "primaryKey": "entityId"
  },
  "approve-care-operation": {
    "objectType": "CareOperation",
    "primaryKey": "entityId"
  },
  "record-irrigation-compliance": {
    "objectType": "IrrigationComplianceRecord",
    "primaryKey": "entityId"
  },
  "log-treatment-application": {
    "objectType": "TreatmentHistory",
    "primaryKey": "entityId"
  },
  "update-crew-dispatch-eligibility": {
    "objectType": "CrewMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
