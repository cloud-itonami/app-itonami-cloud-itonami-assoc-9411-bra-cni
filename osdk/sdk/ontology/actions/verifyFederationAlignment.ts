import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFederationAlignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alignmentScore: {
      displayName: 'AlignmentScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    federationLinkId: {
      displayName: 'FederationLinkId';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceCatalog: {
      displayName: 'SourceCatalog';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetCatalog: {
      displayName: 'TargetCatalog';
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
   * Marks a cross-catalog federation link as human-verified after semantic alignment review.
   */
  export interface Params {
    readonly alignmentScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly federationLinkId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceCatalog: ActionParam.PrimitiveType<'string'>;

    readonly targetCatalog: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a cross-catalog federation link as human-verified after semantic alignment review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFederationAlignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFederationAlignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a cross-catalog federation link as human-verified after semantic alignment review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} alignmentScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} federationLinkId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} sourceCatalog
 * @param {ActionParam.PrimitiveType<"string">} targetCatalog
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyFederationAlignment extends ActionDefinition<verifyFederationAlignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFederationAlignment';
    description: 'Marks a cross-catalog federation link as human-verified after semantic alignment review.';
    displayName: 'Verify Federation Alignment';
    modifiedEntities: {
      FederationLink: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFederationAlignment.ParamsDefinition;
    rid: 'ri.action.verify-federation-alignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-federation-alignment';

    signatures: verifyFederationAlignment.Signatures;
  };
  apiName: 'verifyFederationAlignment';
  type: 'action';
  unsanitizedApiName: 'verify-federation-alignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFederationAlignment: verifyFederationAlignment = {
  apiName: 'verifyFederationAlignment',
  type: 'action',
  unsanitizedApiName: 'verify-federation-alignment',
  osdkMetadata: $osdkMetadata,
};
