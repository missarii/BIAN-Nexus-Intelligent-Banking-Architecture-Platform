import React, { useState, useMemo } from 'react';
import { 
  ReactFlow, 
  Controls, 
  Background, 
  Node, 
  Edge,
  MarkerType,
  BackgroundVariant
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { APIEndpoint, ApiMappingResult, EventTopic, BIANServiceDomain } from '../types/bian';
import { GitFork, Layers, Database, Radio, Filter, RefreshCw } from 'lucide-react';

interface ArchitectureGraphViewProps {
  apis: APIEndpoint[];
  mappings: ApiMappingResult[];
  topics: EventTopic[];
  domains: BIANServiceDomain[];
}

export const ArchitectureGraphView: React.FC<ArchitectureGraphViewProps> = ({
  apis,
  mappings,
  topics,
  domains
}) => {
  const [filterLayer, setFilterLayer] = useState<string>('ALL');
  const [selectedNodeDetails, setSelectedNodeDetails] = useState<any | null>(null);

  // Construct React Flow Nodes and Edges dynamically
  const { initialNodes, initialEdges } = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    let yOffset = 50;

    // 1. API Nodes (Left Column)
    apis.forEach((api, index) => {
      const mapping = mappings.find(m => m.apiId === api.id);
      nodes.push({
        id: `node-api-${api.id}`,
        type: 'default',
        position: { x: 50, y: index * 130 + 50 },
        data: { 
          label: (
            <div className="p-3 bg-slate-900 border border-indigo-500/40 rounded-xl text-left w-52 shadow-lg shadow-indigo-500/10">
              <div className="flex items-center justify-between text-[10px] font-mono text-indigo-400">
                <span>API</span>
                <span>{api.method}</span>
              </div>
              <div className="font-bold text-xs text-slate-100 truncate mt-1">{api.path}</div>
              <div className="text-[10px] text-slate-400 mt-1">{api.serviceName}</div>
            </div>
          )
        }
      });
    });

    // 2. BIAN Service Domain Nodes (Middle Column)
    domains.forEach((dom, index) => {
      nodes.push({
        id: `node-bian-${dom.id}`,
        type: 'default',
        position: { x: 380, y: index * 140 + 40 },
        data: {
          label: (
            <div className="p-3 bg-slate-900 border border-cyan-500/50 rounded-xl text-left w-56 shadow-lg shadow-cyan-500/20">
              <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400">
                <span>BIAN DOMAIN</span>
                <span>{dom.code}</span>
              </div>
              <div className="font-extrabold text-xs text-cyan-200 mt-1">{dom.name}</div>
              <div className="text-[10px] text-slate-400 mt-1">{dom.functionalPattern} Pattern</div>
            </div>
          )
        }
      });
    });

