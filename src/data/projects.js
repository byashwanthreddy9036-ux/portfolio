/**
 * Projects data — current + future-ready placeholder architecture
 */

export const projects = [
  {
    id:          'task-library-cli',
    title:       'Multi-User Task & Library Management CLI',
    status:      'completed',
    visibility:  'public',
    type:        'CLI Tool',
    stack:       ['Node.js', 'Express.js', 'JWT', 'RBAC'],
    description: `Authentication-based CLI system with role-based access control,
enabling secure multi-user operations across task and library management workflows.
Implements session handling and data isolation for concurrent users.`,
    highlights: [
      'Role-based access control (RBAC) for multi-user environments',
      'JWT session handling with data isolation per user context',
      'Scalable concurrent user logic for reliable operation',
      'Modular command architecture for extensibility',
    ],
    github:  'https://github.com/byashwanthreddy9036-ux',
    live:    null,
    featured: true,
    year:    2024,
    tags:    ['auth', 'cli', 'backend', 'rbac'],
  },
  {
    id:          'cli-task-manager',
    title:       'CLI Task Manager',
    status:      'completed',
    visibility:  'public',
    type:        'CLI Tool',
    stack:       ['Node.js', 'Express.js'],
    description: `High-performance command-line task manager with full CRUD functionality
and modular command parsing. Optimized data handling logic reduces execution latency by ~25%.`,
    highlights: [
      'Full CRUD with modular command parsing architecture',
      '~25% reduction in execution latency through optimized data handling',
      'Clean separation of command routing and data persistence',
    ],
    github:  'https://github.com/byashwanthreddy9036-ux',
    live:    null,
    featured: false,
    year:    2024,
    tags:    ['cli', 'node.js', 'performance'],
  },
]

export const comingSoon = [
  {
    id:          'ops-dashboard',
    title:       'Operations Dashboard',
    type:        'Full Stack',
    stack:       ['React', 'Django REST Framework', 'Docker'],
    teaser:      'Production workflow management system with real-time service orchestration.',
    status:      'in-progress',
    eta:         'Q3 2025',
  },
  {
    id:          'api-gateway',
    title:       'Auth & API Gateway Service',
    type:        'Backend Infrastructure',
    stack:       ['FastAPI', 'JWT', 'PostgreSQL', 'Docker'],
    teaser:      'Centralized authentication gateway with rate limiting and middleware architecture.',
    status:      'in-progress',
    eta:         'Q3 2025',
  },
  {
    id:          'infra-monitor',
    title:       'Infrastructure Monitoring Platform',
    type:        'DevOps Tool',
    stack:       ['Python', 'LibreNMS', 'SNMP', 'PostgreSQL'],
    teaser:      'Network health monitoring with automated alerting and real-time analysis.',
    status:      'planned',
    eta:         'Q4 2025',
  },
]
