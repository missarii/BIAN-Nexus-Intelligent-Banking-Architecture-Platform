import React from 'react';
import {
  Database,
  Layers,
  GitFork,
  Radio,
  PieChart,
  ShieldAlert,
  Sparkles,
  Download,
  ArrowLeftRight,
  Cpu,
  Activity
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openAiAdvisor: () => void;
  stats: {
    apisCount: number;
    bianDomainsCount: number;
    mappedCount: number;
    issuesCount: number;
    kafkaTopicsCount: number;
  };
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  openAiAdvisor,
  stats
}) => {
  const navItems = [
    { id: 'bian-repo',      label: 'BIAN Repository',    icon: Database,       color: 'text-cyan-400' },
    { id: 'api-mapper',     label: 'API Mapper',         icon: Layers,         color: 'text-indigo-400' },
    { id: 'arch-graph',     label: 'Arch Graph',         icon: GitFork,        color: 'text-violet-400' },
    { id: 'event-topology', label: 'Kafka Events',       icon: Radio,          color: 'text-amber-400'  },
    { id: 'gap-analyzer',   label: 'Gap Analysis',       icon: PieChart,       color: 'text-emerald-400'},
    { id: 'iso20022',       label: 'ISO 20022',          icon: ArrowLeftRight, color: 'text-teal-400'   },
    { id: 'validator',      label: 'Validator',          icon: ShieldAlert,    color: 'text-rose-400', badge: stats.issuesCount },
    { id: 'generator',      label: 'Exporter',           icon: Download,       color: 'text-sky-400'    },
  ];

  return (
    <header className="sticky top-0 z-50" style={{ background: 'rgba(2,8,23,.85)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
      {/* ─── Top row ─────────────────────────────────────────────── */}
      <div className="max-w-screen-2xl mx-auto px-5 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="h-9 w-9 rounded-xl flex items-center justify-center pulse-ring"
            style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)', boxShadow: '0 0 24px rgba(6,182,212,.35)' }}
          >
            <Cpu className="h-5 w-5 text-white" strokeWidth={2.2} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className="font-extrabold text-[17px] tracking-tight glow-cyan"
                style={{ background: 'linear-gradient(90deg,#67e8f9,#818cf8,#c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                BIAN Nexus
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide border"
                style={{ background: 'rgba(6,182,212,.1)', borderColor: 'rgba(6,182,212,.25)', color: '#67e8f9' }}>
                v14.0 · Dec 2025
              </span>
            </div>
            <p className="hidden md:block text-[10px] font-medium" style={{ color: '#475569' }}>
              Intelligent Banking Architecture &amp; API Modernization Platform
            </p>
          </div>
        </div>

        {/* Metric pills */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-semibold">
          {[
            { label: 'APIs',    value: stats.apisCount,        color: '#67e8f9' },
            { label: 'Domains', value: stats.bianDomainsCount, color: '#86efac' },
            { label: 'Mapped',  value: stats.mappedCount,      color: '#a5b4fc' },
            { label: 'Topics',  value: stats.kafkaTopicsCount, color: '#fde68a' },
          ].map(m => (
            <div key={m.label} className="metric-badge">
              <Activity className="h-3 w-3" style={{ color: m.color }} />
              <span style={{ color: '#64748b' }}>{m.label}</span>
              <span className="font-bold tabular-nums" style={{ color: m.color }}>{m.value}</span>
            </div>
          ))}
          {stats.issuesCount > 0 && (
            <div className="metric-badge" style={{ borderColor: 'rgba(239,68,68,.3)', background: 'rgba(239,68,68,.08)' }}>
              <ShieldAlert className="h-3 w-3 text-rose-400" />
              <span className="text-rose-300">Issues</span>
              <span className="font-bold text-rose-400 tabular-nums">{stats.issuesCount}</span>
            </div>
          )}
        </div>

        {/* AI Advisor CTA */}
        <button
          onClick={openAiAdvisor}
          className="btn-primary shrink-0"
          style={{ fontSize: '12px', padding: '8px 16px' }}
        >
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span className="hidden sm:inline">AI Advisor</span>
          <span className="sm:hidden">AI</span>
        </button>
      </div>

      {/* ─── Nav tabs ────────────────────────────────────────────── */}
      <div
        className="max-w-screen-2xl mx-auto px-5 flex items-center gap-1 overflow-x-auto py-1.5"
        style={{ borderTop: '1px solid rgba(255,255,255,.04)' }}
      >
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                isActive ? 'nav-tab-active' : 'nav-tab-inactive'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${isActive ? item.color : 'text-slate-500'}`} />
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className="ml-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold"
                  style={{ background: 'rgba(239,68,68,.25)', color: '#fca5a5', border: '1px solid rgba(239,68,68,.4)' }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};
