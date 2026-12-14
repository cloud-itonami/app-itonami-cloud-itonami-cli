import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openSessionRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reconnectCount: {
      displayName: 'ReconnectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sessionLabel: {
      displayName: 'SessionLabel';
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
   * Opens a new authenticated CLI session with a given label and marks it as active.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reconnectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sessionLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new authenticated CLI session with a given label and marks it as active.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openSessionRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openSessionRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new authenticated CLI session with a given label and marks it as active.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"integer">} [reconnectCount]
 * @param {ActionParam.PrimitiveType<"string">} sessionLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openSessionRecord extends ActionDefinition<openSessionRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openSessionRecord';
    description: 'Opens a new authenticated CLI session with a given label and marks it as active.';
    displayName: 'Open Session Record';
    modifiedEntities: {
      SessionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: openSessionRecord.ParamsDefinition;
    rid: 'ri.action.open-session-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-session-record';

    signatures: openSessionRecord.Signatures;
  };
  apiName: 'openSessionRecord';
  type: 'action';
  unsanitizedApiName: 'open-session-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const openSessionRecord: openSessionRecord = {
  apiName: 'openSessionRecord',
  type: 'action',
  unsanitizedApiName: 'open-session-record',
  osdkMetadata: $osdkMetadata,
};
