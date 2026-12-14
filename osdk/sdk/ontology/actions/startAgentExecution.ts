import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startAgentExecution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentLabel: {
      displayName: 'AgentLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capacityUnits: {
      displayName: 'CapacityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiates a new agent execution record with a given label and capacity allocation.
   */
  export interface Params {
    readonly agentLabel: ActionParam.PrimitiveType<'string'>;

    readonly capacityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new agent execution record with a given label and capacity allocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startAgentExecution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startAgentExecution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new agent execution record with a given label and capacity allocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentLabel
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompleted
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startAgentExecution extends ActionDefinition<startAgentExecution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startAgentExecution';
    description: 'Initiates a new agent execution record with a given label and capacity allocation.';
    displayName: 'Start Agent Execution';
    modifiedEntities: {
      AgentExecution: {
        created: true;
        modified: false;
      };
    };
    parameters: startAgentExecution.ParamsDefinition;
    rid: 'ri.action.start-agent-execution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-agent-execution';

    signatures: startAgentExecution.Signatures;
  };
  apiName: 'startAgentExecution';
  type: 'action';
  unsanitizedApiName: 'start-agent-execution';
  osdkMetadata: typeof $osdkMetadata;
}

export const startAgentExecution: startAgentExecution = {
  apiName: 'startAgentExecution',
  type: 'action',
  unsanitizedApiName: 'start-agent-execution',
  osdkMetadata: $osdkMetadata,
};
