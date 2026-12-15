import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateProtocolNamespace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLegacy: {
      displayName: 'IsLegacy';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    namespacePrefix: {
      displayName: 'NamespacePrefix';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    routingWeight: {
      displayName: 'RoutingWeight';
      multiplicity: false;
      nullable: true;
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
   * Marks a protocol namespace as legacy or inactive, halting new routing assignments.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLegacy: ActionParam.PrimitiveType<'boolean'>;

    readonly namespacePrefix: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly routingWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a protocol namespace as legacy or inactive, halting new routing assignments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateProtocolNamespace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateProtocolNamespace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a protocol namespace as legacy or inactive, halting new routing assignments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isLegacy
 * @param {ActionParam.PrimitiveType<"string">} namespacePrefix
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"double">} [routingWeight]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateProtocolNamespace extends ActionDefinition<deactivateProtocolNamespace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateProtocolNamespace';
    description: 'Marks a protocol namespace as legacy or inactive, halting new routing assignments.';
    displayName: 'Deactivate Protocol Namespace';
    modifiedEntities: {
      ProtocolNamespace: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateProtocolNamespace.ParamsDefinition;
    rid: 'ri.action.deactivate-protocol-namespace';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-protocol-namespace';

    signatures: deactivateProtocolNamespace.Signatures;
  };
  apiName: 'deactivateProtocolNamespace';
  type: 'action';
  unsanitizedApiName: 'deactivate-protocol-namespace';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateProtocolNamespace: deactivateProtocolNamespace = {
  apiName: 'deactivateProtocolNamespace',
  type: 'action',
  unsanitizedApiName: 'deactivate-protocol-namespace',
  osdkMetadata: $osdkMetadata,
};
