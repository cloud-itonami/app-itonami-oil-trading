import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace inspectPipelineSegment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentFlowRate: {
      displayName: 'CurrentFlowRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    distanceKm: {
      displayName: 'DistanceKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectedAt: {
      displayName: 'LastInspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originTerminal: {
      displayName: 'OriginTerminal';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    segmentCode: {
      displayName: 'SegmentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Performs an integrity inspection on a pipeline segment, updating lastInspectedAt and isOperational status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentFlowRate: ActionParam.PrimitiveType<'double'>;

    readonly distanceKm: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originTerminal?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly segmentCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs an integrity inspection on a pipeline segment, updating lastInspectedAt and isOperational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: inspectPipelineSegment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<inspectPipelineSegment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs an integrity inspection on a pipeline segment, updating lastInspectedAt and isOperational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentFlowRate
 * @param {ActionParam.PrimitiveType<"double">} distanceKm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [originTerminal]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} segmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface inspectPipelineSegment extends ActionDefinition<inspectPipelineSegment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'inspectPipelineSegment';
    description: 'Performs an integrity inspection on a pipeline segment, updating lastInspectedAt and isOperational status.';
    displayName: 'Inspect Pipeline Segment';
    modifiedEntities: {
      PipelineLogistics: {
        created: true;
        modified: false;
      };
    };
    parameters: inspectPipelineSegment.ParamsDefinition;
    rid: 'ri.action.inspect-pipeline-segment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'inspect-pipeline-segment';

    signatures: inspectPipelineSegment.Signatures;
  };
  apiName: 'inspectPipelineSegment';
  type: 'action';
  unsanitizedApiName: 'inspect-pipeline-segment';
  osdkMetadata: typeof $osdkMetadata;
}

export const inspectPipelineSegment: inspectPipelineSegment = {
  apiName: 'inspectPipelineSegment',
  type: 'action',
  unsanitizedApiName: 'inspect-pipeline-segment',
  osdkMetadata: $osdkMetadata,
};
