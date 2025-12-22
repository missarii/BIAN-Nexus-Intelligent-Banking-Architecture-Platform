import React, { useState } from 'react';
import { APIEndpoint, ApiMappingResult, EventTopic, BIANServiceDomain } from '../types/bian';
import {
  generateOpenApiSpec,
  generateMermaidDiagram,
  generateSpringBootCode
} from '../services/artifactGenerator';
import { Download, FileCode, Copy, Check, Terminal, FileText, Cpu } from 'lucide-react';

interface ArtifactGeneratorViewProps {
  apis: APIEndpoint[];
  mappings: ApiMappingResult[];
  topics: EventTopic[];
  domains: BIANServiceDomain[];
}

const TABS = [
  { id: 'OPENAPI',     label: 'OpenAPI 3.0 JSON',        icon: FileText,  color: '#67e8f9' },
  { id: 'MERMAID',     label: 'Mermaid Architecture',    icon: FileCode,  color: '#a5b4fc' },
  { id: 'SPRING_BOOT', label: 'Spring Boot 4 / Java 25', icon: Terminal,  color: '#6ee7b7' },
];

export const ArtifactGeneratorView: React.FC<ArtifactGeneratorViewProps> = ({
  apis, mappings, topics, domains
}) => {
  const [activeFormat, setActiveFormat] = useState<'OPENAPI' | 'MERMAID' | 'SPRING_BOOT'>('OPENAPI');
  const [copied, setCopied] = useState(false);

  let outputContent = '';
  if (activeFormat === 'OPENAPI')     outputContent = generateOpenApiSpec(apis);
  if (activeFormat === 'MERMAID')     outputContent = generateMermaidDiagram(mappings, topics);
  if (activeFormat === 'SPRING_BOOT') outputContent = generateSpringBootCode(domains[0]);

  const handleCopy = () => {
    navigator.clipboard.writeText(outputContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <div className="card-gradient-border p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute -top-6 -left-6 h-28 w-28 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(6,182,212,.15),transparent 70%)', filter: 'blur(16px)' }} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(6,182,212,.15)' }}>
                <Download className="h-4 w-4 text-cyan-400" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-100">Target Architecture Artifact Exporter</h2>
            </div>
            <p className="text-[12px]" style={{ color: '#64748b' }}>
              Generate OpenAPI 3.0 specs, Mermaid topology diagrams, Spring Boot 4 controllers &amp; Terraform from live mapping data.
            </p>
          </div>
          <button onClick={handleCopy} className="btn-primary shrink-0" style={{ fontSize: '12px' }}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied!' : 'Copy Artifact'}
          </button>
        </div>
      </div>

      {/* ─── Format tabs ────────────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = activeFormat === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveFormat(tab.id as any)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[12px] font-semibold whitespace-nowrap transition-all cursor-pointer"
              style={isActive
                ? { background: `${tab.color}18`, color: tab.color, border: `1px solid ${tab.color}40`, boxShadow: `0 0 12px ${tab.color}18` }
                : { background: 'rgba(15,23,42,.7)', color: '#64748b', border: '1px solid rgba(255,255,255,.06)' }}>
              <Icon className="h-4 w-4" style={{ color: isActive ? tab.color : '#475569' }} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ─── Code output ────────────────────────────────────────── */}
      <div className="code-block max-h-[560px] overflow-auto">
        <pre className="whitespace-pre">{outputContent}</pre>
      </div>

      {/* ─── Info row ───────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-1">
        <p className="text-[11px]" style={{ color: '#475569' }}>
          ⚠ Generated artifacts are draft scaffolds and require human review before production use.
        </p>
        <span className="text-[11px] font-mono" style={{ color: '#334155' }}>
          {outputContent.split('\n').length} lines generated
        </span>
      </div>
    </div>
  );
};
