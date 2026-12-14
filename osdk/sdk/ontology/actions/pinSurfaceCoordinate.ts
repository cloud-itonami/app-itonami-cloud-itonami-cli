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
    coordinateId: {
      displayName: 'CoordinateId';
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
    declaredInFile: {
      displayName: 'DeclaredInFile';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isFloor: {
      displayName: 'IsFloor';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    pinnedSha: {
      displayName: 'PinnedSha';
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
   * Pins a dependency coordinate to an exact git SHA, enforcing reproducibility across project files.
   */
  export interface Params {
    readonly coordinateId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredInFile?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFloor: ActionParam.PrimitiveType<'boolean'>;

    readonly pinnedSha: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pins a dependency coordinate to an exact git SHA, enforcing reproducibility across project files.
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
 * Pins a dependency coordinate to an exact git SHA, enforcing reproducibility across project files.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coordinateId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [declaredInFile]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFloor
 * @param {ActionParam.PrimitiveType<"string">} pinnedSha
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinSurfaceCoordinate extends ActionDefinition<pinSurfaceCoordinate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinSurfaceCoordinate';
    description: 'Pins a dependency coordinate to an exact git SHA, enforcing reproducibility across project files.';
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
