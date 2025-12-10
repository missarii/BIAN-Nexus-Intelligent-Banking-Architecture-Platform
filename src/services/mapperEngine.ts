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

    // Signal 1: Terminology & Domain Keywords match (35 pts max)
    const domainKeywords = [
      domain.name.toLowerCase(),
      domain.code.toLowerCase(),
      ...domain.name.toLowerCase().split(' ')
    ];

    for (const kw of domainKeywords) {
      if (kw.length > 3 && apiText.includes(kw)) {
        score += 15;
        termMatch = true;
        currentMatchedKeywords.push(kw);
      }
    }
    if (termMatch) {
      currentReasons.push(`Domain terminology "${domain.name}" matched endpoint path/summary`);
    }

    // Signal 2: Business Objects match (25 pts max)
    for (const bo of domain.businessObjects) {
      const boLower = bo.toLowerCase();
      if (apiText.includes(boLower) || allFields.some(f => f.includes(boLower.split(' ')[0]))) {
        score += 15;
        boMatch = true;
        currentMatchedKeywords.push(bo);
        currentReasons.push(`Payload payload entity matches BIAN Business Object "${bo}"`);
      }
    }

