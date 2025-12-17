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

