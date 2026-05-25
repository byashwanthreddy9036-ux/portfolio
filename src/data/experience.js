/**
 * Experience data — engineered narratives from resume
 * Transformed into impact-driven, systems-focused storytelling
 */

export const experiences = [
  {
    id:          'sparklex',
    company:     'Sparklex Technologies',
    role:        'Full Stack Engineer Intern',
    type:        'Full Stack',
    period:      'Jul 2025 – Present',
    location:    'Remote',
    current:     true,
    stack:       ['React', 'Django REST Framework', 'Node.js', 'Express.js', 'OAuth', 'JWT', 'n8n', 'Docker', 'CI/CD'],
    headline:    'Built an operations dashboard and microservice backend that automated client workflows at scale.',
    narrative: `Architected a full-stack operations dashboard connecting React frontends to Django REST Framework APIs,
enabling real-time management of client workflows and service requests across the platform.`,
    achievements: [
      {
        metric: '~50%',
        label:  'reduction in manual ops effort',
        description: 'Automated internal support workflows using n8n, replacing repetitive manual processes with reliable, auditable pipelines.',
      },
      {
        metric: 'Zero-downtime',
        label:  'CI/CD pipeline',
        description: 'Configured Docker-based containerized deployments with integrated CI/CD, enabling faster and more reliable releases.',
      },
      {
        metric: 'Centralized',
        label:  'auth & logging system',
        description: 'Implemented OAuth/JWT authentication with centralized structured logging, dramatically reducing cross-service debugging time.',
      },
    ],
    systems: [
      'React + DRF operations dashboard for workflow management',
      'Microservice backend modules in Node.js + Express for third-party integrations',
      'OAuth/JWT auth layer with centralized logging across services',
      'n8n workflow automation for internal operational tasks',
      'Dockerized services with CI/CD pipeline configuration',
    ],
    accent: '#00e86a',
  },
  {
    id:          'codit',
    company:     'Codit Solutions',
    role:        'Backend Engineer Intern',
    type:        'Backend',
    period:      'Aug 2024 – Jan 2025',
    location:    'Hyderabad, India',
    current:     false,
    stack:       ['FastAPI', 'JWT', 'PostgreSQL', 'Docker', 'Nginx', 'LibreNMS', 'SNMP'],
    headline:    'Engineered a centralized auth gateway and a network infrastructure monitoring platform.',
    narrative: `Designed and built a JWT-based API gateway using FastAPI that served as the unified authentication
and rate-limiting layer for internal microservices — improving platform stability and enforcing consistent security policies.`,
    achievements: [
      {
        metric: 'Centralized',
        label:  'API gateway + auth service',
        description: 'Single auth layer with JWT authentication, rate limiting, and reusable middleware across all internal microservices.',
      },
      {
        metric: 'Real-time',
        label:  'infrastructure monitoring',
        description: 'Integrated LibreNMS APIs with SNMP protocols for automated alerting and live network health analysis.',
      },
      {
        metric: 'Production',
        label:  'Docker + Nginx deployment',
        description: 'Containerized all services and configured Nginx reverse proxy for secure, production-ready deployment.',
      },
    ],
    systems: [
      'FastAPI authentication and API gateway with JWT',
      'Rate limiting, request validation, and reusable middleware layer',
      'Network monitoring platform with LibreNMS + SNMP integration',
      'PostgreSQL for user/session management',
      'Docker + Nginx reverse proxy for production deployment',
    ],
    accent: '#3b82f6',
  },
  {
    id:          'synchroni',
    company:     'Synchroni Global IT Solutions',
    role:        'Backend Developer Intern',
    type:        'Backend',
    period:      'Mar 2024 – Jun 2024',
    location:    'Hyderabad, India',
    current:     false,
    stack:       ['Django', 'Django REST Framework', 'OAuth', 'JWT', 'SSO', 'MinIO', 'Docker', 'PostgreSQL'],
    headline:    'Designed a modular LMS backend with enterprise authentication and optimized RESTful APIs.',
    narrative: `Built the backend for a multi-user LMS platform supporting CMS, HRM, and internal services.
The system prioritized authentication security, API performance, and scalable multi-tenant operations.`,
    achievements: [
      {
        metric: '~40%',
        label:  'reduction in unauthorized access',
        description: 'Implemented OAuth, JWT, and SSO authentication across the platform, significantly improving access security.',
      },
      {
        metric: '~30%',
        label:  'improvement in API response time',
        description: 'Optimized RESTful APIs for CMS, HRM, and internal platforms through query tuning and efficient serialization.',
      },
      {
        metric: '~60%',
        label:  'reduction in environment setup time',
        description: 'Containerized services with Docker and integrated MinIO object storage, standardizing deployments.',
      },
    ],
    systems: [
      'Modular LMS backend with Django and DRF',
      'OAuth + JWT + SSO multi-factor authentication system',
      'RESTful API suite for CMS, HRM, and internal platforms',
      'MinIO object storage integration and mass mailing system',
      'Dockerized deployment with standardized environment configuration',
    ],
    accent: '#a855f7',
  },
]

export const education = [
  {
    id:          'smec',
    institution: "St. Martin's Engineering College",
    degree:      'Bachelor of Technology (B.Tech)',
    field:       'Computer Science',
    period:      '2024 – 2026 (Expected)',
    location:    'Telangana, India',
    cgpa:        '7.98',
    current:     true,
  },
  {
    id:          'codein',
    institution: 'Code.in (Formerly The Hacking School)',
    degree:      'Full Stack Development Bootcamp',
    field:       'MERN Stack',
    period:      'Jan 2026 – May 2026',
    location:    'Online',
    current:     false,
  },
]
