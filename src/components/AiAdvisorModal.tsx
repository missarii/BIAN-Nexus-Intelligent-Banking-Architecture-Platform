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
