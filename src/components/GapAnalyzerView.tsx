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

      {/* ─── Hero + summary ─────────────────────────────────────── */}
      <div className="card-gradient-border p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(99,102,241,.15),transparent 70%)', filter: 'blur(20px)' }} />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,.15)' }}>
                <PieChart className="h-4 w-4" style={{ color: '#a5b4fc' }} />
              </div>
              <h2 className="text-lg font-extrabold text-slate-100">BIAN 14.0 Capability Gap Analyzer</h2>
            </div>
            <p className="text-[12px]" style={{ color: '#64748b' }}>
              Evaluates API coverage against BIAN Service Domains to expose unmapped banking capabilities and compliance risks.
            </p>
          </div>

          {/* Coverage summary pills */}
          <div className="flex items-center gap-3 shrink-0">
            {[
              { label: 'Mapped',   val: mapped,   ...COVERAGE_STYLE.MAPPED   },
              { label: 'Partial',  val: partial,  ...COVERAGE_STYLE.PARTIAL  },
              { label: 'Gap',      val: unmapped, ...COVERAGE_STYLE.UNMAPPED },
            ].map(s => (
              <div key={s.label} className="flex flex-col items-center px-4 py-2.5 rounded-xl"
                style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                <span className="text-2xl font-extrabold tabular-nums" style={{ color: s.color }}>{s.val}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: s.color }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5 relative z-10">
          <div className="flex justify-between text-[10px] font-semibold mb-1.5" style={{ color: '#475569' }}>
            <span>Domain Coverage</span>
            <span>{Math.round((mapped / total) * 100)}% Verified</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(30,41,59,.8)' }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${((mapped + partial * 0.5) / total) * 100}%`, background: 'linear-gradient(90deg,#06b6d4,#6366f1)' }} />
          </div>
        </div>
      </div>

