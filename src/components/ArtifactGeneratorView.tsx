import React, { useState } from 'react';
import { APIEndpoint, ApiMappingResult, EventTopic, BIANServiceDomain } from '../types/bian';
import {
  generateOpenApiSpec,
  generateMermaidDiagram,
  generateSpringBootCode
} from '../services/artifactGenerator';
import { Download, FileCode, Copy, Check, Terminal, FileText, Cpu } from 'lucide-react';

interface ArtifactGeneratorViewProps {
  apis: APIEndpoint[];
  mappings: ApiMappingResult[];
  topics: EventTopic[];
  domains: BIANServiceDomain[];
}

const TABS = [
  { id: 'OPENAPI',     label: 'OpenAPI 3.0 JSON',        icon: FileText,  color: '#67e8f9' },
  { id: 'MERMAID',     label: 'Mermaid Architecture',    icon: FileCode,  color: '#a5b4fc' },
  { id: 'SPRING_BOOT', label: 'Spring Boot 4 / Java 25', icon: Terminal,  color: '#6ee7b7' },
];

export const ArtifactGeneratorView: React.FC<ArtifactGeneratorViewProps> = ({
  apis, mappings, topics, domains
}) => {
  const [activeFormat, setActiveFormat] = useState<'OPENAPI' | 'MERMAID' | 'SPRING_BOOT'>('OPENAPI');
  const [copied, setCopied] = useState(false);

  let outputContent = '';
  if (activeFormat === 'OPENAPI')     outputContent = generateOpenApiSpec(apis);
  if (activeFormat === 'MERMAID')     outputContent = generateMermaidDiagram(mappings, topics);
  if (activeFormat === 'SPRING_BOOT') outputContent = generateSpringBootCode(domains[0]);

  const handleCopy = () => {
    navigator.clipboard.writeText(outputContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-5 py-7 space-y-6 animate-fadeIn">

