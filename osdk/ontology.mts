import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeOrder = defineObject({
  apiName: "TradeOrder",
  displayName: "Trade Order",
  pluralDisplayName: "Trade Orders",
  description: "A crude oil trade order submitted through the Itonami trading desk, tracking execution state and pricing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    barrelCount: int(),
    pricePerBarrel: dbl(),
    submittedAt: ts(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrudeOilPosition = defineObject({
  apiName: "CrudeOilPosition",
  displayName: "Crude Oil Position",
  pluralDisplayName: "Crude Oil Positions",
  description: "An open or closed position in crude oil futures or physical delivery contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    positionCode: str(),
    netBarrels: int(),
    averageCostPerBarrel: dbl(),
    isClosed: bool(),
    openedAt: ts(),
    crudeGrade: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefinerySchedule = defineObject({
  apiName: "RefinerySchedule",
  displayName: "Refinery Schedule",
  pluralDisplayName: "Refinery Schedules",
  description: "A refinery processing schedule defining throughput windows and product yield targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleCode: str(),
    throughputCapacity: int(),
    yieldRate: dbl(),
    isActive: bool(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineLogistics = defineObject({
  apiName: "PipelineLogistics",
  displayName: "Pipeline Logistics",
  pluralDisplayName: "Pipeline Logisticses",
  description: "A pipeline segment record tracking crude oil movement between refineries and terminals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentCode: str(),
    distanceKm: dbl(),
    currentFlowRate: dbl(),
    isOperational: bool(),
    lastInspectedAt: ts(),
    originTerminal: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A financial settlement record reconciling trade orders against delivered volumes and pricing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementReference: str(),
    settledBarrels: int(),
    settledAmountUsd: dbl(),
    isReconciled: bool(),
    settledAt: ts(),
    counterpartyCode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTradeOrderPosition = defineLink({
  apiName: "tradeOrderPosition",
  one: {
    object: objTradeOrder,
    metadata: {
      apiName: "positions",
      displayName: "positions",
      pluralDisplayName: "positions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrudeOilPosition,
    metadata: {
      apiName: "sourceOrders",
      displayName: "sourceOrders",
      pluralDisplayName: "sourceOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRefineryPipelineSegment = defineLink({
  apiName: "refineryPipelineSegment",
  one: {
    object: objRefinerySchedule,
    metadata: {
      apiName: "pipelineSegments",
      displayName: "pipelineSegments",
      pluralDisplayName: "pipelineSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineLogistics,
    metadata: {
      apiName: "servingRefineries",
      displayName: "servingRefineries",
      pluralDisplayName: "servingRefineries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementTradeOrder = defineLink({
  apiName: "settlementTradeOrder",
  one: {
    object: objSettlementRecord,
    metadata: {
      apiName: "tradeOrders",
      displayName: "tradeOrders",
      pluralDisplayName: "tradeOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeOrder,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelinePositionDelivery = defineLink({
  apiName: "pipelinePositionDelivery",
  one: {
    object: objPipelineLogistics,
    metadata: {
      apiName: "deliveredPositions",
      displayName: "deliveredPositions",
      pluralDisplayName: "deliveredPositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrudeOilPosition,
    metadata: {
      apiName: "originatingSegments",
      displayName: "originatingSegments",
      pluralDisplayName: "originatingSegments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRefinerySettlement = defineLink({
  apiName: "refinerySettlement",
  one: {
    object: objRefinerySchedule,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "schedulingRefineries",
      displayName: "schedulingRefineries",
      pluralDisplayName: "schedulingRefineries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "oilTradingItonamiToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "oilTradingItonamiGovernedRecords",
      displayName: "oilTradingItonamiGovernedRecords",
      pluralDisplayName: "oilTradingItonamiGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeOrder,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "oilTradingItonamiToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "oilTradingItonamiDomainItems",
      displayName: "oilTradingItonamiDomainItems",
      pluralDisplayName: "oilTradingItonamiDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeOrder,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitTradeOrder = defineCreateObjectAction({
  objectType: objTradeOrder,
  apiName: "submit-trade-order",
  displayName: "Submit Trade Order",
  description: "Submits a new crude oil trade order with validation digest binding and egress posture check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    barrelCount: reqInt(),
    pricePerBarrel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteTradeOrder = defineCreateObjectAction({
  objectType: objTradeOrder,
  apiName: "execute-trade-order",
  displayName: "Execute Trade Order",
  description: "Executes a validated trade order, transitioning status from PENDING to EXECUTING or FILLED.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    barrelCount: reqInt(),
    pricePerBarrel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRefinerySchedule = defineCreateObjectAction({
  objectType: objRefinerySchedule,
  apiName: "activate-refinery-schedule",
  displayName: "Activate Refinery Schedule",
  description: "Activates a refinery processing schedule, setting isActive to true and validating throughput capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleCode: reqStr(),
    throughputCapacity: reqInt(),
    yieldRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInspectPipelineSegment = defineCreateObjectAction({
  objectType: objPipelineLogistics,
  apiName: "inspect-pipeline-segment",
  displayName: "Inspect Pipeline Segment",
  description: "Performs an integrity inspection on a pipeline segment, updating lastInspectedAt and isOperational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    segmentCode: reqStr(),
    distanceKm: reqDbl(),
    currentFlowRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileSettlement = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "reconcile-settlement",
  displayName: "Reconcile Settlement",
  description: "Reconciles a settlement record against trade order volumes and pricing, marking isReconciled when matched.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementReference: reqStr(),
    settledBarrels: reqInt(),
    settledAmountUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
