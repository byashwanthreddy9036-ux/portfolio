/**
 * Skills & stack data — categorized for infrastructure-style display
 */

export const skillCategories = [
  {
    id:    'languages',
    label: 'Languages',
    icon:  'code',
    color: '#f59e0b',
    skills: [
      { name: 'Python',     level: 'primary',   years: 2 },
      { name: 'JavaScript', level: 'primary',   years: 2 },
      { name: 'SQL',        level: 'primary',   years: 2 },
      { name: 'C',          level: 'secondary', years: 1 },
    ],
  },
  {
    id:    'backend',
    label: 'Backend',
    icon:  'server',
    color: '#00e86a',
    skills: [
      { name: 'Django',                 level: 'primary',   years: 2 },
      { name: 'Django REST Framework',  level: 'primary',   years: 2 },
      { name: 'FastAPI',                level: 'primary',   years: 1 },
      { name: 'Node.js',                level: 'primary',   years: 2 },
      { name: 'Express.js',             level: 'primary',   years: 2 },
    ],
  },
  {
    id:    'frontend',
    label: 'Frontend',
    icon:  'layout',
    color: '#3b82f6',
    skills: [
      { name: 'React',     level: 'primary',   years: 1 },
      { name: 'HTML/CSS',  level: 'primary',   years: 2 },
      { name: 'Bootstrap', level: 'secondary', years: 1 },
    ],
  },
  {
    id:    'databases',
    label: 'Databases & Storage',
    icon:  'database',
    color: '#a855f7',
    skills: [
      { name: 'PostgreSQL', level: 'primary',   years: 2 },
      { name: 'MySQL',      level: 'primary',   years: 1 },
      { name: 'MongoDB',    level: 'secondary', years: 1 },
      { name: 'MinIO',      level: 'secondary', years: 1 },
    ],
  },
  {
    id:    'devops',
    label: 'DevOps & Infrastructure',
    icon:  'container',
    color: '#f97316',
    skills: [
      { name: 'Docker',  level: 'primary',   years: 2 },
      { name: 'Nginx',   level: 'primary',   years: 1 },
      { name: 'CI/CD',   level: 'primary',   years: 1 },
      { name: 'Git',     level: 'primary',   years: 2 },
      { name: 'AWS',     level: 'secondary', years: 1, note: 'Basic' },
      { name: 'Apache',  level: 'secondary', years: 1, note: 'Basic' },
    ],
  },
  {
    id:    'architecture',
    label: 'Architecture & Concepts',
    icon:  'layers',
    color: '#06b6d4',
    skills: [
      { name: 'REST APIs',        level: 'primary' },
      { name: 'Microservices',    level: 'primary' },
      { name: 'OAuth/JWT/SSO',    level: 'primary' },
      { name: 'API Gateways',     level: 'primary' },
      { name: 'Logging & Monitoring', level: 'primary' },
      { name: 'Rate Limiting',    level: 'secondary' },
    ],
  },
  {
    id:    'automation',
    label: 'Automation & Monitoring',
    icon:  'workflow',
    color: '#ec4899',
    skills: [
      { name: 'n8n',       level: 'primary',   years: 1 },
      { name: 'LibreNMS',  level: 'primary',   years: 1 },
      { name: 'SNMP',      level: 'secondary', years: 1 },
      { name: 'Tableau',   level: 'secondary', years: 1 },
    ],
  },
]

export const coreStrengths = [
  {
    label:       'Authentication Systems',
    description: 'OAuth, JWT, SSO — built and deployed across multiple production services.',
    icon:        'shield',
  },
  {
    label:       'Microservice Architecture',
    description: 'Designed modular, independently deployable service boundaries with defined API contracts.',
    icon:        'layers',
  },
  {
    label:       'Containerized Deployments',
    description: 'Docker-first approach with Nginx reverse proxy for reliable, environment-consistent releases.',
    icon:        'box',
  },
  {
    label:       'API Design & Optimization',
    description: 'RESTful API engineering with rate limiting, validation, and performance optimization.',
    icon:        'zap',
  },
  {
    label:       'Workflow Automation',
    description: 'n8n-based pipeline automation reducing manual effort by 50% across operational workflows.',
    icon:        'git-branch',
  },
  {
    label:       'Infrastructure Monitoring',
    description: 'SNMP + LibreNMS network health monitoring with automated alerting systems.',
    icon:        'activity',
  },
]
