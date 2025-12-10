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

