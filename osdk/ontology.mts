import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommandSurface = defineObject({
  apiName: "CommandSurface",
  displayName: "Command Surface",
  pluralDisplayName: "Command Surfaces",
  description: "A named terminal command route registered in the Itonami CLI, mapping a term to a handler and its associated route count.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandTerm: str(),
    routeCount: int(),
    handlerRef: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentExecution = defineObject({
  apiName: "AgentExecution",
  displayName: "Agent Execution",
  pluralDisplayName: "Agent Executions",
  description: "A single governed execution of an Itonami Cloud agent, tracking lifecycle from start through completion with egress and validation posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    capacityUsed: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSessionRecord = defineObject({
  apiName: "SessionRecord",
  displayName: "Session Record",
  pluralDisplayName: "Session Records",
  description: "An interactive REPL or one-shot session opened through the Itonami CLI, tracking authentication label and lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authLabel: str(),
    openedAt: ts(),
    closedAt: ts(),
    isActive: bool(),
    storeRef: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaveDefinition = defineObject({
  apiName: "WaveDefinition",
  displayName: "Wave Definition",
  pluralDisplayName: "Wave Definitions",
  description: "A deployment wave definition used by the Itonami CLI to coordinate release and infrastructure changes across the cloud-itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waveNumber: int(),
    category: str(),
    isClosed: bool(),
    closedAt: ts(),
    openedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuntimeBenchmark = defineObject({
  apiName: "RuntimeBenchmark",
  displayName: "Runtime Benchmark",
  pluralDisplayName: "Runtime Benchmarks",
  description: "A recorded performance benchmark of the Itonami Cloud runtime, capturing latency, throughput, and resource metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchmarkDate: ts(),
    latencyMs: dbl(),
    throughputOps: dbl(),
    memoryMb: dbl(),
    isPass: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPinnedSurface = defineObject({
  apiName: "PinnedSurface",
  displayName: "Pinned Surface Coordinate",
  pluralDisplayName: "Pinned Surface Coordinates",
  description: "A pinned coordinate binding a specific surface to a verified state, used by the verify-pinned-surface script to ensure reproducibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceRef: str(),
    pinnedDigest: str(),
    pinnedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommandSurfaceExecutesAgent = defineLink({
  apiName: "commandSurfaceExecutesAgent",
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

export const linkAgentExecutionBelongsToSession = defineLink({
  apiName: "agentExecutionBelongsToSession",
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

export const linkWaveDefinitionContainsAgentExecution = defineLink({
  apiName: "waveDefinitionContainsAgentExecution",
  one: {
    object: objWaveDefinition,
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
      apiName: "waveDefinition",
      displayName: "waveDefinition",
      pluralDisplayName: "waveDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaveDefinitionRecordsBenchmark = defineLink({
  apiName: "waveDefinitionRecordsBenchmark",
  one: {
    object: objWaveDefinition,
    metadata: {
      apiName: "runtimeBenchmarks",
      displayName: "runtimeBenchmarks",
      pluralDisplayName: "runtimeBenchmarks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeBenchmark,
    metadata: {
      apiName: "waveDefinition",
      displayName: "waveDefinition",
      pluralDisplayName: "waveDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommandSurfacePinsSurface = defineLink({
  apiName: "commandSurfacePinsSurface",
  one: {
    object: objCommandSurface,
    metadata: {
      apiName: "pinnedSurfaces",
      displayName: "pinnedSurfaces",
      pluralDisplayName: "pinnedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPinnedSurface,
    metadata: {
      apiName: "commandSurface",
      displayName: "commandSurface",
      pluralDisplayName: "commandSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiCloudCliOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCloudCliOntologyGovernedRecords",
      displayName: "itonamiCloudCliOntologyGovernedRecords",
      pluralDisplayName: "itonamiCloudCliOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommandSurface,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiCloudCliOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCloudCliOntologyDomainItems",
      displayName: "itonamiCloudCliOntologyDomainItems",
      pluralDisplayName: "itonamiCloudCliOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommandSurface,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCommandSurface = defineCreateObjectAction({
  objectType: objCommandSurface,
  apiName: "register-command-surface",
  displayName: "Register Command Surface",
  description: "Registers a new terminal command term and its handler into the CLI dispatch table, setting isRegistered to true and recording the registration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandTerm: reqStr(),
    routeCount: reqInt(),
    handlerRef: reqStr(),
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
  description: "Initiates a governed agent execution with a specified execution mode and egress posture, recording the start timestamp and computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    capacityUsed: reqDbl(),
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
  description: "Opens a new REPL or one-shot session with the given authentication label, setting isActive to true and recording the open timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authLabel: reqStr(),
    openedAt: reqTs(),
    closedAt: reqTs(),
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
  description: "Closes a wave definition, preventing further agent executions from being associated with it, and records the close timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waveNumber: reqInt(),
    category: reqStr(),
    isClosed: reqBool(),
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
  description: "Records a new runtime benchmark measurement including latency, throughput, and memory metrics, evaluating whether the run passes acceptance thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benchmarkDate: reqTs(),
    latencyMs: reqDbl(),
    throughputOps: reqDbl(),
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
  description: "Pins a surface to a specific content digest for reproducibility verification, computing and storing the SHA-256 digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceRef: reqStr(),
    pinnedDigest: reqStr(),
    pinnedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
