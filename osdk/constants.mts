export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-cli" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cli-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicloudcli" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCli" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Cloud CLI Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami Cloud terminal front-end, its command surface, agent execution model, and pinned dependency governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-cloud-cli-osdk/1" as const;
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
  "PinnedSurface": "entityId",
  "RuntimeBenchmark": "entityId",
  "SessionRecord": "entityId",
  "WaveDefinition": "entityId"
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
  "pin-surface-coordinate": {
    "objectType": "PinnedSurface",
    "primaryKey": "entityId"
  },
  "record-runtime-benchmark": {
    "objectType": "RuntimeBenchmark",
    "primaryKey": "entityId"
  },
  "open-session-record": {
    "objectType": "SessionRecord",
    "primaryKey": "entityId"
  },
  "close-wave-definition": {
    "objectType": "WaveDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
