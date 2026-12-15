import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runDiligence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dualAgencyDisclosed: {
      displayName: 'DualAgencyDisclosed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    identityVerified: {
      displayName: 'IdentityVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sanctionsCleared: {
      displayName: 'SanctionsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Initiates per-jurisdiction regulatory verification including identity, dual-agency disclosure, and sanctions screening.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dualAgencyDisclosed: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly riskScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sanctionsCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates per-jurisdiction regulatory verification including identity, dual-agency disclosure, and sanctions screening.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runDiligence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runDiligence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates per-jurisdiction regulatory verification including identity, dual-agency disclosure, and sanctions screening.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} dualAgencyDisclosed
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} identityVerified
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"integer">} [riskScore]
 * @param {ActionParam.PrimitiveType<"boolean">} [sanctionsCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface runDiligence extends ActionDefinition<runDiligence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runDiligence';
    description: 'Initiates per-jurisdiction regulatory verification including identity, dual-agency disclosure, and sanctions screening.';
    displayName: 'Run Principal Diligence';
    modifiedEntities: {
      PrincipalDiligence: {
        created: true;
        modified: false;
      };
    };
    parameters: runDiligence.ParamsDefinition;
    rid: 'ri.action.run-diligence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-diligence';

    signatures: runDiligence.Signatures;
  };
  apiName: 'runDiligence';
  type: 'action';
  unsanitizedApiName: 'run-diligence';
  osdkMetadata: typeof $osdkMetadata;
}

export const runDiligence: runDiligence = {
  apiName: 'runDiligence',
  type: 'action',
  unsanitizedApiName: 'run-diligence',
  osdkMetadata: $osdkMetadata,
};
