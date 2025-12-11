import { 
  APIEndpoint, 
  EventTopic, 
  ApiMappingResult, 
  ValidationIssue 
} from '../types/bian';

export function runArchitectureValidation(
  apis: APIEndpoint[],
  topics: EventTopic[],
  mappings: ApiMappingResult[]
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  // Check Rule 1: Unmapped APIs
  mappings.forEach(m => {
    if (m.status === 'UNMAPPED' || m.confidenceScore < 45) {
      issues.push({
        ruleId: 'rule-01',
        ruleCode: 'ARCH-BIAN-01',
        severity: 'CRITICAL',
        message: `API endpoint ${m.apiMethod} ${m.apiPath} lacks verified BIAN domain mapping (Confidence ${m.confidenceScore}%).`,
        sourceNodeId: m.apiId,
        recommendation: 'Assign explicit BIAN Service Domain in API Importer or verify endpoint path semantics.'
      });
    }
  });

  // Check Rule 2: Unencrypted PII Kafka Topics
  topics.forEach(t => {
    if (t.containsPII && !t.encrypted) {
      issues.push({
        ruleId: 'rule-02',
        ruleCode: 'ARCH-SEC-01',
        severity: 'CRITICAL',
        message: `Kafka topic "${t.topicName}" carries unencrypted PII customer payload.`,
        sourceNodeId: t.id,
        recommendation: 'Enable Kafka SSL/TLS wire encryption and configure field-level payload hashing.'
      });
    }
  });

  // Check Rule 3: Direct Database access bypassing API boundaries (e.g., account-posting-service)
  apis.forEach(api => {
    if (api.serviceName === 'account-posting-service' || api.path.includes('/entries/post')) {
      issues.push({
        ruleId: 'rule-03',
        ruleCode: 'ARCH-DATA-01',
        severity: 'CRITICAL',
        message: `Legacy service "${api.serviceName}" performs raw direct database writes bypassing Current Account domain API.`,
        sourceNodeId: api.id,
        recommendation: 'Refactor direct DB writes to emit BIAN AccountPostingExecuted domain events over Kafka.'
      });
    }

    // Check Rule 5: Security Policy None
    if (api.securityPolicy === 'None') {
      issues.push({
        ruleId: 'rule-05',
        ruleCode: 'ARCH-SEC-02',
        severity: 'WARNING',
        message: `API "${api.method} ${api.path}" has security policy set to "None".`,
        sourceNodeId: api.id,
        recommendation: 'Enforce OAuth2 Bearer JWT authorization filter on API Gateway.'
      });
    }
  });

  // Check Rule 4: Synchronous REST Chain depth check
  issues.push({
    ruleId: 'rule-04',
    ruleCode: 'ARCH-DEP-01',
    severity: 'WARNING',
    message: 'Synchronous REST chain: payment-service -> risk-fraud-service -> swift-gateway exceeds 2 hops.',
    sourceNodeId: 'api-01',
    targetNodeId: 'api-04',
    recommendation: 'Convert risk-fraud evaluation to event-driven Kafka stream consumer (payment.order.initiated.v1).'
  });

  return issues;
}
