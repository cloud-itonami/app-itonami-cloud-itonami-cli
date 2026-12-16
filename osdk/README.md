<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-cli — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cli-v1`
- **Display Name**: Itonami Cloud CLI Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiCloudCliOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiCloudCliOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommandSurface` (PK: `entityId`) — A named terminal command route registered in the Itonami CLI, mapping a term to a handler and its associated route count.
- `AgentExecution` (PK: `entityId`) — A single governed execution of an Itonami Cloud agent, tracking lifecycle from start through completion with egress and validation posture.
- `SessionRecord` (PK: `entityId`) — An interactive REPL or one-shot session opened through the Itonami CLI, tracking authentication label and lifecycle.
- `WaveDefinition` (PK: `entityId`) — A deployment wave definition used by the Itonami CLI to coordinate release and infrastructure changes across the cloud-itonami platform.
- `RuntimeBenchmark` (PK: `entityId`) — A recorded performance benchmark of the Itonami Cloud runtime, capturing latency, throughput, and resource metrics.
- `PinnedSurface` (PK: `entityId`) — A pinned coordinate binding a specific surface to a verified state, used by the verify-pinned-surface script to ensure reproducibility.
