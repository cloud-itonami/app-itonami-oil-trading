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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    refineryName: {
      displayName: 'RefineryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleEnd: {
      displayName: 'ScheduleEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduleStart: {
      displayName: 'ScheduleStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
  };

  /**
   * Activates a refinery processing schedule for the defined time window.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly refineryName: ActionParam.PrimitiveType<'string'>;

    readonly scheduleEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduleStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly throughputCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a refinery processing schedule for the defined time window.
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
 * Activates a refinery processing schedule for the defined time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} refineryName
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduleEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleStart
 * @param {ActionParam.PrimitiveType<"integer">} throughputCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRefinerySchedule extends ActionDefinition<activateRefinerySchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRefinerySchedule';
    description: 'Activates a refinery processing schedule for the defined time window.';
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
