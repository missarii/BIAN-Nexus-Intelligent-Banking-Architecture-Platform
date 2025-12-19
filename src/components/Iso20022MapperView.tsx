import React from 'react';
import { ISO_20022_CROSSWALKS } from '../data/bian14Data';
import { ArrowLeftRight } from 'lucide-react';

const CATEGORY_STYLE: Record<string, { bg: string; color: string; border: string }> = {
  Payments:      { bg: 'rgba(6,182,212,.12)',   color: '#67e8f9', border: 'rgba(6,182,212,.25)'  },
  'Cash Management': { bg: 'rgba(99,102,241,.12)', color: '#a5b4fc', border: 'rgba(99,102,241,.25)' },
  Securities:    { bg: 'rgba(245,158,11,.12)',   color: '#fcd34d', border: 'rgba(245,158,11,.25)' },
  Trade:         { bg: 'rgba(16,185,129,.12)',   color: '#34d399', border: 'rgba(16,185,129,.25)' },
};

export const Iso20022MapperView: React.FC = () => {
  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

