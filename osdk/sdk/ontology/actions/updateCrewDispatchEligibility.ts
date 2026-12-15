import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCrewDispatchEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchEligible: {
      displayName: 'DispatchEligible';
      multiplicity: false;
      nullable: true;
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
    hireDate: {
      displayName: 'HireDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberName: {
      displayName: 'MemberName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyTrainingComplete: {
      displayName: 'SafetyTrainingComplete';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Updates a crew member's dispatch eligibility based on safety training completion, license status, or role changes. Revokes eligibility if required certifications have lapsed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hireDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberName: ActionParam.PrimitiveType<'string'>;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly safetyTrainingComplete: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a crew member's dispatch eligibility based on safety training completion, license status, or role changes. Revokes eligibility if required certifications have lapsed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCrewDispatchEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCrewDispatchEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a crew member's dispatch eligibility based on safety training completion, license status, or role changes. Revokes eligibility if required certifications have lapsed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dispatchEligible]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [hireDate]
 * @param {ActionParam.PrimitiveType<"string">} memberName
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"boolean">} safetyTrainingComplete
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCrewDispatchEligibility extends ActionDefinition<updateCrewDispatchEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCrewDispatchEligibility';
    description: "Updates a crew member's dispatch eligibility based on safety training completion, license status, or role changes. Revokes eligibility if required certifications have lapsed.";
    displayName: 'Update Crew Dispatch Eligibility';
    modifiedEntities: {
      CrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCrewDispatchEligibility.ParamsDefinition;
    rid: 'ri.action.update-crew-dispatch-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-crew-dispatch-eligibility';

    signatures: updateCrewDispatchEligibility.Signatures;
  };
  apiName: 'updateCrewDispatchEligibility';
  type: 'action';
  unsanitizedApiName: 'update-crew-dispatch-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCrewDispatchEligibility: updateCrewDispatchEligibility = {
  apiName: 'updateCrewDispatchEligibility',
  type: 'action',
  unsanitizedApiName: 'update-crew-dispatch-eligibility',
  osdkMetadata: $osdkMetadata,
};
