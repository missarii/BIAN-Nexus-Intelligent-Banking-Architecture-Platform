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

      {/* ─── Gap grid ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {gapItems.map(item => {
          const cs = COVERAGE_STYLE[item.coverageStatus];
          const rs = RISK_STYLE[item.riskLevel];
          return (
            <div key={item.bianDomainId}
              className="glass-panel p-5 rounded-2xl space-y-4 transition-all duration-200"
              style={{ borderColor: item.coverageStatus === 'UNMAPPED' ? 'rgba(239,68,68,.25)' : undefined }}>

              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="section-eyebrow block mb-1">{item.assetType}</span>
                  <h3 className="font-bold text-[14px] text-slate-100">{item.domainName}</h3>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                    style={{ background: cs.bg, color: cs.color, border: `1px solid ${cs.border}` }}>
                    {item.coverageStatus}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                    style={{ background: rs.bg, color: rs.color, border: `1px solid ${rs.border}` }}>
                    {item.riskLevel} RISK
                  </span>
                </div>
              </div>

              <p className="text-[11px]" style={{ color: '#64748b' }}>
                <span className="font-medium" style={{ color: '#94a3b8' }}>Capability:</span> {item.businessCapability}
              </p>

              {/* Metrics row */}
              <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(10,15,30,.5)', border: '1px solid rgba(255,255,255,.05)' }}>
                <div className="text-center flex-1">
                  <span className="text-xl font-extrabold tabular-nums" style={{ color: cs.color }}>{item.mappedApiCount}</span>
                  <span className="text-[9px] uppercase tracking-wider block" style={{ color: '#475569' }}>APIs Mapped</span>
                </div>
                <div className="h-8 w-px" style={{ background: 'rgba(255,255,255,.06)' }} />
                <div className="text-center flex-1">
                  <span className="text-xl font-extrabold tabular-nums" style={{ color: rs.color }}>{item.riskLevel}</span>
                  <span className="text-[9px] uppercase tracking-wider block" style={{ color: '#475569' }}>Gap Risk</span>
                </div>
              </div>

              {/* Action recommendation */}
              <div className="p-3 rounded-xl" style={{ background: 'rgba(15,23,42,.7)', border: '1px solid rgba(255,255,255,.05)' }}>
                <span className="section-eyebrow block mb-1">Recommended Action</span>
                <p className="text-[11px] leading-relaxed text-slate-300">{item.recommendedAction}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
