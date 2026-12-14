import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCommandSurface {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commandTerm: {
      displayName: 'CommandTerm';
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
    isInteractive: {
      displayName: 'IsInteractive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routeCount: {
      displayName: 'RouteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Registers a new command or subcommand in the CLI surface with its term, route count, and interactivity flag.
   */
  export interface Params {
    readonly commandTerm: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInteractive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routeCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new command or subcommand in the CLI surface with its term, route count, and interactivity flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCommandSurface.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCommandSurface.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new command or subcommand in the CLI surface with its term, route count, and interactivity flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commandTerm
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isInteractive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} routeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCommandSurface extends ActionDefinition<registerCommandSurface.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCommandSurface';
    description: 'Registers a new command or subcommand in the CLI surface with its term, route count, and interactivity flag.';
    displayName: 'Register Command Surface';
    modifiedEntities: {
      CommandSurface: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCommandSurface.ParamsDefinition;
    rid: 'ri.action.register-command-surface';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-command-surface';

    signatures: registerCommandSurface.Signatures;
  };
  apiName: 'registerCommandSurface';
  type: 'action';
  unsanitizedApiName: 'register-command-surface';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCommandSurface: registerCommandSurface = {
  apiName: 'registerCommandSurface',
  type: 'action',
  unsanitizedApiName: 'register-command-surface',
  osdkMetadata: $osdkMetadata,
};
