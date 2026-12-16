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

export const objSecurityPostureAssessment = defineObject({
  apiName: "SecurityPostureAssessment",
  displayName: "Security Posture Assessment",
  pluralDisplayName: "Security Posture Assessments",
  description: "A point-in-time evaluation of an actor's compliance posture against NIST CSF 2.0 and CMMC L2 control families.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    overallScore: dbl(),
    csfTierAchieved: str(),
    cmmcLevel: str(),
    isLocked: bool(),
    lastModifiedAt: ts(),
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

export const objControlGap = defineObject({
  apiName: "ControlGap",
  displayName: "Control Gap",
  pluralDisplayName: "Control Gaps",
  description: "An identified deficiency between current posture and a required control baseline, tracked through remediation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    controlFamily: str(),
    severity: str(),
    remediationDeadline: ts(),
    isResolved: bool(),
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

export const objRemediationWorkflow = defineObject({
  apiName: "RemediationWorkflow",
  displayName: "Remediation Workflow",
  pluralDisplayName: "Remediation Workflows",
  description: "A tracked workflow that orchestrates the closure of one or more control gaps through defined remediation steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowState: str(),
    assignedActorId: str(),
    startedAt: ts(),
    completedAt: ts(),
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

export const objProtocolNamespace = defineObject({
  apiName: "ProtocolNamespace",
  displayName: "Protocol Namespace",
  pluralDisplayName: "Protocol Namespaces",
  description: "A registered protocol namespace used for inter-service communication and identity resolution within the Itonami service plane.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    namespaceUri: str(),
    isActive: bool(),
    registeredAt: ts(),
    deactivatedAt: ts(),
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

export const objServicePlaneActor = defineObject({
  apiName: "ServicePlaneActor",
  displayName: "Service Plane Actor",
  pluralDisplayName: "Service Plane Actors",
  description: "An autonomous or semi-autonomous actor operating within the Itonami service plane, bound to a protocol namespace and community profile.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorType: str(),
    didIdentifier: str(),
    lastHeartbeat: ts(),
    isOperational: bool(),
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

export const objCommunityProfile = defineObject({
  apiName: "CommunityProfile",
  displayName: "Community Profile",
  pluralDisplayName: "Community Profiles",
  description: "A registered profile representing a community of actors sharing common compliance and coordination requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    memberCount: int(),
    coordinationLevel: str(),
    registeredAt: ts(),
    isActive: bool(),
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

export const linkAssessmentCoversGap = defineLink({
  apiName: "assessmentCoversGap",
  one: {
    object: objSecurityPostureAssessment,
    metadata: {
      apiName: "gapsIdentified",
      displayName: "gapsIdentified",
      pluralDisplayName: "gapsIdentified",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControlGap,
    metadata: {
      apiName: "assessmentRecord",
      displayName: "assessmentRecord",
      pluralDisplayName: "assessmentRecord",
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
      apiName: "remediationWorkflows",
      displayName: "remediationWorkflows",
      pluralDisplayName: "remediationWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationWorkflow,
    metadata: {
      apiName: "gapRecord",
      displayName: "gapRecord",
      pluralDisplayName: "gapRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkflowAssignedToActor = defineLink({
  apiName: "workflowAssignedToActor",
  one: {
    object: objRemediationWorkflow,
    metadata: {
      apiName: "assignedWorkflows",
      displayName: "assignedWorkflows",
      pluralDisplayName: "assignedWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServicePlaneActor,
    metadata: {
      apiName: "workflowRecord",
      displayName: "workflowRecord",
      pluralDisplayName: "workflowRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorBoundToNamespace = defineLink({
  apiName: "actorBoundToNamespace",
  one: {
    object: objServicePlaneActor,
    metadata: {
      apiName: "boundNamespaces",
      displayName: "boundNamespaces",
      pluralDisplayName: "boundNamespaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProtocolNamespace,
    metadata: {
      apiName: "actorRecord",
      displayName: "actorRecord",
      pluralDisplayName: "actorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorMemberOfCommunity = defineLink({
  apiName: "actorMemberOfCommunity",
  one: {
    object: objServicePlaneActor,
    metadata: {
      apiName: "communityMemberships",
      displayName: "communityMemberships",
      pluralDisplayName: "communityMemberships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityProfile,
    metadata: {
      apiName: "actorRecord",
      displayName: "actorRecord",
      pluralDisplayName: "actorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "nistSecurityPostureToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "nistSecurityPostureGovernedRecords",
      displayName: "nistSecurityPostureGovernedRecords",
      pluralDisplayName: "nistSecurityPostureGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityPostureAssessment,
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
  apiName: "nistSecurityPostureToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "nistSecurityPostureDomainItems",
      displayName: "nistSecurityPostureDomainItems",
      pluralDisplayName: "nistSecurityPostureDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityPostureAssessment,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiatePostureAssessment = defineCreateObjectAction({
  objectType: objSecurityPostureAssessment,
  apiName: "initiate-posture-assessment",
  displayName: "Initiate Posture Assessment",
  description: "Creates a new SecurityPostureAssessment record and begins evaluation against NIST CSF 2.0 and CMMC L2 baselines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    overallScore: reqDbl(),
    csfTierAchieved: reqStr(),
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
  description: "Registers a newly identified control gap against the current posture assessment with severity and deadline metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    controlFamily: reqStr(),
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
  description: "Initiates a remediation workflow for one or more flagged control gaps and assigns a responsible service-plane actor.",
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

export const actionDeactivateProtocolNamespace = defineCreateObjectAction({
  objectType: objProtocolNamespace,
  apiName: "deactivate-protocol-namespace",
  displayName: "Deactivate Protocol Namespace",
  description: "Marks a protocol namespace as inactive, preventing new actor registrations under that namespace.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    namespaceUri: reqStr(),
    isActive: reqBool(),
    registeredAt: reqTs(),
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
  description: "Creates a new community profile and establishes initial coordination requirements for participating actors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    memberCount: reqInt(),
    coordinationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
