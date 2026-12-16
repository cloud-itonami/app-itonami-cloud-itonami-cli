export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-cli" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cli-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicloudcliontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCli" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Cloud CLI Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami Cloud terminal front end, covering command surfaces, agent executions, session records, wave definitions, runtime benchmarks, and pinned surface coordinates." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiCloudCliOntologyToRepositoryAnchor",
    "fromObject": "CommandSurface",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiCloudCliOntologyToCanonicalParent",
    "fromObject": "CommandSurface",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-cloud-cli-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommandSurface": "entityId",
  "AgentExecution": "entityId",
  "SessionRecord": "entityId",
  "WaveDefinition": "entityId",
  "RuntimeBenchmark": "entityId",
  "PinnedSurface": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-command-surface": {
    "objectType": "CommandSurface",
    "primaryKey": "entityId"
  },
  "start-agent-execution": {
    "objectType": "AgentExecution",
    "primaryKey": "entityId"
  },
  "open-session-record": {
    "objectType": "SessionRecord",
    "primaryKey": "entityId"
  },
  "close-wave-definition": {
    "objectType": "WaveDefinition",
    "primaryKey": "entityId"
  },
  "record-runtime-benchmark": {
    "objectType": "RuntimeBenchmark",
    "primaryKey": "entityId"
  },
  "pin-surface-coordinate": {
    "objectType": "PinnedSurface",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
