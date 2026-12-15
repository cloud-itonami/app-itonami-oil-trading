import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TradeOrder } from './TradeOrder.js';
import type { SettlementRecord } from './SettlementRecord.js';
import type { RefinerySchedule } from './RefinerySchedule.js';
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

export namespace CrudeOilPosition {
  export type PropertyKeys =
    | 'acquisitionDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'gradeCode'
    | 'isHedged'
    | 'unitCostPerBarrel'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeBarrels';

  export interface Links {
    readonly orderRecord: $SingleLinkAccessor<TradeOrder>;
    readonly refineryScheduleRecord: $SingleLinkAccessor<RefinerySchedule>;
    readonly settlementRecords: SettlementRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcquisitionDate'
     */
    readonly acquisitionDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'GradeCode'
     */
    readonly gradeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHedged'
     */
    readonly isHedged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitCostPerBarrel'
     */
    readonly unitCostPerBarrel: $PropType['double'] | undefined;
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
     *   display name: 'VolumeBarrels'
     */
    readonly volumeBarrels: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CrudeOilPosition, CrudeOilPosition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrudeOilPosition.Props = keyof CrudeOilPosition.Props,
  > = $Osdk.Instance<CrudeOilPosition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrudeOilPosition.Props = keyof CrudeOilPosition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CrudeOilPosition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CrudeOilPosition';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CrudeOilPosition.ObjectSet;
    props: CrudeOilPosition.Props;
    linksType: CrudeOilPosition.Links;
    strictProps: CrudeOilPosition.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CrudeOilPosition';
    description: 'Represents a held crude oil position in the Murakumo trading book, tracking volume, grade, and delivery window.';
    displayName: 'Crude Oil Position';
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
      orderRecord: $ObjectMetadata.Link<TradeOrder, false>;
      refineryScheduleRecord: $ObjectMetadata.Link<RefinerySchedule, false>;
      settlementRecords: $ObjectMetadata.Link<SettlementRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcquisitionDate'
       */
      acquisitionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GradeCode'
       */
      gradeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHedged'
       */
      isHedged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitCostPerBarrel'
       */
      unitCostPerBarrel: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'VolumeBarrels'
       */
      volumeBarrels: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.CrudeOilPosition';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CrudeOilPosition = {
  type: 'object',
  apiName: 'CrudeOilPosition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CrudeOilPosition',
  },
} satisfies CrudeOilPosition & { internalDoNotUseMetadata: { rid: string } } as CrudeOilPosition;
