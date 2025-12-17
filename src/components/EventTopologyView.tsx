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

