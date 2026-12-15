export const REPO_FULL_NAME = "cloud-itonami/app-itonami-nist" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-nist-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nistpostureactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNist" as const;
export const ONTOLOGY_DISPLAY_NAME = "NIST Security Posture Actor" as const;
export const ONTOLOGY_SUMMARY = "Ontology for NIST CSF 2.0, CMMC L2, and community-profile coordination workflows across the Itonami service plane." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nist-posture-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SecurityPostureAssessment": "entityId",
  "ControlGap": "entityId",
  "CommunityProfile": "entityId",
  "ServicePlaneActor": "entityId",
  "ProtocolNamespace": "entityId",
  "RemediationWorkflow": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-posture-assessment": {
    "objectType": "SecurityPostureAssessment",
    "primaryKey": "entityId"
  },
  "flag-control-gap": {
    "objectType": "ControlGap",
    "primaryKey": "entityId"
  },
  "launch-remediation-workflow": {
    "objectType": "RemediationWorkflow",
    "primaryKey": "entityId"
  },
  "register-community-profile": {
    "objectType": "CommunityProfile",
    "primaryKey": "entityId"
  },
  "deactivate-protocol-namespace": {
    "objectType": "ProtocolNamespace",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
