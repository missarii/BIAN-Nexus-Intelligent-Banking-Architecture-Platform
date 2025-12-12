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
