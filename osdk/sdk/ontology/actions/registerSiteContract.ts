import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSiteContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chemicalAllowed: {
      displayName: 'ChemicalAllowed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    contractEnd: {
      displayName: 'ContractEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contractStart: {
      displayName: 'ContractStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    irrigationScope: {
      displayName: 'IrrigationScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteAddress: {
      displayName: 'SiteAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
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
   * Registers a new site contract with scope boundaries, chemical allowances, and irrigation compliance scope. Required before any care operation can be proposed for the site.
   */
  export interface Params {
    readonly chemicalAllowed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly contractEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contractStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly irrigationScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteAddress: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new site contract with scope boundaries, chemical allowances, and irrigation compliance scope. Required before any care operation can be proposed for the site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSiteContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSiteContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new site contract with scope boundaries, chemical allowances, and irrigation compliance scope. Required before any care operation can be proposed for the site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [chemicalAllowed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [contractEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} contractStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [irrigationScope]
 * @param {ActionParam.PrimitiveType<"string">} siteAddress
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSiteContract extends ActionDefinition<registerSiteContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSiteContract';
    description: 'Registers a new site contract with scope boundaries, chemical allowances, and irrigation compliance scope. Required before any care operation can be proposed for the site.';
    displayName: 'Register Site Contract';
    modifiedEntities: {
      SiteContract: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSiteContract.ParamsDefinition;
    rid: 'ri.action.register-site-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-site-contract';

    signatures: registerSiteContract.Signatures;
  };
  apiName: 'registerSiteContract';
  type: 'action';
  unsanitizedApiName: 'register-site-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSiteContract: registerSiteContract = {
  apiName: 'registerSiteContract',
  type: 'action',
  unsanitizedApiName: 'register-site-contract',
  osdkMetadata: $osdkMetadata,
};
