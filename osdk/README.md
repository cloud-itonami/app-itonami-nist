<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-nist — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-nist-v1`
- **Display Name**: NIST Security Posture Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `nistSecurityPostureToRepositoryAnchor` -> `gov.RepositoryAnchor`, `nistSecurityPostureToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SecurityPostureAssessment` (PK: `entityId`) — A point-in-time evaluation of an actor's compliance posture against NIST CSF 2.0 and CMMC L2 control families.
- `ControlGap` (PK: `entityId`) — An identified deficiency between current posture and a required control baseline, tracked through remediation.
- `RemediationWorkflow` (PK: `entityId`) — A tracked workflow that orchestrates the closure of one or more control gaps through defined remediation steps.
- `ProtocolNamespace` (PK: `entityId`) — A registered protocol namespace used for inter-service communication and identity resolution within the Itonami service plane.
- `ServicePlaneActor` (PK: `entityId`) — An autonomous or semi-autonomous actor operating within the Itonami service plane, bound to a protocol namespace and community profile.
- `CommunityProfile` (PK: `entityId`) — A registered profile representing a community of actors sharing common compliance and coordination requirements.
