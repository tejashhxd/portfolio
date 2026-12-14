import type { Profile } from '../types/portfolio';

export const profile: Profile = {
  name: 'Tejash Kumar',
  handle: 'tejashhxd',
  role: 'Software Engineer · Full-Stack & ML Systems',
  headline: 'Engineering intelligent systems from model to interface.',
  subheadline:
    'I build full-stack web applications with the MERN stack, design high-throughput Python & Flask REST APIs, and ship production Machine Learning pipelines.',
  availability: 'Open to Software Engineering & Full-Stack / ML roles',
  location: 'India',
  email: 'tejashkumar1316@gmail.com', 
  githubUrl: 'https://github.com/tejashhxd',
  linkedinUrl: 'https://www.linkedin.com/in/tejash-kumar-108185334/',
  resumeUrl: '../public/resume/Tejash_Kumar_Resume.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/tejashhxd',
      handle: '@tejashhxd',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tejash-kumar-108185334/',
      handle: 'Tejash Kumar',
    },
  ],
  telemetryStats: [
    { label: 'Core Stack', value: 'MERN · Python · Flask' },
    { label: 'ML & Stats', value: 'scikit-learn · SciPy' },
    { label: 'Data Layer', value: 'PostgreSQL · MongoDB' },
    { label: 'Workflow', value: 'Git · GitHub · CI/CD' },
  ],
};
