import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cnpj: {
      displayName: 'Cnpj';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    joinedDate: {
      displayName: 'JoinedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorCode: {
      displayName: 'SectorCode';
      multiplicity: false;
      nullable: true;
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
   * Registers a new business or professional organization as a CNI member entity.
   */
  export interface Params {
    readonly cnpj: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly joinedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly sectorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new business or professional organization as a CNI member entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new business or professional organization as a CNI member entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cnpj
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedDate]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} [sectorCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMemberEntity extends ActionDefinition<registerMemberEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberEntity';
    description: 'Registers a new business or professional organization as a CNI member entity.';
    displayName: 'Register Member Entity';
    modifiedEntities: {
      MemberEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberEntity.ParamsDefinition;
    rid: 'ri.action.register-member-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-entity';

    signatures: registerMemberEntity.Signatures;
  };
  apiName: 'registerMemberEntity';
  type: 'action';
  unsanitizedApiName: 'register-member-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberEntity: registerMemberEntity = {
  apiName: 'registerMemberEntity',
  type: 'action',
  unsanitizedApiName: 'register-member-entity',
  osdkMetadata: $osdkMetadata,
};
