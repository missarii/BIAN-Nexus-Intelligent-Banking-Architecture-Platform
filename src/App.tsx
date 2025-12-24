import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { BianKnowledgeRepo } from './components/BianKnowledgeRepo';
import { ApiImporterMapper } from './components/ApiImporterMapper';
import { ArchitectureGraphView } from './components/ArchitectureGraphView';
import { EventTopologyView } from './components/EventTopologyView';
import { GapAnalyzerView } from './components/GapAnalyzerView';
import { Iso20022MapperView } from './components/Iso20022MapperView';
import { ArchitectureValidatorView } from './components/ArchitectureValidatorView';
import { ArtifactGeneratorView } from './components/ArtifactGeneratorView';
import { AiAdvisorModal } from './components/AiAdvisorModal';

import { 
  BIAN_14_DOMAINS, 
  SAMPLE_INTERNAL_APIS, 
  KAFKA_EVENT_TOPICS, 
  VALIDATION_RULES 
} from './data/bian14Data';
import { analyzeAndMapApi } from './services/mapperEngine';
import { calculateGapAnalysis } from './services/gapAnalyzer';
import { runArchitectureValidation } from './services/architectureValidator';
import { APIEndpoint, ApiMappingResult, EventTopic, BIANServiceDomain } from './types/bian';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('bian-repo');
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState<boolean>(false);

  // Core Application State
  const [domains] = useState<BIANServiceDomain[]>(BIAN_14_DOMAINS);
  const [apis, setApis] = useState<APIEndpoint[]>(SAMPLE_INTERNAL_APIS);
  const [topics] = useState<EventTopic[]>(KAFKA_EVENT_TOPICS);
  const [mappings, setMappings] = useState<ApiMappingResult[]>(() => 
    SAMPLE_INTERNAL_APIS.map(api => analyzeAndMapApi(api, BIAN_14_DOMAINS))
  );

  // Derived Analytics
  const gapItems = calculateGapAnalysis(mappings, domains);
  const validationIssues = runArchitectureValidation(apis, topics, mappings);

  const stats = {
    apisCount: apis.length,
    bianDomainsCount: domains.length,
    mappedCount: mappings.filter(m => m.status === 'VERIFIED').length,
    issuesCount: validationIssues.length,
    kafkaTopicsCount: topics.length
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openAiAdvisor={() => setIsAiAdvisorOpen(true)}
        stats={stats}
      />

      {/* Main Module Content */}
      <main className="flex-1">
        {activeTab === 'bian-repo' && <BianKnowledgeRepo domains={domains} />}
        {activeTab === 'api-mapper' && (
          <ApiImporterMapper
            apis={apis}
            setApis={setApis}
            mappings={mappings}
            setMappings={setMappings}
            domains={domains}
          />
        )}
        {activeTab === 'arch-graph' && (
          <ArchitectureGraphView
            apis={apis}
            mappings={mappings}
            topics={topics}
            domains={domains}
          />
        )}
        {activeTab === 'event-topology' && <EventTopologyView topics={topics} />}
        {activeTab === 'gap-analyzer' && <GapAnalyzerView gapItems={gapItems} />}
        {activeTab === 'iso20022' && <Iso20022MapperView />}
        {activeTab === 'validator' && (
          <ArchitectureValidatorView
            issues={validationIssues}
            rules={VALIDATION_RULES}
          />
        )}
        {activeTab === 'generator' && (
          <ArtifactGeneratorView
            apis={apis}
            mappings={mappings}
            topics={topics}
            domains={domains}
          />
        )}
      </main>

      {/* AI Advisor RAG Engine Modal */}
      <AiAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        domains={domains}
      />

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,.05)', background: 'rgba(2,8,23,.9)' }} className="py-4 px-6">
        <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded" style={{ background: 'linear-gradient(135deg,#06b6d4,#6366f1)' }} />
            <span className="text-[11px] font-semibold" style={{ color: '#334155' }}>BIAN Nexus</span>
          </div>
          <p className="text-[10px] text-center" style={{ color: '#1e293b' }}>
            Intelligent Enterprise Banking Architecture &amp; API Modernization Platform &nbsp;·&nbsp; BIAN 14.0 December 2025 Specification
          </p>
          <span className="text-[10px] font-mono" style={{ color: '#1e293b' }}>v1.0.0</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
