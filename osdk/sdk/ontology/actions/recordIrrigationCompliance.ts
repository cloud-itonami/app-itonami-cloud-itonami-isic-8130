import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordIrrigationCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceCode: {
      displayName: 'ComplianceCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceDate: {
      displayName: 'ComplianceDate';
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
    stewardshipScore: {
      displayName: 'StewardshipScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    violationFlag: {
      displayName: 'ViolationFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    waterUsageLiters: {
      displayName: 'WaterUsageLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records an irrigation compliance check for a site, capturing water usage, stewardship score, and any violation flags detected during the irrigation cycle.
   */
  export interface Params {
    readonly complianceCode: ActionParam.PrimitiveType<'string'>;

    readonly complianceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly stewardshipScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly waterUsageLiters: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an irrigation compliance check for a site, capturing water usage, stewardship score, and any violation flags detected during the irrigation cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordIrrigationCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordIrrigationCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an irrigation compliance check for a site, capturing water usage, stewardship score, and any violation flags detected during the irrigation cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complianceCode
 * @param {ActionParam.PrimitiveType<"timestamp">} complianceDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [stewardshipScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [violationFlag]
 * @param {ActionParam.PrimitiveType<"double">} waterUsageLiters
 */
export interface recordIrrigationCompliance extends ActionDefinition<recordIrrigationCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordIrrigationCompliance';
    description: 'Records an irrigation compliance check for a site, capturing water usage, stewardship score, and any violation flags detected during the irrigation cycle.';
    displayName: 'Record Irrigation Compliance';
    modifiedEntities: {
      IrrigationComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordIrrigationCompliance.ParamsDefinition;
    rid: 'ri.action.record-irrigation-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-irrigation-compliance';

    signatures: recordIrrigationCompliance.Signatures;
  };
  apiName: 'recordIrrigationCompliance';
  type: 'action';
  unsanitizedApiName: 'record-irrigation-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordIrrigationCompliance: recordIrrigationCompliance = {
  apiName: 'recordIrrigationCompliance',
  type: 'action',
  unsanitizedApiName: 'record-irrigation-compliance',
  osdkMetadata: $osdkMetadata,
};
