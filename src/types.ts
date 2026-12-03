export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface Skill {
  id: string;
  name: string;
  level?: SkillLevel;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tools: string[];
  imageUrl: string;
  imageAlt: string;
  liveUrl: string;
  repoUrl: string;
}

export type ExperienceType = 'work' | 'education' | 'certification';

export interface Experience {
  id: string;
  type: ExperienceType;
  title: string;
  org: string;
  start: string;
  end: string;
  details: string;
}

export interface ContactLink {
  id: string;
  label: string;
  url: string;
}

export type TemplateId = 'minimal' | 'creative' | 'professional';

export interface Settings {
  template: TemplateId;
  theme: 'light' | 'dark';
  accentColor: string;
  sectionOrder: SectionId[];
  hiddenSections: SectionId[];
}

export type SectionId =
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'contact';

export const SECTION_LABELS: Record<SectionId, string> = {
  about: 'About',
  skills: 'Skills',
  projects: 'Projects',
  experience: 'Experience & Education',
  contact: 'Contact',
};

export interface Portfolio {
  profile: {
    name: string;
    tagline: string;
    photoUrl: string;
    photoAlt: string;
    location: string;
    openToWork: boolean;
    resumeUrl: string;
  };
  about: string;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  contact: {
    email: string;
    formspreeId: string;
    links: ContactLink[];
  };
  settings: Settings;
}

export const ACCENT_COLORS = [
  { name: 'Ocean', value: '#0e7490' },
  { name: 'Emerald', value: '#047857' },
  { name: 'Amber', value: '#b45309' },
  { name: 'Rose', value: '#be123c' },
  { name: 'Slate', value: '#334155' },
] as const;

export const emptyPortfolio = (): Portfolio => ({
  profile: {
    name: '',
    tagline: '',
    photoUrl: '',
    photoAlt: '',
    location: '',
    openToWork: false,
    resumeUrl: '',
  },
  about: '',
  skills: [],
  projects: [],
  experience: [],
  contact: {
    email: '',
    formspreeId: '',
    links: [],
  },
  settings: {
    template: 'minimal',
    theme: 'light',
    accentColor: ACCENT_COLORS[0].value,
    sectionOrder: ['about', 'skills', 'projects', 'experience', 'contact'],
    hiddenSections: [],
  },
});

export const uid = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
