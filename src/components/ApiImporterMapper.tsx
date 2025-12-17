import React, { useState } from 'react';
import { APIEndpoint, ApiMappingResult, BIANServiceDomain } from '../types/bian';
import { analyzeAndMapApi } from '../services/mapperEngine';
import { Upload, Play, CheckCircle2, AlertTriangle, Layers, Sparkles, Code2, Plus, ChevronDown } from 'lucide-react';

interface ApiImporterMapperProps {
  apis: APIEndpoint[];
  setApis: React.Dispatch<React.SetStateAction<APIEndpoint[]>>;
  mappings: ApiMappingResult[];
  setMappings: React.Dispatch<React.SetStateAction<ApiMappingResult[]>>;
  domains: BIANServiceDomain[];
}

const METHOD_STYLE: Record<string, { bg: string; color: string; border: string }> = {
  GET:    { bg: 'rgba(16,185,129,.15)',  color: '#34d399', border: 'rgba(16,185,129,.3)'  },
  POST:   { bg: 'rgba(99,102,241,.15)',  color: '#a5b4fc', border: 'rgba(99,102,241,.3)'  },
  PUT:    { bg: 'rgba(245,158,11,.15)',  color: '#fcd34d', border: 'rgba(245,158,11,.3)'  },
  DELETE: { bg: 'rgba(239,68,68,.15)',   color: '#f87171', border: 'rgba(239,68,68,.3)'   },
  PATCH:  { bg: 'rgba(139,92,246,.15)',  color: '#c4b5fd', border: 'rgba(139,92,246,.3)'  },
};

const STATUS_STYLE: Record<string, { bg: string; color: string; border: string }> = {
  VERIFIED:    { bg: 'rgba(16,185,129,.12)',  color: '#34d399', border: 'rgba(16,185,129,.25)' },
  CANDIDATE:   { bg: 'rgba(59,130,246,.12)',  color: '#60a5fa', border: 'rgba(59,130,246,.25)' },
  NEEDS_REVIEW:{ bg: 'rgba(245,158,11,.12)',  color: '#fbbf24', border: 'rgba(245,158,11,.25)' },
  UNMAPPED:    { bg: 'rgba(239,68,68,.12)',   color: '#f87171', border: 'rgba(239,68,68,.25)'  },
};

