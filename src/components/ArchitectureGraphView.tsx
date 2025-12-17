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

    // 3. Database & Kafka Event Nodes (Right Column)
    topics.forEach((topic, index) => {
      nodes.push({
        id: `node-kafka-${topic.id}`,
        type: 'default',
        position: { x: 740, y: index * 150 + 60 },
        data: {
          label: (
            <div className="p-3 bg-slate-900 border border-amber-500/40 rounded-xl text-left w-56 shadow-lg shadow-amber-500/10">
              <div className="flex items-center justify-between text-[10px] font-mono text-amber-400">
                <span>KAFKA TOPIC</span>
                <span>{topic.partitions} P</span>
              </div>
              <div className="font-bold text-xs text-amber-200 mt-1 truncate">{topic.topicName}</div>
              <div className="text-[10px] text-slate-400 mt-1">Schema: {topic.schemaType}</div>
            </div>
          )
        }
      });
    });

    // Connect APIs to BIAN Domains based on mappings
    mappings.forEach(m => {
      edges.push({
        id: `edge-api-bian-${m.apiId}`,
        source: `node-api-${m.apiId}`,
        target: `node-bian-${m.targetBianDomainId}`,
        animated: true,
        label: `${m.confidenceScore}%`,
        style: { stroke: m.confidenceScore >= 80 ? '#06b6d4' : '#f59e0b', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#06b6d4' }
      });
    });

    // Connect BIAN Domains to Kafka Topics
    topics.forEach(t => {
      edges.push({
        id: `edge-bian-kafka-${t.id}`,
        source: `node-bian-${t.bianDomainId}`,
        target: `node-kafka-${t.id}`,
        animated: true,
        style: { stroke: '#f59e0b', strokeDasharray: '5,5', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#f59e0b' }
      });
    });

    return { initialNodes: nodes, initialEdges: edges };
  }, [apis, mappings, topics, domains]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
      {/* Top Controls Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20 bg-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <GitFork className="h-6 w-6 text-cyan-400" />
          <div>
            <h2 className="text-base font-bold text-slate-100">Multi-Dimensional Architecture Graph</h2>
            <p className="text-xs text-slate-400">Interactive relationship mesh: Internal APIs ➔ BIAN Service Domains ➔ Kafka Topics</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
            <span className="text-slate-300">API Layer</span>
          </div>
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
            <span className="text-slate-300">BIAN 14.0 Domain</span>
          </div>
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="text-slate-300">Kafka Bus</span>
          </div>
        </div>
      </div>

      {/* Graph Workspace Container */}
      <div className="h-[640px] w-full rounded-2xl border border-slate-800 bg-slate-950 relative overflow-hidden shadow-2xl">
        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          fitView
          colorMode="dark"
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#334155" />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};
