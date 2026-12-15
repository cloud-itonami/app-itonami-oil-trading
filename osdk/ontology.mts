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
  description: "Common governed interface for cloud-itonami/app-itonami-oil-trading under ADR-2608130100 and ADR-0093.",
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

export const objCrudeOilPosition = defineObject({
  apiName: "CrudeOilPosition",
  displayName: "Crude Oil Position",
  pluralDisplayName: "Crude Oil Positions",
  description: "Represents a held crude oil position in the Murakumo trading book, tracking volume, grade, and delivery window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gradeCode: str(),
    volumeBarrels: int(),
    acquisitionDate: ts(),
    isHedged: bool(),
    unitCostPerBarrel: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeOrder = defineObject({
  apiName: "TradeOrder",
  displayName: "Trade Order",
  pluralDisplayName: "Trade Orders",
  description: "An order placed on the Murakumo exchange for crude oil or refined product, tracking lifecycle from submission to execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderSide: str(),
    quantityBarrels: int(),
    limitPrice: dbl(),
    submittedAt: ts(),
    isExecuted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineLogistics = defineObject({
  apiName: "PipelineLogistics",
  displayName: "Pipeline Logistics",
  pluralDisplayName: "Pipeline Logisticses",
  description: "Tracks pipeline transport segments used to move crude oil between production fields and refineries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentName: str(),
    capacityBarrelsPerDay: int(),
    currentFlowRate: dbl(),
    lastInspection: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A financial settlement record tied to a completed trade, capturing cash flows and delivery confirmations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementAmount: dbl(),
    deliveryPort: str(),
    settledAt: ts(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefinerySchedule = defineObject({
  apiName: "RefinerySchedule",
  displayName: "Refinery Schedule",
  pluralDisplayName: "Refinery Schedules",
  description: "A production and processing schedule for a refinery, mapping crude feedstock to refined output windows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    refineryName: str(),
    throughputCapacity: int(),
    scheduleStart: ts(),
    scheduleEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderPosition = defineLink({
  apiName: "orderPosition",
  one: {
    object: objTradeOrder,
    metadata: {
      apiName: "positionRecords",
      displayName: "positionRecords",
      pluralDisplayName: "positionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrudeOilPosition,
    metadata: {
      apiName: "orderRecord",
      displayName: "orderRecord",
      pluralDisplayName: "orderRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPositionSettlement = defineLink({
  apiName: "positionSettlement",
  one: {
    object: objCrudeOilPosition,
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
      apiName: "positionRecord",
      displayName: "positionRecord",
      pluralDisplayName: "positionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineRefinery = defineLink({
  apiName: "pipelineRefinery",
  one: {
    object: objPipelineLogistics,
    metadata: {
      apiName: "refinerySchedules",
      displayName: "refinerySchedules",
      pluralDisplayName: "refinerySchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefinerySchedule,
    metadata: {
      apiName: "pipelineRecord",
      displayName: "pipelineRecord",
      pluralDisplayName: "pipelineRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderPipeline = defineLink({
  apiName: "orderPipeline",
  one: {
    object: objTradeOrder,
    metadata: {
      apiName: "pipelineRecords",
      displayName: "pipelineRecords",
      pluralDisplayName: "pipelineRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineLogistics,
    metadata: {
      apiName: "orderRecord",
      displayName: "orderRecord",
      pluralDisplayName: "orderRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRefineryPosition = defineLink({
  apiName: "refineryPosition",
  one: {
    object: objRefinerySchedule,
    metadata: {
      apiName: "positionRecords",
      displayName: "positionRecords",
      pluralDisplayName: "positionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrudeOilPosition,
    metadata: {
      apiName: "refineryScheduleRecord",
      displayName: "refineryScheduleRecord",
      pluralDisplayName: "refineryScheduleRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitTradeOrder = defineCreateObjectAction({
  objectType: objTradeOrder,
  apiName: "submit-trade-order",
  displayName: "Submit Trade Order",
  description: "Submits a new trade order to the Murakumo exchange with specified quantity, side, and limit price.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderSide: reqStr(),
    quantityBarrels: reqInt(),
    limitPrice: reqDbl(),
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
  description: "Marks a submitted trade order as fully executed and triggers position creation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderSide: reqStr(),
    quantityBarrels: reqInt(),
    limitPrice: reqDbl(),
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
  description: "Reconciles a settlement record against counterparty statements and marks it as reconciled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementAmount: reqDbl(),
    deliveryPort: reqStr(),
    settledAt: reqTs(),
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
  description: "Activates a refinery processing schedule for the defined time window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    refineryName: reqStr(),
    throughputCapacity: reqInt(),
    scheduleStart: reqTs(),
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
  description: "Records a pipeline integrity inspection and updates the last inspection timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    segmentName: reqStr(),
    capacityBarrelsPerDay: reqInt(),
    currentFlowRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
