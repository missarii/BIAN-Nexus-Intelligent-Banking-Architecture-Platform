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
