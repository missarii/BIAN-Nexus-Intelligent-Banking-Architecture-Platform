import { APIEndpoint, ApiMappingResult, EventTopic, BIANServiceDomain } from '../types/bian';

export function generateOpenApiSpec(apis: APIEndpoint[]): string {
  const spec = {
    openapi: '3.0.3',
    info: {
      title: 'BIAN Nexus Banking Architecture Target APIs',
      version: '1.4.0',
      description: 'Rationalized enterprise APIs mapped against BIAN Service Domains 14.0'
    },
    paths: {} as Record<string, any>
  };

  apis.forEach(api => {
    if (!spec.paths[api.path]) spec.paths[api.path] = {};
    spec.paths[api.path][api.method.toLowerCase()] = {
      summary: api.summary,
      description: api.description,
      tags: api.tags,
      operationId: api.id,
      responses: {
        '200': { description: 'Successful BIAN operation execution' },
        '400': { description: 'Invalid domain payload parameters' },
        '500': { description: 'Internal banking domain error' }
      }
    };
  });

  return JSON.stringify(spec, null, 2);
}

export function generateMermaidDiagram(mappings: ApiMappingResult[], topics: EventTopic[]): string {
  let mermaid = `graph TD\n`;
  mermaid += `  %% BIAN Nexus Architecture Topology\n`;
  mermaid += `  subgraph API_Gateway["API Gateway Layer"]\n`;
  mappings.forEach(m => {
    mermaid += `    API_${m.apiId.replace(/-/g, '_')}["${m.apiMethod} ${m.apiPath}"]\n`;
  });
  mermaid += `  end\n\n`;

  mermaid += `  subgraph BIAN_Service_Domains["BIAN 14.0 Service Domains"]\n`;
  const domainNames = Array.from(new Set(mappings.map(m => m.targetBianDomainName)));
  domainNames.forEach(d => {
    const id = d.replace(/ /g, '_');
    mermaid += `    SD_${id}["BIAN: ${d}"]\n`;
  });
  mermaid += `  end\n\n`;

  mermaid += `  subgraph Kafka_Event_Bus["Apache Kafka Event Bus"]\n`;
  topics.forEach(t => {
    mermaid += `    TOPIC_${t.id.replace(/-/g, '_')}["Topic: ${t.topicName}"]\n`;
  });
  mermaid += `  end\n\n`;

  mappings.forEach(m => {
    const dId = m.targetBianDomainName.replace(/ /g, '_');
    mermaid += `  API_${m.apiId.replace(/-/g, '_')} -->|"${m.targetOperationName} (${m.confidenceScore}%)"| SD_${dId}\n`;
  });

  topics.forEach(t => {
    mermaid += `  SD_Payment_Order -.->|Publish Event| TOPIC_${t.id.replace(/-/g, '_')}\n`;
  });

  return mermaid;
}

export function generateSpringBootCode(domain: BIANServiceDomain): string {
  const className = domain.name.replace(/ /g, '');
  return `package com.bian.nexus.domain.${className.toLowerCase()}.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * Modernized Target Microservice for BIAN Service Domain: ${domain.name}
 * Capability: ${domain.businessCapability}
 * Control Record: ${domain.controlRecord}
 */
@RestController
@RequestMapping("/api/v1/${domain.name.toLowerCase().replace(/ /g, '-')}")
@RequiredArgsConstructor
@Slf4j
public class ${className}Controller {

${domain.operations.map(op => {
  const methodName = op.name.replace(/ /g, '');
  const httpMethod = op.actionType === 'Retrieve' ? '@GetMapping' : '@PostMapping';
  return `  /**
   * BIAN Operation: ${op.name} (${op.actionType})
   * Description: ${op.description}
   */
  ${httpMethod}("${op.actionType === 'Retrieve' ? '/{id}' : ''}")
  public ResponseEntity<?> ${methodName.charAt(0).toLowerCase() + methodName.slice(1)}(
      @RequestBody(required = false) Object payload) {
      log.info("Executing BIAN operation ${op.name}");
      // TODO: Implement domain logic with ${domain.controlRecord}
      return ResponseEntity.ok().build();
  }`;
}).join('\n\n')}
}
`;
}
