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

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <div className="card-gradient-border p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(16,185,129,.15),transparent 70%)', filter: 'blur(16px)' }} />
        <div className="flex items-center justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(16,185,129,.15)' }}>
                <ArrowLeftRight className="h-4 w-4 text-teal-400" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-100">ISO 20022 Interbank Messaging Crosswalk</h2>
            </div>
            <p className="text-[12px]" style={{ color: '#64748b' }}>
              BIAN 14.0 Dec 2025 explicit ISO 20022 message links for payment, clearing &amp; cash-management rails.
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl text-[11px] font-bold"
            style={{ background: 'rgba(16,185,129,.12)', border: '1px solid rgba(16,185,129,.25)', color: '#6ee7b7' }}>
            ISO 20022 Financial Standard
          </span>
        </div>
      </div>

      {/* ─── Table ──────────────────────────────────────────────── */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead style={{ background: 'rgba(10,15,30,.8)', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
              <tr>
                {['ISO 20022 Message', 'Category', 'BIAN Service Domain', 'BIAN Operation', 'XPath Key Fields'].map(h => (
                  <th key={h} className="px-5 py-3.5 section-eyebrow">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'rgba(255,255,255,.04)' }}>
              {ISO_20022_CROSSWALKS.map((cw, i) => {
                const cs = CATEGORY_STYLE[cw.category] ?? CATEGORY_STYLE.Payments;
                return (
                  <tr key={cw.messageId}
                    className="transition-colors duration-150 hover:bg-white/[.025]">
                    <td className="px-5 py-4">
                      <span className="font-mono font-bold text-[13px] block" style={{ color: '#6ee7b7' }}>{cw.messageId}</span>
                      <span className="text-[11px]" style={{ color: '#64748b' }}>{cw.name}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold"
                        style={{ background: cs.bg, color: cs.color, border: `1px solid ${cs.border}` }}>
                        {cw.category}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-bold text-[12px]" style={{ color: '#67e8f9' }}>{cw.bianServiceDomain}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-semibold text-[12px]" style={{ color: '#a5b4fc' }}>{cw.bianOperation}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {cw.commonFields.map(f => (
                          <span key={f} className="px-2 py-0.5 rounded-md font-mono text-[10px]"
                            style={{ background: 'rgba(10,15,30,.8)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,.15)' }}>
                            {f}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
