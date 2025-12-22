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
