import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileMandate {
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
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    goodsDescription: {
      displayName: 'GoodsDescription';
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
    isOnFile: {
      displayName: 'IsOnFile';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mandateReference: {
      displayName: 'MandateReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mandateValue: {
      displayName: 'MandateValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    principalName: {
      displayName: 'PrincipalName';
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
   * Creates a new mandate record when a principal authorizes a broker to arrange a trade on their behalf.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly goodsDescription: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnFile?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mandateReference: ActionParam.PrimitiveType<'string'>;

    readonly mandateValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly principalName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new mandate record when a principal authorizes a broker to arrange a trade on their behalf.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileMandate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileMandate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new mandate record when a principal authorizes a broker to arrange a trade on their behalf.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedAt]
 * @param {ActionParam.PrimitiveType<"string">} goodsDescription
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnFile]
 * @param {ActionParam.PrimitiveType<"string">} mandateReference
 * @param {ActionParam.PrimitiveType<"double">} [mandateValue]
 * @param {ActionParam.PrimitiveType<"string">} principalName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileMandate extends ActionDefinition<fileMandate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileMandate';
    description: 'Creates a new mandate record when a principal authorizes a broker to arrange a trade on their behalf.';
    displayName: 'File Mandate';
    modifiedEntities: {
      MandateRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileMandate.ParamsDefinition;
    rid: 'ri.action.file-mandate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-mandate';

    signatures: fileMandate.Signatures;
  };
  apiName: 'fileMandate';
  type: 'action';
  unsanitizedApiName: 'file-mandate';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileMandate: fileMandate = {
  apiName: 'fileMandate',
  type: 'action',
  unsanitizedApiName: 'file-mandate',
  osdkMetadata: $osdkMetadata,
};
