export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-trading" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-trading-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oiltradingmurakumo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilTrading" as const;
export const ONTOLOGY_DISPLAY_NAME = "Murakumo Oil Trading Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for oil trading operations covering crude oil positions, trade orders, pipeline logistics, and settlement within the Murakumo trading platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-trading-murakumo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrudeOilPosition": "entityId",
  "TradeOrder": "entityId",
  "PipelineLogistics": "entityId",
  "SettlementRecord": "entityId",
  "RefinerySchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-trade-order": {
    "objectType": "TradeOrder",
    "primaryKey": "entityId"
  },
  "execute-trade-order": {
    "objectType": "TradeOrder",
    "primaryKey": "entityId"
  },
  "reconcile-settlement": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "activate-refinery-schedule": {
    "objectType": "RefinerySchedule",
    "primaryKey": "entityId"
  },
  "inspect-pipeline-segment": {
    "objectType": "PipelineLogistics",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
