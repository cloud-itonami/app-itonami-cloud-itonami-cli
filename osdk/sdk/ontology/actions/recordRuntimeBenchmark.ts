import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRuntimeBenchmark {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    benchmarkLabel: {
      displayName: 'BenchmarkLabel';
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
    durationMs: {
      displayName: 'DurationMs';
      multiplicity: false;
      nullable: false;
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
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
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
   * Logs a measured benchmark result including duration, pass/fail status, and timestamp.
   */
  export interface Params {
    readonly benchmarkLabel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMs: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassing: ActionParam.PrimitiveType<'boolean'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a measured benchmark result including duration, pass/fail status, and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRuntimeBenchmark.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRuntimeBenchmark.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a measured benchmark result including duration, pass/fail status, and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} benchmarkLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} durationMs
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPassing
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordRuntimeBenchmark extends ActionDefinition<recordRuntimeBenchmark.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRuntimeBenchmark';
    description: 'Logs a measured benchmark result including duration, pass/fail status, and timestamp.';
    displayName: 'Record Runtime Benchmark';
    modifiedEntities: {
      RuntimeBenchmark: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRuntimeBenchmark.ParamsDefinition;
    rid: 'ri.action.record-runtime-benchmark';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-runtime-benchmark';

    signatures: recordRuntimeBenchmark.Signatures;
  };
  apiName: 'recordRuntimeBenchmark';
  type: 'action';
  unsanitizedApiName: 'record-runtime-benchmark';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRuntimeBenchmark: recordRuntimeBenchmark = {
  apiName: 'recordRuntimeBenchmark',
  type: 'action',
  unsanitizedApiName: 'record-runtime-benchmark',
  osdkMetadata: $osdkMetadata,
};
