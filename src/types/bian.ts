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

export interface APIEndpoint {
  id: string;
  serviceName: string;
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  summary: string;
  description: string;
  requestSchema?: Record<string, any>;
  responseSchema?: Record<string, any>;
  parameters?: string[];
  tags: string[];
  securityPolicy: 'OAuth2' | 'mTLS' | 'API Key' | 'None';
  ownerTeam: string;
  version: string;
}

export interface ApiMappingResult {
  apiId: string;
  apiPath: string;
  apiMethod: string;
  targetBianDomainId: string;
  targetBianDomainName: string;
  targetOperationId: string;
  targetOperationName: string;
  confidenceScore: number; // 0 to 100
  evidence: {
    terminologyMatch: boolean;
    schemaMatch: boolean;
    behaviorMatch: boolean;
    businessObjectMatch: boolean;
    matchedKeywords: string[];
    reasons: string[];
  };
  warnings: string[];
  status: 'VERIFIED' | 'CANDIDATE' | 'NEEDS_REVIEW' | 'UNMAPPED';
  iso20022Message?: string;
}

export type ArchitectureNodeType = 
  | 'API'
  | 'BIAN_DOMAIN'
  | 'MICROSERVICE'
  | 'DATABASE'
  | 'KAFKA_TOPIC'
  | 'LEGACY_SYSTEM'
  | 'ISO_MESSAGE';

export interface ArchitectureNodeData {
  label: string;
  nodeType: ArchitectureNodeType;
  bianDomain?: string;
  technology?: string;
  owner?: string;
  version?: string;
  piiData?: boolean;
  status?: 'HEALTHY' | 'WARNING' | 'CRITICAL';
  details?: Record<string, any>;
}

export interface ArchitectureEdgeData {
  label?: string;
  syncType: 'REST_SYNC' | 'KAFKA_ASYNC' | 'DB_DIRECT' | 'ISO_MSG';
  latencyMs?: number;
  encrypted?: boolean;
}

export interface EventTopic {
  id: string;
  topicName: string;
  bianDomainId: string;
  producerService: string;
  consumerServices: string[];
  schemaType: 'Avro' | 'JSON Schema' | 'Protobuf';
  partitions: number;
  encrypted: boolean;
  containsPII: boolean;
  description: string;
}

export interface Iso20022Crosswalk {
  messageId: string; // e.g. pain.001.001.11
  name: string;
  category: 'Payments' | 'Cash Management' | 'Securities' | 'Trade';
  bianServiceDomain: string;
  bianOperation: string;
  isoBusinessArea: string;
  commonFields: string[];
}

