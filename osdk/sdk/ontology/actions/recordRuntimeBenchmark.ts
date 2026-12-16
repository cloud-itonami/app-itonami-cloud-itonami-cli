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
    benchmarkDate: {
      displayName: 'BenchmarkDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isPass: {
      displayName: 'IsPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    memoryMb: {
      displayName: 'MemoryMb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    throughputOps: {
      displayName: 'ThroughputOps';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Records a new runtime benchmark measurement including latency, throughput, and memory metrics, evaluating whether the run passes acceptance thresholds.
   */
  export interface Params {
    readonly benchmarkDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latencyMs: ActionParam.PrimitiveType<'double'>;

    readonly memoryMb?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly throughputOps: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new runtime benchmark measurement including latency, throughput, and memory metrics, evaluating whether the run passes acceptance thresholds.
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
 * Records a new runtime benchmark measurement including latency, throughput, and memory metrics, evaluating whether the run passes acceptance thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} benchmarkDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPass]
 * @param {ActionParam.PrimitiveType<"double">} latencyMs
 * @param {ActionParam.PrimitiveType<"double">} [memoryMb]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} throughputOps
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordRuntimeBenchmark extends ActionDefinition<recordRuntimeBenchmark.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRuntimeBenchmark';
    description: 'Records a new runtime benchmark measurement including latency, throughput, and memory metrics, evaluating whether the run passes acceptance thresholds.';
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
