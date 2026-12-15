import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTradeOrder {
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
    isExecuted: {
      displayName: 'IsExecuted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    limitPrice: {
      displayName: 'LimitPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    orderSide: {
      displayName: 'OrderSide';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityBarrels: {
      displayName: 'QuantityBarrels';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submits a new trade order to the Murakumo exchange with specified quantity, side, and limit price.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecuted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly limitPrice: ActionParam.PrimitiveType<'double'>;

    readonly orderSide: ActionParam.PrimitiveType<'string'>;

    readonly quantityBarrels: ActionParam.PrimitiveType<'integer'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new trade order to the Murakumo exchange with specified quantity, side, and limit price.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTradeOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTradeOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new trade order to the Murakumo exchange with specified quantity, side, and limit price.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isExecuted]
 * @param {ActionParam.PrimitiveType<"double">} limitPrice
 * @param {ActionParam.PrimitiveType<"string">} orderSide
 * @param {ActionParam.PrimitiveType<"integer">} quantityBarrels
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTradeOrder extends ActionDefinition<submitTradeOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTradeOrder';
    description: 'Submits a new trade order to the Murakumo exchange with specified quantity, side, and limit price.';
    displayName: 'Submit Trade Order';
    modifiedEntities: {
      TradeOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTradeOrder.ParamsDefinition;
    rid: 'ri.action.submit-trade-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-trade-order';

    signatures: submitTradeOrder.Signatures;
  };
  apiName: 'submitTradeOrder';
  type: 'action';
  unsanitizedApiName: 'submit-trade-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTradeOrder: submitTradeOrder = {
  apiName: 'submitTradeOrder',
  type: 'action',
  unsanitizedApiName: 'submit-trade-order',
  osdkMetadata: $osdkMetadata,
};
