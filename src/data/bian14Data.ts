import { 
  BIANServiceDomain, 
  APIEndpoint, 
  EventTopic, 
  Iso20022Crosswalk, 
  ArchitectureValidationRule 
} from '../types/bian';

export const BIAN_14_DOMAINS: BIANServiceDomain[] = [
  {
    id: 'sd-payment-order',
    code: 'PO-01',
    name: 'Payment Order',
    businessCapability: 'Payment Execution & Processing',
    assetType: 'Payment & Clearing',
    controlRecord: 'Payment Order Procedure',
    functionalPattern: 'Process',
    description: 'Handles the processing and execution of single or batch payment instructions across internal and external rails.',
    businessObjects: ['Payment Instruction', 'Payment Order', 'Settlement Detail', 'Execution Result'],
    operations: [
      { id: 'op-po-01', name: 'Initiate Payment Order', actionType: 'Initiate', description: 'Receives and initiates execution of payment instruction.', behaviorQualifier: 'Single Instant Transfer' },
      { id: 'op-po-02', name: 'Retrieve Payment Order Status', actionType: 'Retrieve', description: 'Retrieves execution state and clearing confirmation.' },
      { id: 'op-po-03', name: 'Cancel Payment Order', actionType: 'Control', description: 'Cancels un-settled pending payment instruction.' },
      { id: 'op-po-04', name: 'Update Payment Routing', actionType: 'Update', description: 'Updates routing clearing channel or rail parameters.' }
    ],
    iso20022Mappings: ['pain.001.001.11 (Customer Credit Transfer)', 'pacs.008.001.10 (FI to FI Payment)', 'camt.054.001.10 (Debit Credit Notification)'],
    relatedDomainIds: ['sd-current-account', 'sd-fraud-management', 'sd-financial-gateway']
  },
  {
    id: 'sd-current-account',
    code: 'CA-02',
    name: 'Current Account',
    businessCapability: 'Account & Deposit Management',
    assetType: 'Loans & Deposits',
    controlRecord: 'Current Account Facility',
    functionalPattern: 'Fulfill',
    description: 'Fulfills and maintains transactional current accounts, balances, credit limits, and interest accruals.',
    businessObjects: ['Account Fulfillment', 'Ledger Account', 'Available Balance', 'Transaction Entry'],
    operations: [
      { id: 'op-ca-01', name: 'Retrieve Account Balance', actionType: 'Retrieve', description: 'Fetches real-time available and ledger balance.' },
      { id: 'op-ca-02', name: 'Execute Account Postings', actionType: 'Execute', description: 'Posts debit or credit transaction entry to ledger account.' },
      { id: 'op-ca-03', name: 'Initiate Account Opening', actionType: 'Initiate', description: 'Sets up new checking account facility.' },
      { id: 'op-ca-04', name: 'Evaluate Overdraft Request', actionType: 'Evaluate', description: 'Calculates overdraft limits and interest terms.' }
    ],
    iso20022Mappings: ['camt.053.001.10 (Bank to Customer Statement)', 'camt.052.001.10 (Bank to Customer Report)'],
    relatedDomainIds: ['sd-customer-profile', 'sd-payment-order']
  },
  {
    id: 'sd-customer-profile',
    code: 'CP-03',
    name: 'Customer Profile',
    businessCapability: 'Party Reference & Master Data',
    assetType: 'Customer Relationship',
    controlRecord: 'Customer Profile Entity',
    functionalPattern: 'Register',
    description: 'Maintains master reference records for individual and corporate banking customers, identities, and KYC tags.',
    businessObjects: ['Customer Party Record', 'Legal Identity', 'Contact Detail', 'KYC Status'],
    operations: [
      { id: 'op-cp-01', name: 'Retrieve Customer Profile', actionType: 'Retrieve', description: 'Returns consolidated customer demographic data.' },
      { id: 'op-cp-02', name: 'Update Customer Information', actionType: 'Update', description: 'Updates phone, address, or tax status details.' },
      { id: 'op-cp-03', name: 'Register New Customer', actionType: 'Initiate', description: 'Creates new party reference entity.' }
    ],
    iso20022Mappings: ['head.001.001.03 (Header Party Reference)'],
    relatedDomainIds: ['sd-customer-agreement', 'sd-current-account']
  },
  {
    id: 'sd-fraud-management',
    code: 'FM-04',
    name: 'Fraud Evaluation',
    businessCapability: 'Financial Crime & Fraud Defense',
    assetType: 'Treasury & Risk',
    controlRecord: 'Fraud Assessment Incident',
    functionalPattern: 'Evaluate',
    description: 'Evaluates transactional patterns and payment instructions against real-time fraud rules and ML models.',
    businessObjects: ['Fraud Alert', 'Risk Assessment Result', 'Rule Evaluation Context'],
    operations: [
      { id: 'op-fm-01', name: 'Evaluate Transaction Risk', actionType: 'Evaluate', description: 'Scores transaction for anomaly or illicit activity.' },
      { id: 'op-fm-02', name: 'Control Suspected Block', actionType: 'Control', description: 'Freezes suspicious account or holds transaction.' }
    ],
    iso20022Mappings: ['camt.029.001.11 (Resolution of Investigation)'],
    relatedDomainIds: ['sd-payment-order', 'sd-current-account']
  },
  {
    id: 'sd-financial-gateway',
    code: 'FG-05',
    name: 'Financial Gateway',
    businessCapability: 'Interbank Clearing & Network Gateway',
    assetType: 'Payment & Clearing',
    controlRecord: 'Gateway Outbound Session',
    functionalPattern: 'Process',
    description: 'Interfaces with external clearing networks such as SWIFT, FedNow, STEP2, and TARGET2.',
    businessObjects: ['Clearing Message Package', 'Network Session', 'Ack/Nack Token'],
    operations: [
      { id: 'op-fg-01', name: 'Transmit Outbound Clearing Message', actionType: 'Execute', description: 'Formats and dispatches SWIFT/ISO message packet.' },
      { id: 'op-fg-02', name: 'Retrieve Clearing Acknowledgement', actionType: 'Retrieve', description: 'Checks network delivery status.' }
    ],
    iso20022Mappings: ['pacs.008.001.10', 'pacs.002.001.12 (Payment Status Report)'],
    relatedDomainIds: ['sd-payment-order']
  },
  {
    id: 'sd-regulatory-reporting',
    code: 'RR-06',
    name: 'Regulatory Reporting',
    businessCapability: 'Compliance & Audit Reporting',
    assetType: 'Treasury & Risk',
    controlRecord: 'Regulatory Compliance File',
    functionalPattern: 'Register',
    description: 'Aggregates transaction ledgers and customer filings for central bank and anti-money laundering submission.',
    businessObjects: ['Compliance Filing', 'AML Log', 'Regulatory Schedule'],
    operations: [
      { id: 'op-rr-01', name: 'Generate AML Report', actionType: 'Execute', description: 'Compiles large cash & suspicious transaction reports.' }
    ],
    iso20022Mappings: ['auth.016.001.02 (Transaction Report)'],
    relatedDomainIds: ['sd-payment-order', 'sd-current-account']
  },
  {
    id: 'sd-customer-agreement',
    code: 'CA-07',
    name: 'Customer Agreement',
    businessCapability: 'Contract & Legal Relationship',
    assetType: 'Customer Relationship',
    controlRecord: 'Master Service Contract',
    functionalPattern: 'Agree',
    description: 'Manages terms, conditions, signature authorizations, and service level agreements for banking clients.',
    businessObjects: ['Service Agreement', 'Terms & Conditions', 'Power of Attorney'],
    operations: [
      { id: 'op-ca-agree-01', name: 'Retrieve Active Agreements', actionType: 'Retrieve', description: 'Fetches signed customer terms and mandate limits.' }
    ],
    iso20022Mappings: ['pain.009.001.07 (Mandate Initiation)'],
    relatedDomainIds: ['sd-customer-profile']
  },
  {
    id: 'sd-credit-facility',
    code: 'CF-08',
    name: 'Credit Facility',
    businessCapability: 'Lending & Credit Underwriting',
    assetType: 'Loans & Deposits',
    controlRecord: 'Credit Line Agreement',
    functionalPattern: 'Authorize',
    description: 'Underwrites, authorizes, and monitors revolving credit facilities, commercial loans, and collateral limits.',
    businessObjects: ['Credit Line', 'Underwriting Scorecard', 'Collateral Vault'],
    operations: [
      { id: 'op-cf-01', name: 'Authorize Credit Drawdown', actionType: 'Authorize', description: 'Authorizes credit facility disbursement.' }
    ],
    iso20022Mappings: [],
    relatedDomainIds: ['sd-current-account']
  }
];

