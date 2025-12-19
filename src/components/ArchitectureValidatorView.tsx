import React from 'react';
import { ValidationIssue, ArchitectureValidationRule } from '../types/bian';
import { ShieldAlert, AlertTriangle, Info, Wrench } from 'lucide-react';

interface ArchitectureValidatorViewProps {
  issues: ValidationIssue[];
  rules: ArchitectureValidationRule[];
}

const SEV_STYLE = {
  CRITICAL: { bg: 'rgba(239,68,68,.08)',   border: 'rgba(239,68,68,.3)',   pill: { bg: 'rgba(239,68,68,.2)',  color: '#fca5a5', border: 'rgba(239,68,68,.4)'  }, icon: ShieldAlert, iconColor: 'text-rose-400'  },
  WARNING:  { bg: 'rgba(245,158,11,.06)',  border: 'rgba(245,158,11,.25)', pill: { bg: 'rgba(245,158,11,.15)', color: '#fde68a', border: 'rgba(245,158,11,.35)' }, icon: AlertTriangle,iconColor: 'text-amber-400' },
  INFO:     { bg: 'rgba(99,102,241,.06)',  border: 'rgba(99,102,241,.2)',  pill: { bg: 'rgba(99,102,241,.15)', color: '#c7d2fe', border: 'rgba(99,102,241,.3)'  }, icon: Info,         iconColor: 'text-indigo-400'},
};

export const ArchitectureValidatorView: React.FC<ArchitectureValidatorViewProps> = ({
  issues, rules
}) => {
  const critical = issues.filter(i => i.severity === 'CRITICAL').length;
  const warning  = issues.filter(i => i.severity === 'WARNING').length;

  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <div className="card-gradient-border p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 h-36 w-36 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(239,68,68,.18),transparent 70%)', filter: 'blur(20px)' }} />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(239,68,68,.15)' }}>
                <ShieldAlert className="h-4 w-4 text-rose-400" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-100">Enterprise Architecture Policy Validator</h2>
            </div>
            <p className="text-[12px]" style={{ color: '#64748b' }}>
              Static compliance engine evaluating BIAN domain boundaries, PII exposure, cyclic dependencies &amp; auth policies.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl"
              style={{ background: 'rgba(239,68,68,.12)', border: '1px solid rgba(239,68,68,.3)' }}>
              <ShieldAlert className="h-4 w-4 text-rose-400" />
              <span className="text-[12px] font-bold text-rose-300">Critical: {critical}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl"
              style={{ background: 'rgba(245,158,11,.12)', border: '1px solid rgba(245,158,11,.3)' }}>
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <span className="text-[12px] font-bold text-amber-300">Warning: {warning}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Issues ─────────────────────────────────────────────── */}
      <div className="space-y-3">
        <span className="section-eyebrow">Active Violations &amp; Compliance Findings ({issues.length})</span>
        {issues.map((issue, idx) => {
          const s = SEV_STYLE[issue.severity] ?? SEV_STYLE.INFO;
          const Icon = s.icon;
          return (
            <div key={idx} className="p-5 rounded-2xl space-y-4 transition-all duration-150 animate-fadeIn glass-panel"
              style={{ borderColor: s.border, background: s.bg }}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-xl shrink-0 flex items-center justify-center"
                    style={{ background: s.pill.bg, border: `1px solid ${s.pill.border}` }}>
                    <Icon className={`h-4 w-4 ${s.iconColor}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold"
                        style={{ background: s.pill.bg, color: s.pill.color, border: `1px solid ${s.pill.border}` }}>
                        {issue.ruleCode}
                      </span>
                    </div>
                    <p className="text-[13px] font-semibold text-slate-200">{issue.message}</p>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide"
                  style={{ background: s.pill.bg, color: s.pill.color, border: `1px solid ${s.pill.border}` }}>
                  {issue.severity}
                </span>
              </div>

              {/* Remediation card */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl"
                style={{ background: 'rgba(10,15,30,.6)', border: '1px solid rgba(255,255,255,.05)' }}>
                <Wrench className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="section-eyebrow block mb-0.5 text-cyan-400">Remediation Recommendation</span>
                  <p className="text-[12px] leading-relaxed text-slate-300">{issue.recommendation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
