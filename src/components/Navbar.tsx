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

