import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SiteContract } from './SiteContract.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IrrigationComplianceRecord {
  export type PropertyKeys =
    | 'complianceCode'
    | 'complianceDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'stewardshipScore'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationFlag'
    | 'waterUsageLiters';

  export interface Links {
    readonly siteContract: $SingleLinkAccessor<SiteContract>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceCode'
     */
    readonly complianceCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceDate'
     */
    readonly complianceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StewardshipScore'
     */
    readonly stewardshipScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ViolationFlag'
     */
    readonly violationFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WaterUsageLiters'
     */
    readonly waterUsageLiters: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IrrigationComplianceRecord, IrrigationComplianceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IrrigationComplianceRecord.Props = keyof IrrigationComplianceRecord.Props,
  > = $Osdk.Instance<IrrigationComplianceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IrrigationComplianceRecord.Props = keyof IrrigationComplianceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IrrigationComplianceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IrrigationComplianceRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IrrigationComplianceRecord.ObjectSet;
    props: IrrigationComplianceRecord.Props;
    linksType: IrrigationComplianceRecord.Links;
    strictProps: IrrigationComplianceRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IrrigationComplianceRecord';
    description: 'A compliance tracking record for irrigation management activities at a site, ensuring water-stewardship requirements are met.';
    displayName: 'Irrigation Compliance Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      siteContract: $ObjectMetadata.Link<SiteContract, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceCode'
       */
      complianceCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceDate'
       */
      complianceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StewardshipScore'
       */
      stewardshipScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViolationFlag'
       */
      violationFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaterUsageLiters'
       */
      waterUsageLiters: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.IrrigationComplianceRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IrrigationComplianceRecord = {
  type: 'object',
  apiName: 'IrrigationComplianceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IrrigationComplianceRecord',
  },
} satisfies IrrigationComplianceRecord & { internalDoNotUseMetadata: { rid: string } } as IrrigationComplianceRecord;
