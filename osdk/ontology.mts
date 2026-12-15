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
  description: "Common governed interface for cloud-itonami/app-itonami-nist under ADR-2608130100 and ADR-0093.",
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

export const objSecurityPostureAssessment = defineObject({
  apiName: "SecurityPostureAssessment",
  displayName: "Security Posture Assessment",
  pluralDisplayName: "Security Posture Assessments",
  description: "A point-in-time evaluation of the Itonami service plane against NIST CSF 2.0 and CMMC L2 controls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    overallScore: dbl(),
    frameworkVersion: str(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objControlGap = defineObject({
  apiName: "ControlGap",
  displayName: "Control Gap",
  pluralDisplayName: "Control Gaps",
  description: "An identified deficiency between current implementation and a required control in a framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    controlId: str(),
    severity: str(),
    remediationDeadline: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunityProfile = defineObject({
  apiName: "CommunityProfile",
  displayName: "Community Profile",
  pluralDisplayName: "Community Profiles",
  description: "A CMMC community profile definition specifying applicable control subsets and maturity levels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    maturityLevel: int(),
    applicableControlCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServicePlaneActor = defineObject({
  apiName: "ServicePlaneActor",
  displayName: "Service Plane Actor",
  pluralDisplayName: "Service Plane Actors",
  description: "An actor entity within the Itonami service plane that participates in security coordination workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    didIdentifier: str(),
    lastHeartbeat: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProtocolNamespace = defineObject({
  apiName: "ProtocolNamespace",
  displayName: "Protocol Namespace",
  pluralDisplayName: "Protocol Namespaces",
  description: "A namespaced protocol identity used for inter-actor communication and compatibility routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    namespacePrefix: str(),
    isLegacy: bool(),
    registrationDate: ts(),
    routingWeight: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationWorkflow = defineObject({
  apiName: "RemediationWorkflow",
  displayName: "Remediation Workflow",
  pluralDisplayName: "Remediation Workflows",
  description: "A tracked workflow for closing identified control gaps through defined remediation steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowState: str(),
    assignedActorId: str(),
    startedAt: ts(),
    completionPercentage: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssessmentCoversGap = defineLink({
  apiName: "assessmentCoversGap",
  one: {
    object: objSecurityPostureAssessment,
    metadata: {
      apiName: "gaps",
      displayName: "gaps",
      pluralDisplayName: "gaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControlGap,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGapAssignedToWorkflow = defineLink({
  apiName: "gapAssignedToWorkflow",
  one: {
    object: objControlGap,
    metadata: {
      apiName: "workflows",
      displayName: "workflows",
      pluralDisplayName: "workflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationWorkflow,
    metadata: {
      apiName: "gap",
      displayName: "gap",
      pluralDisplayName: "gap",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkflowExecutedByActor = defineLink({
  apiName: "workflowExecutedByActor",
  one: {
    object: objRemediationWorkflow,
    metadata: {
      apiName: "actors",
      displayName: "actors",
      pluralDisplayName: "actors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServicePlaneActor,
    metadata: {
      apiName: "workflow",
      displayName: "workflow",
      pluralDisplayName: "workflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfileDefinesScope = defineLink({
  apiName: "profileDefinesScope",
  one: {
    object: objCommunityProfile,
    metadata: {
      apiName: "gaps",
      displayName: "gaps",
      pluralDisplayName: "gaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControlGap,
    metadata: {
      apiName: "profile",
      displayName: "profile",
      pluralDisplayName: "profile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorResolvesNamespace = defineLink({
  apiName: "actorResolvesNamespace",
  one: {
    object: objServicePlaneActor,
    metadata: {
      apiName: "namespaces",
      displayName: "namespaces",
      pluralDisplayName: "namespaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProtocolNamespace,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiatePostureAssessment = defineCreateObjectAction({
  objectType: objSecurityPostureAssessment,
  apiName: "initiate-posture-assessment",
  displayName: "Initiate Posture Assessment",
  description: "Creates a new SecurityPostureAssessment record and begins control evaluation against the specified framework version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    overallScore: reqDbl(),
    frameworkVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagControlGap = defineCreateObjectAction({
  objectType: objControlGap,
  apiName: "flag-control-gap",
  displayName: "Flag Control Gap",
  description: "Records a newly identified deficiency between current implementation and a required framework control.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    controlId: reqStr(),
    severity: reqStr(),
    remediationDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchRemediationWorkflow = defineCreateObjectAction({
  objectType: objRemediationWorkflow,
  apiName: "launch-remediation-workflow",
  displayName: "Launch Remediation Workflow",
  description: "Initiates a tracked remediation workflow for a flagged control gap and assigns a responsible actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowState: reqStr(),
    assignedActorId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCommunityProfile = defineCreateObjectAction({
  objectType: objCommunityProfile,
  apiName: "register-community-profile",
  displayName: "Register Community Profile",
  description: "Registers a new CMMC community profile with its applicable control subset and maturity level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    maturityLevel: reqInt(),
    applicableControlCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateProtocolNamespace = defineCreateObjectAction({
  objectType: objProtocolNamespace,
  apiName: "deactivate-protocol-namespace",
  displayName: "Deactivate Protocol Namespace",
  description: "Marks a protocol namespace as legacy or inactive, halting new routing assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    namespacePrefix: reqStr(),
    isLegacy: reqBool(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
