/**
 * Engineering Notes metadata — MDX content index
 * Architecture-first, minimal technical writing
 */

export const notes = [
  {
    id:          'jwt-architecture',
    slug:        'jwt-architecture',
    title:       'JWT Authentication Architecture for Microservices',
    description: 'How to design stateless, scalable auth systems using JWT with refresh token rotation and service-level validation.',
    date:        '2025-01-15',
    readingTime: '8 min',
    tags:        ['auth', 'jwt', 'microservices', 'security'],
    status:      'published',
    featured:    true,
  },
  {
    id:          'docker-production',
    slug:        'docker-production',
    title:       'Docker in Production: Patterns That Actually Work',
    description: 'Production-grade Docker configurations — multi-stage builds, health checks, Nginx reverse proxy, and CI/CD integration.',
    date:        '2025-02-10',
    readingTime: '10 min',
    tags:        ['docker', 'devops', 'production', 'nginx'],
    status:      'published',
    featured:    true,
  },
  {
    id:          'fastapi-gateway',
    slug:        'fastapi-gateway',
    title:       'Building an API Gateway with FastAPI',
    description: 'Centralized request validation, rate limiting, and middleware composition for internal microservice communication.',
    date:        '2025-03-05',
    readingTime: '12 min',
    tags:        ['fastapi', 'api-gateway', 'backend', 'python'],
    status:      'published',
    featured:    false,
  },
  {
    id:          'n8n-workflow-automation',
    slug:        'n8n-workflow-automation',
    title:       'Workflow Automation with n8n for Engineering Teams',
    description: 'Practical patterns for automating operational workflows — triggers, transformations, and error-safe pipeline design.',
    date:        '2025-04-01',
    readingTime: '7 min',
    tags:        ['n8n', 'automation', 'devops', 'workflow'],
    status:      'draft',
    featured:    false,
  },
  {
    id:          'postgresql-backend-patterns',
    slug:        'postgresql-backend-patterns',
    title:       'PostgreSQL Patterns for Backend Engineers',
    description: 'Schema design, query optimization, connection pooling, and session management patterns for production Django and FastAPI apps.',
    date:        '2025-04-20',
    readingTime: '9 min',
    tags:        ['postgresql', 'database', 'django', 'backend'],
    status:      'draft',
    featured:    false,
  },
]
