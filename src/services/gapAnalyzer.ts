import { BIANServiceDomain, ApiMappingResult, GapAnalysisItem } from '../types/bian';
import { BIAN_14_DOMAINS } from '../data/bian14Data';

export function calculateGapAnalysis(
  mappings: ApiMappingResult[],
  domains: BIANServiceDomain[] = BIAN_14_DOMAINS
): GapAnalysisItem[] {
  const domainMapCount: Record<string, number> = {};
  mappings.forEach(m => {
    domainMapCount[m.targetBianDomainId] = (domainMapCount[m.targetBianDomainId] || 0) + 1;
  });

  return domains.map(domain => {
    const mappedCount = domainMapCount[domain.id] || 0;
    let coverageStatus: GapAnalysisItem['coverageStatus'] = 'UNMAPPED';
    let riskLevel: GapAnalysisItem['riskLevel'] = 'HIGH';
    let recommendedAction = `Scaffold new microservice for ${domain.name} domain capability.`;

    if (mappedCount >= 2) {
      coverageStatus = 'MAPPED';
      riskLevel = 'NONE';
      recommendedAction = 'Domain well-covered. Maintain API contract automated regression tests.';
    } else if (mappedCount === 1) {
      coverageStatus = 'PARTIAL';
      riskLevel = 'MEDIUM';
      recommendedAction = `Expand API coverage for remaining operations in ${domain.name}.`;
    } else {
      if (domain.name.includes('Fraud') || domain.name.includes('Regulatory')) {
        riskLevel = 'HIGH';
        recommendedAction = `CRITICAL GAP: Missing financial crime / compliance domain ${domain.name}. Prioritize implementation.`;
      }
    }

    const missingOperations = domain.operations.map(op => op.name);

    return {
      bianDomainId: domain.id,
      domainName: domain.name,
      assetType: domain.assetType,
      businessCapability: domain.businessCapability,
      coverageStatus,
      mappedApiCount: mappedCount,
      riskLevel,
      missingOperations,
      recommendedAction
    };
  });
}
