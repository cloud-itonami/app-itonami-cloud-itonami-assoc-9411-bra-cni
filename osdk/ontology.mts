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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-bra-cni under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "A self-regulatory rule or code of conduct published by CNI governing industry conduct.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    enforcementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation derived from a regulatory rule that member entities must fulfill.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    deadlineDays: int(),
    penaltyAmountBrl: dbl(),
    isMandatory: bool(),
    ruleId: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEntity = defineObject({
  apiName: "MemberEntity",
  displayName: "Member Entity",
  pluralDisplayName: "Member Entitys",
  description: "A business, employer, or professional membership organization registered with CNI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    cnpj: str(),
    membershipTier: str(),
    joinedDate: ts(),
    sectorCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementRecord = defineObject({
  apiName: "EnforcementRecord",
  displayName: "Enforcement Record",
  pluralDisplayName: "Enforcement Records",
  description: "An audit or enforcement action taken against a member entity for rule non-compliance.",
  primaryKeyPropertyApiName: "enforcementId",
  titlePropertyApiName: "enforcementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    enforcementId: str(),
    findingSummary: str(),
    severityLevel: str(),
    resolutionDate: ts(),
    fineAmountBrl: dbl(),
    isResolved: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording a governance event in the rule lifecycle.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    isImmutable: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFederationLink = defineObject({
  apiName: "FederationLink",
  displayName: "Federation Link",
  pluralDisplayName: "Federation Links",
  description: "A cross-jurisdictional reference linking CNI rules to equivalent rules in other national catalogs.",
  primaryKeyPropertyApiName: "federationLinkId",
  titlePropertyApiName: "federationLinkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    federationLinkId: str(),
    sourceCatalog: str(),
    targetCatalog: str(),
    alignmentScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleObligation = defineLink({
  apiName: "ruleObligation",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkEntityObligation = defineLink({
  apiName: "entityObligation",
  one: {
    object: objMemberEntity,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberEntity",
      displayName: "memberEntity",
      pluralDisplayName: "memberEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityEnforcement = defineLink({
  apiName: "entityEnforcement",
  one: {
    object: objMemberEntity,
    metadata: {
      apiName: "enforcementRecords",
      displayName: "enforcementRecords",
      pluralDisplayName: "enforcementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnforcementRecord,
    metadata: {
      apiName: "memberEntity",
      displayName: "memberEntity",
      pluralDisplayName: "memberEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnforcementRule = defineLink({
  apiName: "enforcementRule",
  one: {
    object: objEnforcementRecord,
    metadata: {
      apiName: "violatedRules",
      displayName: "violatedRules",
      pluralDisplayName: "violatedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "enforcementRecord",
      displayName: "enforcementRecord",
      pluralDisplayName: "enforcementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enforcementId",
});

export const linkRuleAuditTrail = defineLink({
  apiName: "ruleAuditTrail",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedRule",
      displayName: "auditedRule",
      pluralDisplayName: "auditedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const actionPublishRegulatoryRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "publish-regulatory-rule",
  displayName: "Publish Regulatory Rule",
  description: "Publishes a new self-regulatory rule into the CNI catalog and creates an initial audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEnforcementAction = defineCreateObjectAction({
  objectType: objEnforcementRecord,
  apiName: "record-enforcement-action",
  displayName: "Record Enforcement Action",
  description: "Logs an enforcement action against a member entity for non-compliance with a specific rule.",
  status: "active",
  parameterConfiguration: {
    enforcementId: reqStr(),
    findingSummary: reqStr(),
    severityLevel: reqStr(),
    resolutionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveEnforcement = defineCreateObjectAction({
  objectType: objEnforcementRecord,
  apiName: "resolve-enforcement",
  displayName: "Resolve Enforcement",
  description: "Marks an enforcement record as resolved and records the resolution date and outcome.",
  status: "active",
  parameterConfiguration: {
    enforcementId: reqStr(),
    findingSummary: reqStr(),
    severityLevel: reqStr(),
    resolutionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberEntity = defineCreateObjectAction({
  objectType: objMemberEntity,
  apiName: "register-member-entity",
  displayName: "Register Member Entity",
  description: "Registers a new business or professional organization as a CNI member entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    cnpj: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFederationAlignment = defineCreateObjectAction({
  objectType: objFederationLink,
  apiName: "verify-federation-alignment",
  displayName: "Verify Federation Alignment",
  description: "Marks a cross-catalog federation link as human-verified after semantic alignment review.",
  status: "active",
  parameterConfiguration: {
    federationLinkId: reqStr(),
    sourceCatalog: reqStr(),
    targetCatalog: reqStr(),
    alignmentScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
