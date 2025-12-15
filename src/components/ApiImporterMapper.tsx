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

