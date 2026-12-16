export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-trading" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-trading-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oiltradingitonami" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilTrading" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Oil Trading Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for crude oil trade order lifecycle, refinery scheduling, pipeline logistics, and settlement reconciliation within the Itonami energy trading platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "oilTradingItonamiToRepositoryAnchor",
    "fromObject": "TradeOrder",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "oilTradingItonamiToCanonicalParent",
    "fromObject": "TradeOrder",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-trading-itonami-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeOrder": "entityId",
  "CrudeOilPosition": "entityId",
  "RefinerySchedule": "entityId",
  "PipelineLogistics": "entityId",
  "SettlementRecord": "entityId"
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
  "activate-refinery-schedule": {
    "objectType": "RefinerySchedule",
    "primaryKey": "entityId"
  },
  "inspect-pipeline-segment": {
    "objectType": "PipelineLogistics",
    "primaryKey": "entityId"
  },
  "reconcile-settlement": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
