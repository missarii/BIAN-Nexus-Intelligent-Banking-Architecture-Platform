import React from 'react';
import { GapAnalysisItem } from '../types/bian';
import { PieChart, TrendingUp, AlertOctagon, CheckCircle, Minus } from 'lucide-react';

interface GapAnalyzerViewProps {
  gapItems: GapAnalysisItem[];
}

const COVERAGE_STYLE = {
  MAPPED:   { bg: 'rgba(16,185,129,.12)',  color: '#34d399', border: 'rgba(16,185,129,.25)', dot: '#34d399' },
  PARTIAL:  { bg: 'rgba(245,158,11,.12)',  color: '#fbbf24', border: 'rgba(245,158,11,.25)', dot: '#fbbf24' },
  UNMAPPED: { bg: 'rgba(239,68,68,.12)',   color: '#f87171', border: 'rgba(239,68,68,.25)',  dot: '#f87171' },
};

const RISK_STYLE = {
  HIGH:   { color: '#f87171', bg: 'rgba(239,68,68,.12)',   border: 'rgba(239,68,68,.25)'   },
  MEDIUM: { color: '#fbbf24', bg: 'rgba(245,158,11,.12)',  border: 'rgba(245,158,11,.25)'  },
  LOW:    { color: '#34d399', bg: 'rgba(16,185,129,.12)',  border: 'rgba(16,185,129,.25)'  },
  NONE:   { color: '#64748b', bg: 'rgba(100,116,139,.08)', border: 'rgba(100,116,139,.2)'  },
};

export const GapAnalyzerView: React.FC<GapAnalyzerViewProps> = ({ gapItems }) => {
  const mapped   = gapItems.filter(i => i.coverageStatus === 'MAPPED').length;
  const partial  = gapItems.filter(i => i.coverageStatus === 'PARTIAL').length;
  const unmapped = gapItems.filter(i => i.coverageStatus === 'UNMAPPED').length;
  const total    = gapItems.length;

  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

