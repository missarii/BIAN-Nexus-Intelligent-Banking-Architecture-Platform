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
