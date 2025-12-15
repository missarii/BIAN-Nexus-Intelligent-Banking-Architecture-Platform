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

      {/* ─── Hero banner ─────────────────────────────────────────── */}
      <div className="card-gradient-border p-6 rounded-2xl overflow-hidden relative">
        {/* decorative glow blob */}
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,.18), transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(6,182,212,.15)' }}>
                <BookOpen className="h-4 w-4 text-cyan-400" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-100">BIAN 14.0 Knowledge Repository</h2>
            </div>
            <p className="text-sm" style={{ color: '#64748b' }}>
              Official Service Domains, Control Records, Behavior Qualifiers &amp; ISO 20022 crosswalk — December 2025 release.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="px-3 py-1.5 rounded-xl text-[11px] font-bold tracking-wide"
              style={{ background: 'rgba(6,182,212,.12)', border: '1px solid rgba(6,182,212,.25)', color: '#67e8f9' }}>
              BIAN 14.0 · Dec 2025
            </span>
            <span className="px-3 py-1.5 rounded-xl text-[11px] font-bold"
              style={{ background: 'rgba(30,41,59,.8)', border: '1px solid rgba(255,255,255,.08)', color: '#94a3b8' }}>
              {domains.length} Domains
            </span>
          </div>
        </div>
      </div>

      {/* ─── Search + filters ────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search domain name, code, or business capability…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
            style={{ background: 'rgba(15,23,42,.8)', border: '1px solid rgba(255,255,255,.07)' }}
            onFocus={e => (e.currentTarget.style.borderColor = 'rgba(6,182,212,.4)')}
            onBlur={e  => (e.currentTarget.style.borderColor = 'rgba(255,255,255,.07)')}
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {assetTypes.map(a => (
            <button key={a} onClick={() => setAsset(a)}
              className="px-3.5 py-2 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer"
              style={{
                background:   assetFilter === a ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(15,23,42,.7)',
                color:        assetFilter === a ? '#020817' : '#64748b',
                border:       assetFilter === a ? 'none' : '1px solid rgba(255,255,255,.06)',
                boxShadow:    assetFilter === a ? '0 4px 12px rgba(6,182,212,.3)' : 'none',
              }}>{a}</button>
          ))}
        </div>
      </div>

      {/* ─── Body ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Domain list */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[680px] overflow-y-auto pr-0.5">
          {filtered.map(domain => {
            const active = selectedDomain.id === domain.id;
            const bg = PATTERN_COLORS[domain.functionalPattern] ?? 'rgba(30,41,59,.5)';
            return (
              <button
                key={domain.id}
                onClick={() => setSelectedDomain(domain)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-150 cursor-pointer ${active ? 'glass-panel-glow' : 'glass-panel hover:border-slate-700/60'}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold"
                      style={{ background: 'rgba(6,182,212,.12)', color: '#67e8f9', border: '1px solid rgba(6,182,212,.2)' }}>
                      {domain.code}
                    </span>
                    <span className="font-bold text-[13px] text-slate-200">{domain.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                      style={{ background: bg, color: PATTERN_TEXT[domain.functionalPattern] ?? '#94a3b8' }}>
                      {domain.functionalPattern}
                    </span>
                    {active && <ChevronRight className="h-3.5 w-3.5 text-cyan-400" />}
                  </div>
                </div>
                <p className="text-[11px] line-clamp-2 leading-relaxed" style={{ color: '#64748b' }}>{domain.description}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[10px] font-medium" style={{ color: '#475569' }}>{domain.businessCapability}</span>
                  <span className="text-[10px] font-bold text-cyan-400 font-mono">{domain.operations.length} ops</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Inspector panel */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-2xl space-y-5 animate-fadeIn">
          {/* Domain header */}
          <div className="flex items-start justify-between pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,.06)' }}>
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-extrabold"
                  style={{ background: 'rgba(6,182,212,.12)', color: '#67e8f9', border: '1px solid rgba(6,182,212,.22)' }}>
                  {selectedDomain.code}
                </span>
                <h2 className="text-xl font-extrabold text-slate-100">{selectedDomain.name}</h2>
              </div>
              <p className="text-[12px]" style={{ color: '#475569' }}>
                <span className="text-slate-400">Asset:</span> {selectedDomain.assetType} &nbsp;·&nbsp;
                <span className="text-slate-400">Capability:</span>{' '}
                <span style={{ color: '#67e8f9' }}>{selectedDomain.businessCapability}</span>
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg text-[11px] font-semibold"
              style={{ background: PATTERN_COLORS[selectedDomain.functionalPattern], color: PATTERN_TEXT[selectedDomain.functionalPattern], border: `1px solid ${PATTERN_TEXT[selectedDomain.functionalPattern]}44` }}>
              {selectedDomain.functionalPattern} Pattern
            </span>
          </div>

          {/* Description */}
          <p className="text-[13px] leading-relaxed text-slate-300">{selectedDomain.description}</p>

          {/* Meta row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl" style={{ background: 'rgba(15,23,42,.8)', border: '1px solid rgba(255,255,255,.06)' }}>
              <span className="section-eyebrow block mb-1">Control Record</span>
              <span className="text-[13px] font-semibold text-slate-200">{selectedDomain.controlRecord}</span>
            </div>
            <div className="p-3 rounded-xl" style={{ background: 'rgba(15,23,42,.8)', border: '1px solid rgba(255,255,255,.06)' }}>
              <span className="section-eyebrow block mb-1">Functional Pattern</span>
              <span className="text-[13px] font-bold" style={{ color: PATTERN_TEXT[selectedDomain.functionalPattern] }}>{selectedDomain.functionalPattern}</span>
            </div>
          </div>

          {/* Service Operations */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Server className="h-4 w-4 text-cyan-400" />
              <span className="section-eyebrow">Service Operations ({selectedDomain.operations.length})</span>
            </div>
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-0.5">
              {selectedDomain.operations.map(op => (
                <div key={op.id} className="flex items-start justify-between p-3 rounded-xl gap-3"
                  style={{ background: 'rgba(15,23,42,.7)', border: '1px solid rgba(255,255,255,.05)' }}>
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase"
                        style={{ background: 'rgba(99,102,241,.15)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,.25)' }}>
                        {op.actionType}
                      </span>
                      <span className="text-[12px] font-bold text-slate-200">{op.name}</span>
                    </div>
                    <p className="text-[11px]" style={{ color: '#64748b' }}>{op.description}</p>
                  </div>
                  {op.behaviorQualifier && (
                    <span className="shrink-0 text-[9px] font-mono px-2 py-0.5 rounded-md whitespace-nowrap"
                      style={{ background: 'rgba(6,182,212,.08)', color: '#67e8f9', border: '1px solid rgba(6,182,212,.15)' }}>
                      BQ: {op.behaviorQualifier}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Business Objects + ISO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1" style={{ borderTop: '1px solid rgba(255,255,255,.05)' }}>
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <FileCode2 className="h-3.5 w-3.5 text-emerald-400" />
                <span className="section-eyebrow">Business Objects</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedDomain.businessObjects.map(bo => (
                  <span key={bo} className="px-2.5 py-1 text-[11px] font-medium rounded-lg"
                    style={{ background: 'rgba(16,185,129,.1)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,.2)' }}>
                    {bo}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <Link2 className="h-3.5 w-3.5 text-indigo-400" />
                <span className="section-eyebrow">ISO 20022 Crosswalk</span>
              </div>
              <div className="space-y-1.5">
                {selectedDomain.iso20022Mappings.length > 0 ? selectedDomain.iso20022Mappings.map(iso => (
                  <div key={iso} className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg"
                    style={{ background: 'rgba(99,102,241,.08)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,.15)' }}>
                    {iso}
                  </div>
                )) : (
                  <span className="text-[11px]" style={{ color: '#475569' }}>No ISO 20022 mapping defined.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
