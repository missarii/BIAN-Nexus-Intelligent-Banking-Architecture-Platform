import React from 'react';
import { EventTopic } from '../types/bian';
import { Radio, ShieldAlert, Lock, ArrowRight, Users, Layers } from 'lucide-react';

interface EventTopologyViewProps {
  topics: EventTopic[];
}

const SCHEMA_COLORS: Record<string, { bg: string; color: string; border: string }> = {
  Avro:        { bg: 'rgba(6,182,212,.12)',  color: '#67e8f9', border: 'rgba(6,182,212,.25)'  },
  'JSON Schema':{ bg: 'rgba(99,102,241,.12)', color: '#a5b4fc', border: 'rgba(99,102,241,.25)' },
  Protobuf:    { bg: 'rgba(245,158,11,.12)',  color: '#fcd34d', border: 'rgba(245,158,11,.25)' },
};

export const EventTopologyView: React.FC<EventTopologyViewProps> = ({ topics }) => {
  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <div className="card-gradient-border p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(245,158,11,.15),transparent 70%)', filter: 'blur(16px)' }} />
        <div className="flex items-center justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(245,158,11,.15)' }}>
                <Radio className="h-4 w-4 text-amber-400" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-100">Apache Kafka Event Bus Topology</h2>
            </div>
            <p className="text-[12px]" style={{ color: '#64748b' }}>
              AsyncAPI topic dependencies correlated with BIAN Service Domain domain event notifications.
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl text-[11px] font-bold"
            style={{ background: 'rgba(245,158,11,.12)', border: '1px solid rgba(245,158,11,.25)', color: '#fcd34d' }}>
            {topics.length} Active Topics
          </span>
        </div>
      </div>

      {/* ─── Topic cards ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {topics.map(topic => {
          const sc = SCHEMA_COLORS[topic.schemaType] ?? SCHEMA_COLORS.Avro;
          return (
            <div key={topic.id}
              className="glass-panel p-5 rounded-2xl space-y-4 transition-all duration-200 hover:border-amber-500/30 group"
              style={{ '--hover-glow': 'rgba(245,158,11,.08)' } as any}>

              {/* Card header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                    style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                    {topic.schemaType}
                  </span>
                  <p className="font-mono font-bold text-[12px] text-slate-100 mt-1.5 break-all">{topic.topicName}</p>
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded-lg"
                  style={{ background: 'rgba(30,41,59,.8)', color: '#64748b', border: '1px solid rgba(255,255,255,.06)' }}>
                  {topic.partitions}P
                </span>
              </div>

              <p className="text-[11px] leading-relaxed" style={{ color: '#64748b' }}>{topic.description}</p>

              {/* Producer → consumers flow */}
              <div className="p-3 rounded-xl space-y-2.5" style={{ background: 'rgba(10,15,30,.6)', border: '1px solid rgba(255,255,255,.05)' }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Layers className="h-3 w-3 text-cyan-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#475569' }}>Producer</span>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-cyan-300">{topic.producerService}</span>
                </div>
                <div className="flex items-center justify-center">
                  <ArrowRight className="h-3.5 w-3.5" style={{ color: '#334155' }} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Users className="h-3 w-3 text-indigo-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#475569' }}>Consumers</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.consumerServices.map(c => (
                      <span key={c} className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold"
                        style={{ background: 'rgba(99,102,241,.12)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,.2)' }}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Security footer */}
              <div className="flex items-center justify-between pt-1" style={{ borderTop: '1px solid rgba(255,255,255,.05)' }}>
                {topic.encrypted ? (
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: '#34d399' }}>
                    <Lock className="h-3.5 w-3.5" /> TLS Encrypted
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: '#f87171' }}>
                    <ShieldAlert className="h-3.5 w-3.5" /> Plain — No Encryption
                  </div>
                )}
                {topic.containsPII && (
                  <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase"
                    style={{ background: 'rgba(239,68,68,.15)', color: '#fca5a5', border: '1px solid rgba(239,68,68,.3)' }}>
                    PII Payload
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
