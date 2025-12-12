import React, { useState } from 'react';
import { BIANServiceDomain } from '../types/bian';
import { Search, Server, FileCode2, Link2, BookOpen, Layers, ChevronRight, Zap } from 'lucide-react';

interface BianKnowledgeRepoProps {
  domains: BIANServiceDomain[];
}

const PATTERN_COLORS: Record<string, string> = {
  Fulfill:   'rgba(6,182,212,.15)',
  Process:   'rgba(99,102,241,.15)',
  Authorize: 'rgba(245,158,11,.15)',
  Register:  'rgba(16,185,129,.15)',
  Evaluate:  'rgba(139,92,246,.15)',
  Agree:     'rgba(236,72,153,.15)',
};

const PATTERN_TEXT: Record<string, string> = {
  Fulfill:   '#67e8f9',
  Process:   '#a5b4fc',
  Authorize: '#fcd34d',
  Register:  '#6ee7b7',
  Evaluate:  '#c4b5fd',
  Agree:     '#f9a8d4',
};

export const BianKnowledgeRepo: React.FC<BianKnowledgeRepoProps> = ({ domains }) => {
  const [search, setSearch]       = useState('');
  const [assetFilter, setAsset]   = useState<string>('ALL');
  const [selectedDomain, setSelectedDomain] = useState<BIANServiceDomain>(domains[0]);

  const assetTypes = ['ALL', ...Array.from(new Set(domains.map(d => d.assetType)))];

  const filtered = domains.filter(d => {
    const q = search.toLowerCase();
    const ok = d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q) || d.businessCapability.toLowerCase().includes(q);
    return ok && (assetFilter === 'ALL' || d.assetType === assetFilter);
  });

  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

