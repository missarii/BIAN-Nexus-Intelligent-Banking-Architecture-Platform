import { APIEndpoint, BIANServiceDomain, ApiMappingResult } from '../types/bian';
import { BIAN_14_DOMAINS } from '../data/bian14Data';

export function analyzeAndMapApi(
  api: APIEndpoint, 
  customDomains: BIANServiceDomain[] = BIAN_14_DOMAINS
): ApiMappingResult {
  let bestMatchDomain: BIANServiceDomain | null = null;
  let bestOperation = customDomains[0].operations[0];
  let highestScore = 0;
  let bestEvidence = {
    terminologyMatch: false,
    schemaMatch: false,
    behaviorMatch: false,
    businessObjectMatch: false,
    matchedKeywords: [] as string[],
    reasons: [] as string[]
  };
  let warnings: string[] = [];

  const apiText = `${api.path} ${api.summary} ${api.description} ${api.tags.join(' ')} ${api.serviceName}`.toLowerCase();
  const reqFields = api.requestSchema ? Object.keys(api.requestSchema).map(f => f.toLowerCase()) : [];
  const resFields = api.responseSchema ? Object.keys(api.responseSchema).map(f => f.toLowerCase()) : [];
  const allFields = [...reqFields, ...resFields];

  for (const domain of customDomains) {
    let score = 0;
    const currentMatchedKeywords: string[] = [];
    const currentReasons: string[] = [];
    let termMatch = false;
    let schemaMatch = false;
    let behaviorMatch = false;
    let boMatch = false;