export const ApiImporterMapper: React.FC<ApiImporterMapperProps> = ({
  apis, setApis, mappings, setMappings, domains
}) => {
  const [selectedApi, setSelectedApi]     = useState<APIEndpoint>(apis[0]);
  const [importJson, setImportJson]       = useState('');
  const [showImporter, setShowImporter]   = useState(false);
  const [isRunning, setIsRunning]         = useState(false);

  const activeMapping = mappings.find(m => m.apiId === selectedApi.id) ?? analyzeAndMapApi(selectedApi, domains);
  const ms = METHOD_STYLE[activeMapping.apiMethod] ?? METHOD_STYLE.POST;
  const ss = STATUS_STYLE[activeMapping.status]   ?? STATUS_STYLE.CANDIDATE;

  const handleRunAll = () => {
    setIsRunning(true);
    setTimeout(() => {
      setMappings(apis.map(a => analyzeAndMapApi(a, domains)));
      setIsRunning(false);
    }, 700);
  };

  const handleImport = () => {
    try {
      const p = JSON.parse(importJson);
      const newApi: APIEndpoint = {
        id: `api-custom-${Date.now()}`,
        serviceName: p.serviceName || 'imported-service',
        path: p.path || '/api/v1/endpoint',
        method: ((p.method || 'POST').toUpperCase()) as any,
        summary: p.summary || 'Imported Endpoint',
        description: p.description || '',
        tags: p.tags || ['Custom'],
        securityPolicy: p.securityPolicy || 'OAuth2',
        ownerTeam: 'Architecture Squad',
        version: '1.0.0',
      };
      setApis(prev => [...prev, newApi]);
      setMappings(prev => [...prev, analyzeAndMapApi(newApi, domains)]);
      setSelectedApi(newApi);
      setShowImporter(false);
      setImportJson('');
    } catch {
      alert('Invalid JSON — provide a valid OpenAPI endpoint snippet.');
    }
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <div className="card-gradient-border p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(99,102,241,.15),transparent 70%)', filter: 'blur(16px)' }} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,.15)' }}>
                <Layers className="h-4 w-4" style={{ color: '#a5b4fc' }} />
              </div>
              <h2 className="text-lg font-extrabold text-slate-100">API Importer &amp; Intelligent BIAN Mapper</h2>
            </div>
            <p className="text-[12px]" style={{ color: '#64748b' }}>
              Multi-signal NLP engine: keyword → business-object → behavior → ISO 20022 analysis against BIAN 14.0 domains.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => setShowImporter(!showImporter)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-[12px] font-semibold cursor-pointer transition-all"
              style={{ background: 'rgba(30,41,59,.8)', color: '#94a3b8', border: '1px solid rgba(255,255,255,.08)' }}>
              <Upload className="h-3.5 w-3.5 text-cyan-400" />
              Import API
            </button>
            <button onClick={handleRunAll} disabled={isRunning} className="btn-primary" style={{ fontSize: '12px', padding: '8px 16px' }}>
              <Play className="h-3.5 w-3.5" />
              {isRunning ? 'Mapping…' : 'Run Mapper Engine'}
            </button>
          </div>
        </div>
      </div>

      {/* ─── Inline Importer ────────────────────────────────────── */}
      {showImporter && (
        <div className="card-gradient-border p-5 rounded-2xl space-y-3 animate-fadeIn">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-cyan-400" />
              <span className="text-[13px] font-bold text-slate-200">Paste OpenAPI 3.x Endpoint JSON</span>
            </div>
            <button onClick={() => setShowImporter(false)} className="text-[11px] text-slate-500 hover:text-slate-300 cursor-pointer">✕ Close</button>
          </div>
          <textarea rows={5}
            placeholder={'{\n  "serviceName": "card-service",\n  "path": "/api/v1/cards/capture",\n  "method": "POST",\n  "summary": "Process POS Card Capture",\n  "tags": ["Cards", "Payments"]\n}'}
            value={importJson}
            onChange={e => setImportJson(e.target.value)}
            className="w-full p-3 rounded-xl font-mono text-[11px] outline-none transition-all resize-none"
            style={{ background: '#010b18', border: '1px solid rgba(6,182,212,.2)', color: '#67e8f9' }} />
          <button onClick={handleImport} className="btn-primary" style={{ fontSize: '12px' }}>
            <Plus className="h-4 w-4" /> Parse &amp; Map Endpoint
          </button>
        </div>
      )}

      {/* ─── Main grid ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Catalog list */}
        <div className="lg:col-span-5 space-y-2 max-h-[660px] overflow-y-auto pr-0.5">
          {apis.map(api => {
            const m = METHOD_STYLE[api.method] ?? METHOD_STYLE.POST;
            const mapR = mappings.find(r => r.apiId === api.id);
            const isActive = selectedApi.id === api.id;
            return (
              <button key={api.id} onClick={() => setSelectedApi(api)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-150 cursor-pointer ${isActive ? 'glass-panel-glow' : 'glass-panel hover:border-slate-700/50'}`}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold"
                      style={{ background: m.bg, color: m.color, border: `1px solid ${m.border}` }}>
                      {api.method}
                    </span>
                    <span className="text-[11px] font-medium" style={{ color: '#64748b' }}>{api.serviceName}</span>
                  </div>
                  {mapR && (
                    <span className="text-[11px] font-bold font-mono"
                      style={{ color: mapR.confidenceScore >= 80 ? '#34d399' : mapR.confidenceScore >= 60 ? '#fbbf24' : '#f87171' }}>
                      {mapR.confidenceScore}%
                    </span>
                  )}
                </div>
                <p className="text-[12px] font-mono font-bold text-slate-200 truncate">{api.path}</p>
                <p className="text-[11px] mt-0.5 line-clamp-1" style={{ color: '#64748b' }}>{api.summary}</p>
                {mapR && (
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[11px]" style={{ color: '#475569' }}>
                      <span style={{ color: '#64748b' }}>→ BIAN:</span>{' '}
                      <span style={{ color: '#67e8f9' }} className="font-semibold">{mapR.targetBianDomainName}</span>
                    </span>
                    {/* mini confidence bar */}
                    <div className="confidence-bar w-16">
                      <div className="confidence-fill" style={{ width: `${mapR.confidenceScore}%` }} />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Inspector */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-2xl space-y-5 animate-fadeIn">

          {/* Header */}
          <div className="flex items-start justify-between pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,.06)' }}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold"
                  style={{ background: ms.bg, color: ms.color, border: `1px solid ${ms.border}` }}>
                  {activeMapping.apiMethod}
                </span>
                <span className="font-mono font-bold text-[13px] text-slate-100">{activeMapping.apiPath}</span>
              </div>
              <p className="text-[11px]" style={{ color: '#64748b' }}>{selectedApi.summary}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-extrabold font-mono" style={{ color: activeMapping.confidenceScore >= 80 ? '#34d399' : activeMapping.confidenceScore >= 60 ? '#fbbf24' : '#f87171' }}>
                {activeMapping.confidenceScore}<span className="text-base text-slate-500">%</span>
              </div>
              <span className="text-[9px] uppercase font-bold tracking-widest" style={{ color: '#475569' }}>Match Score</span>
            </div>
          </div>

          {/* Confidence bar large */}
          <div className="confidence-bar">
            <div className="confidence-fill" style={{ width: `${activeMapping.confidenceScore}%` }} />
          </div>

          {/* BIAN Target card */}
          <div className="p-4 rounded-xl relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(6,182,212,.06), rgba(99,102,241,.06))', border: '1px solid rgba(6,182,212,.2)' }}>
            <div className="absolute -top-6 -right-6 h-20 w-20 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle,rgba(6,182,212,.15),transparent 70%)', filter: 'blur(12px)' }} />
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                <span className="text-[13px] font-bold text-slate-100">BIAN 14.0 Target Recommendation</span>
              </div>
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold"
                style={{ background: ss.bg, color: ss.color, border: `1px solid ${ss.border}` }}>
                {activeMapping.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="section-eyebrow block mb-0.5">BIAN Service Domain</span>
                <span className="text-[14px] font-bold text-cyan-300">{activeMapping.targetBianDomainName}</span>
              </div>
              <div>
                <span className="section-eyebrow block mb-0.5">Service Operation</span>
                <span className="text-[13px] font-semibold text-indigo-300">{activeMapping.targetOperationName}</span>
              </div>
            </div>
            {activeMapping.iso20022Message && (
              <div className="mt-3 px-3 py-2 rounded-lg font-mono text-[11px]"
                style={{ background: 'rgba(0,0,0,.3)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,.15)' }}>
                ISO 20022: <span className="font-bold">{activeMapping.iso20022Message}</span>
              </div>
            )}
          </div>

          {/* Evidence */}
          <div>
            <span className="section-eyebrow block mb-2.5">Signal Evidence &amp; Matching Reasoning</span>
            <div className="space-y-1.5">
              {activeMapping.evidence.reasons.map((r, i) => (
                <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg text-[12px]"
                  style={{ background: 'rgba(16,185,129,.06)', border: '1px solid rgba(16,185,129,.12)' }}>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span style={{ color: '#cbd5e1' }}>{r}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Warnings */}
          {activeMapping.warnings.length > 0 && (
            <div>
              <span className="section-eyebrow block mb-2 text-amber-400">⚠ Risk &amp; Mismatch Warnings</span>
              <div className="space-y-1.5">
                {activeMapping.warnings.map((w, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg text-[12px]"
                    style={{ background: 'rgba(245,158,11,.06)', border: '1px solid rgba(245,158,11,.2)' }}>
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span style={{ color: '#fde68a' }}>{w}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Domain override */}
          <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid rgba(255,255,255,.05)' }}>
            <span className="text-[11px] font-medium" style={{ color: '#475569' }}>Manual override target domain:</span>
            <div className="relative">
              <select
                value={activeMapping.targetBianDomainId}
                onChange={e => {
                  const dom = domains.find(d => d.id === e.target.value);
                  if (dom) setMappings(prev => prev.map(m => m.apiId === selectedApi.id
                    ? { ...m, targetBianDomainId: dom.id, targetBianDomainName: dom.name, targetOperationName: dom.operations[0].name, status: 'VERIFIED' }
                    : m));
                }}
                className="appearance-none pl-3 pr-8 py-1.5 rounded-lg text-[11px] font-semibold outline-none cursor-pointer"
                style={{ background: 'rgba(15,23,42,.9)', border: '1px solid rgba(255,255,255,.08)', color: '#94a3b8' }}>
                {domains.map(d => <option key={d.id} value={d.id}>{d.code} – {d.name}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
