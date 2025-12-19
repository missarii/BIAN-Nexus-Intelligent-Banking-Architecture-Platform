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

