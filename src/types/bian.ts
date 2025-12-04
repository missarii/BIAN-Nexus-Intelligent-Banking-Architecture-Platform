export type BIANDomainAssetType = 
  | 'Customer Relationship'
  | 'Sales & Service'
  | 'Payment & Clearing'
  | 'Loans & Deposits'
  | 'Treasury & Risk'
  | 'Corporate & Operations';

export interface BIANServiceOperation {
  id: string;
  name: string;
  actionType: 'Initiate' | 'Execute' | 'Retrieve' | 'Update' | 'Control' | 'Notify' | 'Evaluate' | 'Authorize';
  description: string;
  behaviorQualifier?: string;
}

export interface BIANServiceDomain {
  id: string;
  code: string;
  name: string;
  businessCapability: string;
  assetType: BIANDomainAssetType;
  controlRecord: string;
  functionalPattern: 'Fulfill' | 'Process' | 'Authorize' | 'Register' | 'Evaluate' | 'Agree';
  description: string;
  businessObjects: string[];
  operations: BIANServiceOperation[];
  iso20022Mappings: string[];
  relatedDomainIds: string[];
}

