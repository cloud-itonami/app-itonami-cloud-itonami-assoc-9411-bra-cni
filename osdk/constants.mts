export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-bra-cni" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cniindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411BraCn" as const;
export const ONTOLOGY_DISPLAY_NAME = "CNI Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking self-regulatory rules, compliance obligations, and enforcement history published by the Confederação Nacional da Indústria (CNI) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cni-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "ruleId",
  "ComplianceObligation": "obligationId",
  "MemberEntity": "entityId",
  "EnforcementRecord": "enforcementId",
  "AuditLedgerEntry": "ledgerEntryId",
  "FederationLink": "federationLinkId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "ruleId"
  },
  "record-enforcement-action": {
    "objectType": "EnforcementRecord",
    "primaryKey": "enforcementId"
  },
  "resolve-enforcement": {
    "objectType": "EnforcementRecord",
    "primaryKey": "enforcementId"
  },
  "register-member-entity": {
    "objectType": "MemberEntity",
    "primaryKey": "entityId"
  },
  "verify-federation-alignment": {
    "objectType": "FederationLink",
    "primaryKey": "federationLinkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
