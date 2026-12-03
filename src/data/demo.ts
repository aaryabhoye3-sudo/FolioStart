import type { Portfolio } from '@/types';

/** A realistic 17-year-old developer persona. Realistic copy, no placeholders. */
export const demoPortfolio = (): Portfolio => ({
  profile: {
    name: 'Maya Torres',
    tagline: 'Frontend developer building friendly web apps for students',
    photoUrl: '',
    photoAlt: 'Portrait of Maya Torres smiling',
    location: 'Austin, TX',
    openToWork: true,
    resumeUrl: 'https://example.com/maya-torres-resume.pdf',
  },
  about:
    "I'm a high school senior who taught myself to code two years ago, and I've been hooked ever since. I like building small tools that solve real problems for my classmates — a homework tracker, a club-event site, a game-scoreboard app. Right now I'm looking for a summer internship where I can learn from experienced engineers and ship something people actually use.",
  skills: [
    { id: 's1', name: 'HTML & CSS', level: 4 },
    { id: 's2', name: 'JavaScript', level: 3 },
    { id: 's3', name: 'React', level: 3 },
    { id: 's4', name: 'Figma', level: 2 },
    { id: 's5', name: 'Git', level: 3 },
  ],
  projects: [
    {
      id: 'p1',
      title: 'Homework Tracker',
      description:
        'A web app that 200+ students at my school use to track assignments and exam dates. I designed it in Figma, built it with React, and added offline support so it works on the school Wi-Fi.',
      tools: ['React', 'Tailwind', 'LocalStorage'],
      imageUrl: '',
      imageAlt: 'Screenshot of the Homework Tracker app on a laptop and phone',
      liveUrl: 'https://homework-tracker-demo.example.com',
      repoUrl: 'https://github.com/mayatorres/homework-tracker',
    },
    {
      id: 'p2',
      title: 'Robotics Club Site',
      description:
        'Built and maintain the website for our FTC robotics team. It shows our season results, sponsor logos, and a photo gallery from competitions. Managed a small content update workflow with two teammates.',
      tools: ['HTML', 'CSS', 'JavaScript'],
      imageUrl: '',
      imageAlt: 'Robotics club website homepage showing team photo',
      liveUrl: 'https://ftc-8410.example.com',
      repoUrl: 'https://github.com/mayatorres/ftc-website',
    },
  ],
  experience: [
    {
      id: 'e1',
      type: 'work',
      title: 'Volunteer Web Developer',
      org: 'Austin Animal Shelter',
      start: '2025',
      end: 'Present',
      details:
        'Rebuilt the adoption page so it loads in under 2 seconds and works well on phones. Adoption-page visits doubled in three months.',
    },
    {
      id: 'e2',
      type: 'education',
      title: 'High School Diploma (expected 2026)',
      org: 'Austin STEM Academy',
      start: '2022',
      end: '2026',
      details: 'CS club officer, honors math and physics track.',
    },
    {
      id: 'e3',
      type: 'certification',
      title: 'JavaScript Algorithms and Data Structures',
      org: 'freeCodeCamp',
      start: '2024',
      end: '',
      details: '',
    },
  ],
  contact: {
    email: 'maya.torres.dev@example.com',
    formspreeId: '',
    links: [
      { id: 'l1', label: 'GitHub', url: 'https://github.com/mayatorres' },
      { id: 'l2', label: 'LinkedIn', url: 'https://linkedin.com/in/mayatorres' },
    ],
  },
  settings: {
    template: 'minimal',
    theme: 'light',
    accentColor: '#0e7490',
    sectionOrder: ['about', 'skills', 'projects', 'experience', 'contact'],
    hiddenSections: [],
  },
});
