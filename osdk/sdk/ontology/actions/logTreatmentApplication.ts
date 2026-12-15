import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logTreatmentApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationDate: {
      displayName: 'ApplicationDate';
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
    dosagePerHectare: {
      displayName: 'DosagePerHectare';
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
    productIdentifier: {
      displayName: 'ProductIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reentryIntervalHours: {
      displayName: 'ReentryIntervalHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    treatmentType: {
      displayName: 'TreatmentType';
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
   * Logs a chemical or non-chemical treatment application against a care operation, recording product details, dosage, and reentry interval for the company's own treatment history.
   */
  export interface Params {
    readonly applicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosagePerHectare?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly reentryIntervalHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly treatmentType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a chemical or non-chemical treatment application against a care operation, recording product details, dosage, and reentry interval for the company's own treatment history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logTreatmentApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logTreatmentApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a chemical or non-chemical treatment application against a care operation, recording product details, dosage, and reentry interval for the company's own treatment history.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} applicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dosagePerHectare]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productIdentifier
 * @param {ActionParam.PrimitiveType<"integer">} [reentryIntervalHours]
 * @param {ActionParam.PrimitiveType<"string">} treatmentType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logTreatmentApplication extends ActionDefinition<logTreatmentApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logTreatmentApplication';
    description: "Logs a chemical or non-chemical treatment application against a care operation, recording product details, dosage, and reentry interval for the company's own treatment history.";
    displayName: 'Log Treatment Application';
    modifiedEntities: {
      TreatmentHistory: {
        created: true;
        modified: false;
      };
    };
    parameters: logTreatmentApplication.ParamsDefinition;
    rid: 'ri.action.log-treatment-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-treatment-application';

    signatures: logTreatmentApplication.Signatures;
  };
  apiName: 'logTreatmentApplication';
  type: 'action';
  unsanitizedApiName: 'log-treatment-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const logTreatmentApplication: logTreatmentApplication = {
  apiName: 'logTreatmentApplication',
  type: 'action',
  unsanitizedApiName: 'log-treatment-application',
  osdkMetadata: $osdkMetadata,
};
