import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRefinerySchedule {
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    effectiveTo: {
      displayName: 'EffectiveTo';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
    scheduleCode: {
      displayName: 'ScheduleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    throughputCapacity: {
      displayName: 'ThroughputCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    yieldRate: {
      displayName: 'YieldRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Activates a refinery processing schedule, setting isActive to true and validating throughput capacity.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly effectiveTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduleCode: ActionParam.PrimitiveType<'string'>;

    readonly throughputCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldRate: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a refinery processing schedule, setting isActive to true and validating throughput capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRefinerySchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRefinerySchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a refinery processing schedule, setting isActive to true and validating throughput capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveTo]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} scheduleCode
 * @param {ActionParam.PrimitiveType<"integer">} throughputCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldRate
 */
export interface activateRefinerySchedule extends ActionDefinition<activateRefinerySchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRefinerySchedule';
    description: 'Activates a refinery processing schedule, setting isActive to true and validating throughput capacity.';
    displayName: 'Activate Refinery Schedule';
    modifiedEntities: {
      RefinerySchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRefinerySchedule.ParamsDefinition;
    rid: 'ri.action.activate-refinery-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-refinery-schedule';

    signatures: activateRefinerySchedule.Signatures;
  };
  apiName: 'activateRefinerySchedule';
  type: 'action';
  unsanitizedApiName: 'activate-refinery-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRefinerySchedule: activateRefinerySchedule = {
  apiName: 'activateRefinerySchedule',
  type: 'action',
  unsanitizedApiName: 'activate-refinery-schedule',
  osdkMetadata: $osdkMetadata,
};
