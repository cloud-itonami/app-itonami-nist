import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiatePostureAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    frameworkVersion: {
      displayName: 'FrameworkVersion';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    overallScore: {
      displayName: 'OverallScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new SecurityPostureAssessment record and begins control evaluation against the specified framework version.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameworkVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly overallScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new SecurityPostureAssessment record and begins control evaluation against the specified framework version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiatePostureAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiatePostureAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new SecurityPostureAssessment record and begins control evaluation against the specified framework version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} frameworkVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"double">} overallScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiatePostureAssessment extends ActionDefinition<initiatePostureAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePostureAssessment';
    description: 'Creates a new SecurityPostureAssessment record and begins control evaluation against the specified framework version.';
    displayName: 'Initiate Posture Assessment';
    modifiedEntities: {
      SecurityPostureAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: initiatePostureAssessment.ParamsDefinition;
    rid: 'ri.action.initiate-posture-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-posture-assessment';

    signatures: initiatePostureAssessment.Signatures;
  };
  apiName: 'initiatePostureAssessment';
  type: 'action';
  unsanitizedApiName: 'initiate-posture-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiatePostureAssessment: initiatePostureAssessment = {
  apiName: 'initiatePostureAssessment',
  type: 'action',
  unsanitizedApiName: 'initiate-posture-assessment',
  osdkMetadata: $osdkMetadata,
};
