import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-cli under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommandSurface = defineObject({
  apiName: "CommandSurface",
  displayName: "Command Surface",
  pluralDisplayName: "Command Surfaces",
  description: "A named command or subcommand exposed by the Itonami CLI, mapped to a route and argument grammar.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandTerm: str(),
    routeCount: int(),
    isInteractive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentExecution = defineObject({
  apiName: "AgentExecution",
  displayName: "Agent Execution",
  pluralDisplayName: "Agent Executions",
  description: "A single agent run within the Itonami Cloud platform, tracking lifecycle, capacity, and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentLabel: str(),
    capacityUnits: int(),
    isCompleted: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPinnedSurface = defineObject({
  apiName: "PinnedSurface",
  displayName: "Pinned Surface",
  pluralDisplayName: "Pinned Surfaces",
  description: "A dependency or library coordinate pinned to an exact git SHA, ensuring reproducible builds across project files.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coordinateId: str(),
    pinnedSha: str(),
    isFloor: bool(),
    declaredInFile: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuntimeBenchmark = defineObject({
  apiName: "RuntimeBenchmark",
  displayName: "Runtime Benchmark",
  pluralDisplayName: "Runtime Benchmarks",
  description: "A measured performance or capacity benchmark for the Itonami Cloud runtime, including cold-start and steady-state metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchmarkLabel: str(),
    durationMs: dbl(),
    isPassing: bool(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSessionRecord = defineObject({
  apiName: "SessionRecord",
  displayName: "Session Record",
  pluralDisplayName: "Session Records",
  description: "An authenticated CLI session, tracking login state, label, and associated agent executions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    isActive: bool(),
    openedAt: ts(),
    reconnectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaveDefinition = defineObject({
  apiName: "WaveDefinition",
  displayName: "Wave Definition",
  pluralDisplayName: "Wave Definitions",
  description: "A release wave grouping for the Itonami Cloud platform, tracking scope, category, and delivery status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveLabel: str(),
    category: str(),
    isDelivered: bool(),
    deadlineAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommandSurfaceToAgentExecution = defineLink({
  apiName: "commandSurfaceToAgentExecution",
  one: {
    object: objCommandSurface,
    metadata: {
      apiName: "agentExecutions",
      displayName: "agentExecutions",
      pluralDisplayName: "agentExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentExecution,
    metadata: {
      apiName: "commandSurface",
      displayName: "commandSurface",
      pluralDisplayName: "commandSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentExecutionToSessionRecord = defineLink({
  apiName: "agentExecutionToSessionRecord",
  one: {
    object: objAgentExecution,
    metadata: {
      apiName: "sessionRecords",
      displayName: "sessionRecords",
      pluralDisplayName: "sessionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionRecord,
    metadata: {
      apiName: "agentExecution",
      displayName: "agentExecution",
      pluralDisplayName: "agentExecution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPinnedSurfaceToWaveDefinition = defineLink({
  apiName: "pinnedSurfaceToWaveDefinition",
  one: {
    object: objPinnedSurface,
    metadata: {
      apiName: "waveDefinitions",
      displayName: "waveDefinitions",
      pluralDisplayName: "waveDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaveDefinition,
    metadata: {
      apiName: "pinnedSurface",
      displayName: "pinnedSurface",
      pluralDisplayName: "pinnedSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuntimeBenchmarkToAgentExecution = defineLink({
  apiName: "runtimeBenchmarkToAgentExecution",
  one: {
    object: objRuntimeBenchmark,
    metadata: {
      apiName: "agentExecutions",
      displayName: "agentExecutions",
      pluralDisplayName: "agentExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentExecution,
    metadata: {
      apiName: "runtimeBenchmark",
      displayName: "runtimeBenchmark",
      pluralDisplayName: "runtimeBenchmark",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaveDefinitionToCommandSurface = defineLink({
  apiName: "waveDefinitionToCommandSurface",
  one: {
    object: objWaveDefinition,
    metadata: {
      apiName: "commandSurfaces",
      displayName: "commandSurfaces",
      pluralDisplayName: "commandSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommandSurface,
    metadata: {
      apiName: "waveDefinition",
      displayName: "waveDefinition",
      pluralDisplayName: "waveDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCommandSurface = defineCreateObjectAction({
  objectType: objCommandSurface,
  apiName: "register-command-surface",
  displayName: "Register Command Surface",
  description: "Registers a new command or subcommand in the CLI surface with its term, route count, and interactivity flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandTerm: reqStr(),
    routeCount: reqInt(),
    isInteractive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartAgentExecution = defineCreateObjectAction({
  objectType: objAgentExecution,
  apiName: "start-agent-execution",
  displayName: "Start Agent Execution",
  description: "Initiates a new agent execution record with a given label and capacity allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentLabel: reqStr(),
    capacityUnits: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinSurfaceCoordinate = defineCreateObjectAction({
  objectType: objPinnedSurface,
  apiName: "pin-surface-coordinate",
  displayName: "Pin Surface Coordinate",
  description: "Pins a dependency coordinate to an exact git SHA, enforcing reproducibility across project files.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coordinateId: reqStr(),
    pinnedSha: reqStr(),
    isFloor: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRuntimeBenchmark = defineCreateObjectAction({
  objectType: objRuntimeBenchmark,
  apiName: "record-runtime-benchmark",
  displayName: "Record Runtime Benchmark",
  description: "Logs a measured benchmark result including duration, pass/fail status, and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benchmarkLabel: reqStr(),
    durationMs: reqDbl(),
    isPassing: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenSessionRecord = defineCreateObjectAction({
  objectType: objSessionRecord,
  apiName: "open-session-record",
  displayName: "Open Session Record",
  description: "Opens a new authenticated CLI session with a given label and marks it as active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    isActive: reqBool(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseWaveDefinition = defineCreateObjectAction({
  objectType: objWaveDefinition,
  apiName: "close-wave-definition",
  displayName: "Close Wave Definition",
  description: "Marks a wave definition as fully delivered and records the closure timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveLabel: reqStr(),
    category: reqStr(),
    isDelivered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
