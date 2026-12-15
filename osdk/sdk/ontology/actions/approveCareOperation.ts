import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCareOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedDate: {
      displayName: 'CompletedDate';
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
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsAssisted: {
      displayName: 'RoboticsAssisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
    windSpeedBuffer: {
      displayName: 'WindSpeedBuffer';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Approves a proposed care operation after all governor hard gates have been satisfied. Transitions the operation status from proposed to approved and records the approving operator
   */
  export interface Params {
    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly roboticsAssisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windSpeedBuffer?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a proposed care operation after all governor hard gates have been satisfied. Transitions the operation status from proposed to approved and records the approving operator
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCareOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCareOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a proposed care operation after all governor hard gates have been satisfied. Transitions the operation status from proposed to approved and records the approving operator
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsAssisted]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [windSpeedBuffer]
 */
export interface approveCareOperation extends ActionDefinition<approveCareOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCareOperation';
    description: 'Approves a proposed care operation after all governor hard gates have been satisfied. Transitions the operation status from proposed to approved and records the approving operator';
    displayName: 'Approve Care Operation';
    modifiedEntities: {
      CareOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCareOperation.ParamsDefinition;
    rid: 'ri.action.approve-care-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-care-operation';

    signatures: approveCareOperation.Signatures;
  };
  apiName: 'approveCareOperation';
  type: 'action';
  unsanitizedApiName: 'approve-care-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCareOperation: approveCareOperation = {
  apiName: 'approveCareOperation',
  type: 'action',
  unsanitizedApiName: 'approve-care-operation',
  osdkMetadata: $osdkMetadata,
};
