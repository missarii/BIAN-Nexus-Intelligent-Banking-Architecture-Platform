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

export interface ArchitectureValidationRule {
  id: string;
  code: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  title: string;
  description: string;
  category: 'BIAN_ALIGNMENT' | 'SECURITY' | 'DATA_OWNERSHIP' | 'CYCLIC_DEPENDENCY' | 'EVENT_CONSISTENCY';
}

export interface ValidationIssue {
  ruleId: string;
  ruleCode: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  sourceNodeId: string;
  targetNodeId?: string;
  recommendation: string;
}

export interface GapAnalysisItem {
  bianDomainId: string;
  domainName: string;
  assetType: BIANDomainAssetType;
  businessCapability: string;
  coverageStatus: 'MAPPED' | 'PARTIAL' | 'UNMAPPED';
  mappedApiCount: number;
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW' | 'NONE';
  missingOperations: string[];
  recommendedAction: string;
}

export interface TargetArchitecturePlan {
  projectName: string;
  businessObjective: string;
  requiredBianDomains: string[];
  requiredApis: { path: string; method: string; bianDomain: string; operation: string }[];
  eventBrokerTopics: { topic: string; producer: string; consumer: string }[];
  isoMessages: string[];
  modernizationSteps: string[];
  securityBlueprint: string[];
}