export const SAMPLE_INTERNAL_APIS: APIEndpoint[] = [
  {
    id: 'api-01',
    serviceName: 'payment-service',
    path: '/api/v1/payments/instant-transfer',
    method: 'POST',
    summary: 'Submit instant payment order',
    description: 'Initiates immediate money transfer between debtor and creditor accounts with real-time settlement.',
    requestSchema: {
      debtorIban: 'string',
      creditorIban: 'string',
      amount: 'number',
      currency: 'EUR',
      remittanceInfo: 'string'
    },
    responseSchema: {
      transactionRef: 'string',
      status: 'INITIATED',
      timestamp: 'isoDate'
    },
    parameters: ['X-Idempotency-Key'],
    tags: ['Payments', 'Transfer'],
    securityPolicy: 'OAuth2',
    ownerTeam: 'Payments Squad',
    version: '2.4.0'
  },
  {
    id: 'api-02',
    serviceName: 'account-service',
    path: '/api/v2/accounts/{accountId}/balance',
    method: 'GET',
    summary: 'Get account available & ledger balance',
    description: 'Returns real-time account balances, credit limits, and accrued interest for checking and savings accounts.',
    parameters: ['accountId', 'currency'],
    tags: ['Accounts', 'Balances'],
    securityPolicy: 'OAuth2',
    ownerTeam: 'Core Banking Team',
    version: '2.1.0'
  },
  {
    id: 'api-03',
    serviceName: 'customer-service',
    path: '/api/v1/customers/{customerId}/profile',
    method: 'GET',
    summary: 'Retrieve customer master profile',
    description: 'Returns identity, contact information, risk score, and KYC status for specified party ID.',
    parameters: ['customerId'],
    tags: ['Customers', 'Party'],
    securityPolicy: 'OAuth2',
    ownerTeam: 'Customer Domain Team',
    version: '1.8.0'
  },
  {
    id: 'api-04',
    serviceName: 'risk-fraud-service',
    path: '/api/v1/fraud/assess-transaction',
    method: 'POST',
    summary: 'Screen transaction for fraud risk',
    description: 'Executes real-time machine learning fraud rules on payment payload before dispatching to clearing rail.',
    requestSchema: {
      paymentId: 'string',
      amount: 'number',
      ipAddress: 'string',
      deviceFingerprint: 'string'
    },
    tags: ['Fraud', 'Risk'],
    securityPolicy: 'mTLS',
    ownerTeam: 'Financial Crime Tech',
    version: '3.0.1'
  },
  {
    id: 'api-05',
    serviceName: 'clearing-gateway-service',
    path: '/api/v1/gateway/swift/outbound',
    method: 'POST',
    summary: 'Dispatch SWIFT pacs.008 message',
    description: 'Formats payment order as pacs.008 ISO 20022 XML packet and dispatches over SWIFT Alliance Access network.',
    tags: ['Clearing', 'SWIFT', 'ISO20022'],
    securityPolicy: 'mTLS',
    ownerTeam: 'Interbank Rails Team',
    version: '1.2.0'
  },
  {
    id: 'api-06',
    serviceName: 'account-posting-service',
    path: '/api/v1/accounts/entries/post',
    method: 'POST',
    summary: 'Directly post double-entry ledger posting',
    description: 'Bypasses current account service interface and performs raw database insert into core account ledger tables.',
    tags: ['Legacy', 'Postings'],
    securityPolicy: 'None',
    ownerTeam: 'Legacy Mainframe Squad',
    version: '0.9.5-legacy'
  }
];

