import React, { useState } from 'react';
import { Sparkles, X, Cpu, ChevronRight, Layers, Radio, Lock } from 'lucide-react';
import { BIANServiceDomain } from '../types/bian';

interface AiAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  domains: BIANServiceDomain[];
}

export const AiAdvisorModal: React.FC<AiAdvisorModalProps> = ({ isOpen, onClose, domains }) => {
  const [prompt, setPrompt] = useState(
    'We need a real-time international instant payment platform with fraud screening and async notification stream.'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult]             = useState<any>(null);

  if (!isOpen) return null;

  const handleGenerate = () => {
    setIsGenerating(true);
    setResult(null);
    setTimeout(() => {
      setResult({
        title: 'Target Architecture: Real-Time International Instant Payments',
        requiredBianDomains: [
          'Payment Order (PO-01)',
          'Current Account (CA-02)',
          'Fraud Evaluation (FM-04)',
          'Financial Gateway (FG-05)',
        ],
        apisToScaffold: [
          { method: 'POST', path: '/api/v1/payments/international-instant', domain: 'Payment Order' },
          { method: 'GET',  path: '/api/v1/accounts/{id}/balance',          domain: 'Current Account' },
          { method: 'POST', path: '/api/v1/fraud/screen',                   domain: 'Fraud Evaluation' },
          { method: 'POST', path: '/api/v1/clearing/swift/pacs008',         domain: 'Financial Gateway' },
        ],
        eventTopics: [
          { topic: 'payment.order.initiated.v1',   producer: 'payment-service',         schema: 'Avro' },
          { topic: 'fraud.assessment.completed.v1',producer: 'risk-fraud-service',      schema: 'Avro' },
          { topic: 'swift.clearing.dispatched.v1', producer: 'clearing-gateway-service',schema: 'Avro' },
        ],
        isoMessages: ['pain.001.001.11', 'pacs.008.001.10', 'camt.054.001.10'],
        securityControls: ['OAuth2 Bearer JWT at API Gateway', 'mTLS on SWIFT Gateway', 'Kafka TLS wire encryption'],
        steps: [
          '1. Deploy Payment Order microservice with idempotent POST endpoint.',
          '2. Publish payment.order.initiated.v1 event to Kafka bus on each submission.',
          '3. Fraud service subscribes asynchronously for real-time ML evaluation.',
          '4. On approved score, dispatch pacs.008 ISO 20022 packet over Financial Gateway.',
        ],
      });
      setIsGenerating(false);
    }, 900);
  };

  const METHOD_COLOR: Record<string, string> = {
    POST: '#a5b4fc', GET: '#34d399', PUT: '#fcd34d', DELETE: '#f87171',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(2,8,23,.8)', backdropFilter: 'blur(20px)' }}>
      {/* Modal container */}
      <div className="relative w-full max-w-3xl rounded-2xl max-h-[92vh] overflow-y-auto animate-fadeIn glass-panel"
        style={{ border: '1px solid rgba(6,182,212,.25)', boxShadow: '0 0 60px rgba(6,182,212,.12)' }}>

        {/* ── Top decorative glow ── */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-24 w-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(6,182,212,.2),transparent 70%)', filter: 'blur(16px)' }} />

        {/* ── Header ── */}
        <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid rgba(255,255,255,.06)' }}>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl flex items-center justify-center pulse-ring"
              style={{ background: 'rgba(6,182,212,.12)', border: '1px solid rgba(6,182,212,.3)' }}>
              <Sparkles className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-[16px] font-extrabold text-slate-100">AI Banking Architecture Advisor</h2>
              <p className="text-[11px]" style={{ color: '#475569' }}>RAG engine queries BIAN 14.0 Dec 2025 knowledge base &amp; ISO 20022 standards</p>
            </div>
          </div>
          <button onClick={onClose}
            className="h-8 w-8 rounded-lg flex items-center justify-center transition-all cursor-pointer"
            style={{ background: 'rgba(30,41,59,.8)', border: '1px solid rgba(255,255,255,.06)' }}>
            <X className="h-4 w-4 text-slate-400" />
          </button>
        </div>

        {/* ── Prompt area ── */}
        <div className="p-6 space-y-4">
          <div>
            <span className="section-eyebrow block mb-2">Describe Banking Capability or System Requirement</span>
            <textarea rows={3} value={prompt} onChange={e => setPrompt(e.target.value)}
              className="w-full p-3.5 rounded-xl text-[13px] outline-none resize-none transition-all"
              style={{ background: 'rgba(10,15,30,.8)', border: '1px solid rgba(6,182,212,.18)', color: '#e2e8f0' }}
              onFocus={e => (e.currentTarget.style.borderColor = 'rgba(6,182,212,.45)')}
              onBlur={e  => (e.currentTarget.style.borderColor = 'rgba(6,182,212,.18)')} />
          </div>
          <button onClick={handleGenerate} disabled={isGenerating} className="btn-primary w-full justify-center" style={{ padding: '11px' }}>
            <Cpu className="h-4 w-4" />
            {isGenerating ? 'Synthesizing target architecture…' : 'Generate Target Architecture Blueprint'}
          </button>
        </div>

        {/* ── Results ── */}
        {result && (
          <div className="px-6 pb-6 space-y-5 animate-fadeIn" style={{ borderTop: '1px solid rgba(255,255,255,.06)' }}>
            <h3 className="font-bold text-cyan-300 pt-5">{result.title}</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* BIAN Domains */}
              <div className="p-4 rounded-xl space-y-2.5" style={{ background: 'rgba(10,15,30,.7)', border: '1px solid rgba(6,182,212,.15)' }}>
                <span className="section-eyebrow">Required BIAN 14.0 Domains</span>
                {result.requiredBianDomains.map((d: string) => (
                  <div key={d} className="flex items-center gap-1.5 text-[12px] font-mono font-semibold" style={{ color: '#67e8f9' }}>
                    <ChevronRight className="h-3 w-3 text-cyan-600" /> {d}
                  </div>
                ))}
              </div>

              {/* ISO 20022 */}
              <div className="p-4 rounded-xl space-y-2.5" style={{ background: 'rgba(10,15,30,.7)', border: '1px solid rgba(16,185,129,.15)' }}>
                <span className="section-eyebrow">ISO 20022 Messages</span>
                {result.isoMessages.map((m: string) => (
                  <div key={m} className="flex items-center gap-1.5 text-[12px] font-mono font-semibold" style={{ color: '#6ee7b7' }}>
                    <ChevronRight className="h-3 w-3 text-emerald-600" /> {m}
                  </div>
                ))}
              </div>
            </div>

            {/* API endpoints */}
            <div className="p-4 rounded-xl space-y-2.5" style={{ background: 'rgba(10,15,30,.7)', border: '1px solid rgba(99,102,241,.15)' }}>
              <span className="section-eyebrow">Target Microservice APIs</span>
              {result.apisToScaffold.map((api: any, i: number) => (
                <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg"
                  style={{ background: 'rgba(15,23,42,.8)', border: '1px solid rgba(255,255,255,.05)' }}>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                      style={{ background: 'rgba(99,102,241,.2)', color: METHOD_COLOR[api.method] ?? '#94a3b8' }}>
                      {api.method}
                    </span>
                    <span className="font-mono text-[11px] text-slate-200">{api.path}</span>
                  </div>
                  <span className="text-[10px]" style={{ color: '#64748b' }}>{api.domain}</span>
                </div>
              ))}
            </div>

            {/* Kafka topics */}
            <div className="p-4 rounded-xl space-y-2.5" style={{ background: 'rgba(10,15,30,.7)', border: '1px solid rgba(245,158,11,.15)' }}>
              <span className="section-eyebrow">Kafka Event Bus Topics</span>
              {result.eventTopics.map((t: any) => (
                <div key={t.topic} className="flex items-center justify-between py-2 px-3 rounded-lg"
                  style={{ background: 'rgba(15,23,42,.8)', border: '1px solid rgba(255,255,255,.05)' }}>
                  <div className="flex items-center gap-2">
                    <Radio className="h-3.5 w-3.5 text-amber-400" />
                    <span className="font-mono text-[11px] text-amber-200">{t.topic}</span>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded"
                    style={{ background: 'rgba(6,182,212,.1)', color: '#67e8f9' }}>{t.schema}</span>
                </div>
              ))}
            </div>

            {/* Modernization Steps */}
            <div className="p-4 rounded-xl space-y-2" style={{ background: 'rgba(10,15,30,.7)', border: '1px solid rgba(255,255,255,.06)' }}>
              <span className="section-eyebrow">Implementation Roadmap</span>
              {result.steps.map((step: string, i: number) => (
                <div key={i} className="flex items-start gap-2.5 py-2 px-3 rounded-lg text-[12px] text-slate-300"
                  style={{ background: 'rgba(15,23,42,.8)', border: '1px solid rgba(255,255,255,.04)' }}>
                  <span className="text-[10px] font-bold text-cyan-400 font-mono shrink-0">{i + 1}</span>
                  <span>{step.replace(/^\d+\.\s*/, '')}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
