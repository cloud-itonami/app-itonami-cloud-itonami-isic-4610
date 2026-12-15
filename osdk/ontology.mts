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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4610 under ADR-2608130100 and ADR-0093.",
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

export const objMandateRecord = defineObject({
  apiName: "MandateRecord",
  displayName: "Mandate Record",
  pluralDisplayName: "Mandate Records",
  description: "A commission mandate filed by a principal authorizing a broker to arrange a sale or purchase of goods on their behalf without taking title.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mandateReference: str(),
    principalName: str(),
    goodsDescription: str(),
    mandateValue: dbl(),
    isOnFile: bool(),
    filedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrincipalDiligence = defineObject({
  apiName: "PrincipalDiligence",
  displayName: "Principal Diligence",
  pluralDisplayName: "Principal Diligences",
  description: "Per-jurisdiction regulatory verification record covering principal identity, dual-agency disclosure, and sanctions screening for a commission broker.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    identityVerified: bool(),
    dualAgencyDisclosed: bool(),
    sanctionsCleared: bool(),
    riskScore: int(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDealConfirmation = defineObject({
  apiName: "DealConfirmation",
  displayName: "Deal Confirmation",
  pluralDisplayName: "Deal Confirmations",
  description: "Record confirming a trade arrangement between two principals brokered by the commission intermediary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dealReference: str(),
    sellerPrincipalId: str(),
    buyerPrincipalId: str(),
    dealValue: dbl(),
    isConfirmed: bool(),
    confirmedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommissionInvoice = defineObject({
  apiName: "CommissionInvoice",
  displayName: "Commission Invoice",
  pluralDisplayName: "Commission Invoices",
  description: "Settlement invoice for the commission fee owed by a principal to the broker upon deal completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    commissionRate: dbl(),
    commissionAmount: dbl(),
    isSettled: bool(),
    settledAt: ts(),
    dueDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrokeragePhase = defineObject({
  apiName: "BrokeragePhase",
  displayName: "Brokerage Phase",
  pluralDisplayName: "Brokerage Phases",
  description: "State machine phase tracking the lifecycle of a brokerage engagement from mandate intake through settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isActive: bool(),
    enteredAt: ts(),
    exitedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedger = defineObject({
  apiName: "GovernanceLedger",
  displayName: "Governance Ledger",
  pluralDisplayName: "Governance Ledgers",
  description: "Immutable audit ledger recording governance decisions, governor rulings, and compliance events for the brokerage operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    governorRuling: str(),
    isCompliant: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMandateDiligence = defineLink({
  apiName: "mandateDiligence",
  one: {
    object: objMandateRecord,
    metadata: {
      apiName: "diligenceRecords",
      displayName: "diligenceRecords",
      pluralDisplayName: "diligenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrincipalDiligence,
    metadata: {
      apiName: "mandateRecord",
      displayName: "mandateRecord",
      pluralDisplayName: "mandateRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDiligenceDeal = defineLink({
  apiName: "diligenceDeal",
  one: {
    object: objPrincipalDiligence,
    metadata: {
      apiName: "dealConfirmations",
      displayName: "dealConfirmations",
      pluralDisplayName: "dealConfirmations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDealConfirmation,
    metadata: {
      apiName: "diligenceRecord",
      displayName: "diligenceRecord",
      pluralDisplayName: "diligenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDealInvoice = defineLink({
  apiName: "dealInvoice",
  one: {
    object: objDealConfirmation,
    metadata: {
      apiName: "invoices",
      displayName: "invoices",
      pluralDisplayName: "invoices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommissionInvoice,
    metadata: {
      apiName: "dealConfirmation",
      displayName: "dealConfirmation",
      pluralDisplayName: "dealConfirmation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseLedger = defineLink({
  apiName: "phaseLedger",
  one: {
    object: objBrokeragePhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceLedger,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMandatePhase = defineLink({
  apiName: "mandatePhase",
  one: {
    object: objMandateRecord,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrokeragePhase,
    metadata: {
      apiName: "mandateRecord",
      displayName: "mandateRecord",
      pluralDisplayName: "mandateRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileMandate = defineCreateObjectAction({
  objectType: objMandateRecord,
  apiName: "file-mandate",
  displayName: "File Mandate",
  description: "Creates a new mandate record when a principal authorizes a broker to arrange a trade on their behalf.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mandateReference: reqStr(),
    principalName: reqStr(),
    goodsDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDiligence = defineCreateObjectAction({
  objectType: objPrincipalDiligence,
  apiName: "run-diligence",
  displayName: "Run Principal Diligence",
  description: "Initiates per-jurisdiction regulatory verification including identity, dual-agency disclosure, and sanctions screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    identityVerified: reqBool(),
    dualAgencyDisclosed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmDeal = defineCreateObjectAction({
  objectType: objDealConfirmation,
  apiName: "confirm-deal",
  displayName: "Confirm Deal",
  description: "Records confirmation of a trade arrangement between two principals brokered by the intermediary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dealReference: reqStr(),
    sellerPrincipalId: reqStr(),
    buyerPrincipalId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objCommissionInvoice,
  apiName: "settle-invoice",
  displayName: "Settle Commission Invoice",
  description: "Marks a commission invoice as settled and records the payment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    commissionRate: reqDbl(),
    commissionAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePhase = defineCreateObjectAction({
  objectType: objBrokeragePhase,
  apiName: "advance-phase",
  displayName: "Advance Brokerage Phase",
  description: "Transitions the brokerage engagement to the next lifecycle phase and logs the transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogGovernanceEvent = defineCreateObjectAction({
  objectType: objGovernanceLedger,
  apiName: "log-governance-event",
  displayName: "Log Governance Event",
  description: "Appends an immutable audit entry to the governance ledger recording a governor ruling or compliance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    governorRuling: reqStr(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