export const KAFKA_EVENT_TOPICS: EventTopic[] = [
  {
    id: 'topic-01',
    topicName: 'payment.order.initiated.v1',
    bianDomainId: 'sd-payment-order',
    producerService: 'payment-service',
    consumerServices: ['risk-fraud-service', 'account-service', 'notification-service'],
    schemaType: 'Avro',
    partitions: 12,
    encrypted: true,
    containsPII: true,
    description: 'Emitted when a user initiates a new payment order. Triggers fraud check & balance reservation.'
  },
  {
    id: 'topic-02',
    topicName: 'account.ledger.posted.v1',
    bianDomainId: 'sd-current-account',
    producerService: 'account-service',
    consumerServices: ['regulatory-reporting-service', 'analytics-platform'],
    schemaType: 'Avro',
    partitions: 8,
    encrypted: true,
    containsPII: false,
    description: 'Emitted upon successful debit/credit posting to current account balance ledger.'
  },
  {
    id: 'topic-03',
    topicName: 'customer.profile.updated.raw',
    bianDomainId: 'sd-customer-profile',
    producerService: 'customer-service',
    consumerServices: ['marketing-service', 'crm-sync'],
    schemaType: 'JSON Schema',
    partitions: 4,
    encrypted: false,
    containsPII: true,
    description: 'Raw customer profile changes including SSN and unhashed address details emitted over plain Kafka.'
  }
];

