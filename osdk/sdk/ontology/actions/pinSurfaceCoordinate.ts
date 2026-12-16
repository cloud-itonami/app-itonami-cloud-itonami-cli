import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinSurfaceCoordinate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pinnedAt: {
      displayName: 'PinnedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    pinnedDigest: {
      displayName: 'PinnedDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surfaceRef: {
      displayName: 'SurfaceRef';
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
   * Pins a surface to a specific content digest for reproducibility verification, computing and storing the SHA-256 digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pinnedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly pinnedDigest: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surfaceRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pins a surface to a specific content digest for reproducibility verification, computing and storing the SHA-256 digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinSurfaceCoordinate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinSurfaceCoordinate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pins a surface to a specific content digest for reproducibility verification, computing and storing the SHA-256 digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} pinnedAt
 * @param {ActionParam.PrimitiveType<"string">} pinnedDigest
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} surfaceRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinSurfaceCoordinate extends ActionDefinition<pinSurfaceCoordinate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinSurfaceCoordinate';
    description: 'Pins a surface to a specific content digest for reproducibility verification, computing and storing the SHA-256 digest.';
    displayName: 'Pin Surface Coordinate';
    modifiedEntities: {
      PinnedSurface: {
        created: true;
        modified: false;
      };
    };
    parameters: pinSurfaceCoordinate.ParamsDefinition;
    rid: 'ri.action.pin-surface-coordinate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-surface-coordinate';

    signatures: pinSurfaceCoordinate.Signatures;
  };
  apiName: 'pinSurfaceCoordinate';
  type: 'action';
  unsanitizedApiName: 'pin-surface-coordinate';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinSurfaceCoordinate: pinSurfaceCoordinate = {
  apiName: 'pinSurfaceCoordinate',
  type: 'action',
  unsanitizedApiName: 'pin-surface-coordinate',
  osdkMetadata: $osdkMetadata,
};
