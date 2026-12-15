import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmDeal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buyerPrincipalId: {
      displayName: 'BuyerPrincipalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confirmedAt: {
      displayName: 'ConfirmedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dealReference: {
      displayName: 'DealReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dealValue: {
      displayName: 'DealValue';
      multiplicity: false;
      nullable: true;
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sellerPrincipalId: {
      displayName: 'SellerPrincipalId';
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
   * Records confirmation of a trade arrangement between two principals brokered by the intermediary.
   */
  export interface Params {
    readonly buyerPrincipalId: ActionParam.PrimitiveType<'string'>;

    readonly confirmedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dealReference: ActionParam.PrimitiveType<'string'>;

    readonly dealValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sellerPrincipalId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records confirmation of a trade arrangement between two principals brokered by the intermediary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmDeal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmDeal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records confirmation of a trade arrangement between two principals brokered by the intermediary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buyerPrincipalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [confirmedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dealReference
 * @param {ActionParam.PrimitiveType<"double">} [dealValue]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} sellerPrincipalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmDeal extends ActionDefinition<confirmDeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmDeal';
    description: 'Records confirmation of a trade arrangement between two principals brokered by the intermediary.';
    displayName: 'Confirm Deal';
    modifiedEntities: {
      DealConfirmation: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmDeal.ParamsDefinition;
    rid: 'ri.action.confirm-deal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-deal';

    signatures: confirmDeal.Signatures;
  };
  apiName: 'confirmDeal';
  type: 'action';
  unsanitizedApiName: 'confirm-deal';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmDeal: confirmDeal = {
  apiName: 'confirmDeal',
  type: 'action',
  unsanitizedApiName: 'confirm-deal',
  osdkMetadata: $osdkMetadata,
};
