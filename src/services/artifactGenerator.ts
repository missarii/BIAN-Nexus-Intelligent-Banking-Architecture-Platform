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

