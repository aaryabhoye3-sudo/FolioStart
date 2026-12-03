import { SECTION_LABELS, type Portfolio, type SectionId } from '@/types';

export type CompletenessAction = SectionId | 'hero';

export interface CompletenessCheck {
  id: string;
  label: string;
  done: boolean;
  action: CompletenessAction;
}

export const completeness = (p: Portfolio) => {
  const checks: CompletenessCheck[] = [
    {
      id: 'name',
      label: 'Add your name',
      done: p.profile.name.trim().length > 0,
      action: 'hero',
    },
    {
      id: 'tagline',
      label: 'Write a one-line tagline',
      done: p.profile.tagline.trim().length > 0,
      action: 'hero',
    },
    {
      id: 'about',
      label: 'Introduce yourself in About',
      done: p.about.trim().length >= 40,
      action: 'about',
    },
    {
      id: 'skills',
      label: 'List 3 or more skills',
      done: p.skills.filter((s) => s.name.trim()).length >= 3,
      action: 'skills',
    },
    {
      id: 'project',
      label: 'Add your first project, even a school one counts!',
      done: p.projects.some((pr) => pr.title.trim()),
      action: 'projects',
    },
    {
      id: 'contact',
      label: 'Add a contact email or social link',
      done:
        p.contact.email.trim().length > 0 ||
        p.contact.links.some((l) => l.url.trim()),
      action: 'contact',
    },
  ];
  const doneCount = checks.filter((c) => c.done).length;
  return {
    checks,
    percent: Math.round((doneCount / checks.length) * 100),
    complete: doneCount === checks.length,
  };
};

/** Scrolls smoothly to a builder form section; respects reduced motion. */
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
};

export const sectionLabel = (id: SectionId) => SECTION_LABELS[id];
