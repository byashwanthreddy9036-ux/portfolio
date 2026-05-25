/**
 * Core profile data — derived from resume + engineering identity
 * Single source of truth for all portfolio content
 */

export const profile = {
  name:         'Yashwanth Reddy Boreddy',
  nameShort:    'Yashwanth',
  initials:     'YRB',
  title:        'Backend-Focused Full Stack Engineer',
  titleShort:   'Backend Engineer',
  tagline:      'Building scalable backend systems and production-grade infrastructure.',
  bio: `Backend-focused engineer with hands-on experience designing scalable APIs,
authentication architectures, and containerized microservices.
I write systems that are clean, reliable, and built to last.`,
  location:     'Hyderabad, India',
  email:        'byashwanthreddy9036@gmail.com',
  phone:        '+91 9100865491',
  github:       'byashwanthreddy9036-ux',
  githubUrl:    'https://github.com/byashwanthreddy9036-ux',
  linkedin:     'yashwanth-reddy-boreddy',
  linkedinUrl:  'https://linkedin.com/in/yashwanth-reddy-boreddy',
  availability: true,
  availabilityText: 'Open to opportunities',
  status:       'Building production systems',
}

export const seo = {
  title:       'Yashwanth Reddy Boreddy — Backend Engineer',
  description: 'Backend-focused full stack engineer building scalable APIs, microservices, and production-grade infrastructure. Based in Hyderabad, India.',
  keywords:    ['backend engineer', 'full stack', 'Python', 'Django', 'FastAPI', 'Node.js', 'Docker', 'microservices', 'REST API'],
  ogImage:     '/og-image.png',
  siteUrl:     'https://yashwanth.dev',
}

export const navLinks = [
  { label: 'Home',              path: '/',                  shortcut: 'G H' },
  { label: 'About',             path: '/about',             shortcut: 'G A' },
  { label: 'Experience',        path: '/experience',        shortcut: 'G E' },
  { label: 'Projects',          path: '/projects',          shortcut: 'G P' },
  { label: 'Engineering Notes', path: '/engineering-notes', shortcut: 'G N' },
  { label: 'Contact',           path: '/contact',           shortcut: 'G C' },
]