export const ISO_20022_CROSSWALKS: Iso20022Crosswalk[] = [
  {
    messageId: 'pain.001.001.11',
    name: 'Customer Credit Transfer Initiation',
    category: 'Payments',
    bianServiceDomain: 'Payment Order',
    bianOperation: 'Initiate Payment Order',
    isoBusinessArea: 'Payments Initiation (pain)',
    commonFields: ['GrpHdr/MsgId', 'PmtInf/Dbtr/Nm', 'PmtInf/DbtrAcct/Id/IBAN', 'CdtTrfTxInf/Amt']
  },
  {
    messageId: 'pacs.008.001.10',
    name: 'FI to FI Customer Credit Transfer',
    category: 'Payments',
    bianServiceDomain: 'Financial Gateway',
    bianOperation: 'Transmit Outbound Clearing Message',
    isoBusinessArea: 'Payments Clearing & Settlement (pacs)',
    commonFields: ['GrpHdr/SttlmInf', 'CdtTrfTxInf/IntrBkSttlmAmt', 'CdtTrfTxInf/InstgAgt', 'CdtTrfTxInf/InstdAgt']
  },
  {
    messageId: 'camt.053.001.10',
    name: 'Bank to Customer Account Statement',
    category: 'Cash Management',
    bianServiceDomain: 'Current Account',
    bianOperation: 'Execute Account Postings',
    isoBusinessArea: 'Cash Management (camt)',
    commonFields: ['Stmt/Acct/Id/IBAN', 'Stmt/Bal/Amt', 'Stmt/Ntry/Amt', 'Stmt/Ntry/BkTxCd']
  },
  {
    messageId: 'camt.052.001.10',
    name: 'Bank to Customer Account Report',
    category: 'Cash Management',
    bianServiceDomain: 'Current Account',
    bianOperation: 'Retrieve Account Balance',
    isoBusinessArea: 'Cash Management (camt)',
    commonFields: ['Rpt/Acct/Id', 'Rpt/Bal/CreditDebitInd']
  },
  {
    messageId: 'pacs.002.001.12',
    name: 'Payment Status Report',
    category: 'Payments',
    bianServiceDomain: 'Payment Order',
    bianOperation: 'Retrieve Payment Order Status',
    isoBusinessArea: 'Payments Clearing & Settlement (pacs)',
    commonFields: ['OrgnlGrpInfAndSts/OrgnlMsgId', 'TxInfAndSts/TxSts']
  }
];

export const VALIDATION_RULES: ArchitectureValidationRule[] = [
  {
    id: 'rule-01',
    code: 'ARCH-BIAN-01',
    severity: 'CRITICAL',
    title: 'Unmapped Enterprise API Endpoint',
    description: 'Every exposed business API must be mapped to an authorized BIAN Service Domain to ensure domain-driven boundary compliance.',
    category: 'BIAN_ALIGNMENT'
  },
  {
    id: 'rule-02',
    code: 'ARCH-SEC-01',
    severity: 'CRITICAL',
    title: 'PII Exposure on Unencrypted Event Topic',
    description: 'Kafka topics conveying personally identifiable customer information (PII) must enforce TLS encryption & schema payload encryption.',
    category: 'SECURITY'
  },
  {
    id: 'rule-03',
    code: 'ARCH-DATA-01',
    severity: 'CRITICAL',
    title: 'Direct Cross-Domain Database Access',
    description: 'Microservices must not directly access or write to database tables owned by another BIAN Service Domain; access must go via API or domain events.',
    category: 'DATA_OWNERSHIP'
  },
  {
    id: 'rule-04',
    code: 'ARCH-DEP-01',
    severity: 'WARNING',
    title: 'Synchronous Dependency Chain Exceeds Threshold',
    description: 'Synchronous REST request chains exceeding 3 hops introduce cascading degradation latency risk; convert to async Kafka events.',
    category: 'CYCLIC_DEPENDENCY'
  },
  {
    id: 'rule-05',
    code: 'ARCH-SEC-02',
    severity: 'WARNING',
    title: 'Missing Authentication Policy on Internal API',
    description: 'Internal APIs with legacy security setting "None" violate Zero Trust architecture requirements.',
    category: 'SECURITY'
  }
];
