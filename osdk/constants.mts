export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4610" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-461-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.commissionbrokerageisic4610" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4610" as const;
export const ONTOLOGY_DISPLAY_NAME = "Commission Brokerage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4610 wholesale-on-a-fee-or-contract-basis commission brokerage covering mandate intake, principal-diligence verification, deal confirmation, and commission-invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/commission-brokerage-isic-4610-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MandateRecord": "entityId",
  "PrincipalDiligence": "entityId",
  "DealConfirmation": "entityId",
  "CommissionInvoice": "entityId",
  "BrokeragePhase": "entityId",
  "GovernanceLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-mandate": {
    "objectType": "MandateRecord",
    "primaryKey": "entityId"
  },
  "run-diligence": {
    "objectType": "PrincipalDiligence",
    "primaryKey": "entityId"
  },
  "confirm-deal": {
    "objectType": "DealConfirmation",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "CommissionInvoice",
    "primaryKey": "entityId"
  },
  "advance-phase": {
    "objectType": "BrokeragePhase",
    "primaryKey": "entityId"
  },
  "log-governance-event": {
    "objectType": "GovernanceLedger",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
