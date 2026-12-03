import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from 'react';
import { emptyPortfolio, uid, type Portfolio } from '@/types';

const STORAGE_KEY = 'foliofirst-portfolio-v1';

/* Reducer actions keep every mutation in one predictable place */
type Action =
  | { type: 'LOAD'; portfolio: Portfolio }
  | { type: 'UPDATE_PROFILE'; patch: Partial<Portfolio['profile']> }
  | { type: 'UPDATE_ABOUT'; value: string }
  | { type: 'UPDATE_CONTACT'; patch: Partial<Portfolio['contact']> }
  | { type: 'UPDATE_SETTINGS'; patch: Partial<Portfolio['settings']> }
  | { type: 'ADD_SKILL' }
  | { type: 'UPDATE_SKILL'; id: string; patch: Partial<Portfolio['skills'][0]> }
  | { type: 'REMOVE_SKILL'; id: string }
  | { type: 'MOVE_SKILL'; id: string; dir: -1 | 1 }
  | { type: 'ADD_PROJECT' }
  | {
      type: 'UPDATE_PROJECT';
      id: string;
      patch: Partial<Portfolio['projects'][0]>;
    }
  | { type: 'REMOVE_PROJECT'; id: string }
  | { type: 'MOVE_PROJECT'; id: string; dir: -1 | 1 }
  | { type: 'ADD_EXPERIENCE'; entryType: Portfolio['experience'][0]['type'] }
  | {
      type: 'UPDATE_EXPERIENCE';
      id: string;
      patch: Partial<Portfolio['experience'][0]>;
    }
  | { type: 'REMOVE_EXPERIENCE'; id: string }
  | { type: 'MOVE_EXPERIENCE'; id: string; dir: -1 | 1 }
  | { type: 'ADD_LINK' }
  | {
      type: 'UPDATE_LINK';
      id: string;
      patch: Partial<Portfolio['contact']['links'][0]>;
    }
  | { type: 'REMOVE_LINK'; id: string };

const arrayMove = <T,>(arr: T[], index: number, dir: -1 | 1): T[] => {
  const target = index + dir;
  if (target < 0 || target >= arr.length) return arr;
  const next = [...arr];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
};

const reducer = (state: Portfolio, action: Action): Portfolio => {
  switch (action.type) {
    case 'LOAD':
      return action.portfolio;
    case 'UPDATE_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.patch } };
    case 'UPDATE_ABOUT':
      return { ...state, about: action.value };
    case 'UPDATE_CONTACT':
      return { ...state, contact: { ...state.contact, ...action.patch } };
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.patch },
      };
    case 'ADD_SKILL':
      return { ...state, skills: [...state.skills, { id: uid(), name: '' }] };
    case 'UPDATE_SKILL':
      return {
        ...state,
        skills: state.skills.map((s) =>
          s.id === action.id ? { ...s, ...action.patch } : s
        ),
      };
    case 'REMOVE_SKILL':
      return { ...state, skills: state.skills.filter((s) => s.id !== action.id) };
    case 'MOVE_SKILL': {
      const i = state.skills.findIndex((s) => s.id === action.id);
      return { ...state, skills: arrayMove(state.skills, i, action.dir) };
    }
    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [
          ...state.projects,
          {
            id: uid(),
            title: '',
            description: '',
            tools: [],
            imageUrl: '',
            imageAlt: '',
            liveUrl: '',
            repoUrl: '',
          },
        ],
      };
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.id ? { ...p, ...action.patch } : p
        ),
      };
    case 'REMOVE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== action.id),
      };
    case 'MOVE_PROJECT': {
      const i = state.projects.findIndex((p) => p.id === action.id);
      return { ...state, projects: arrayMove(state.projects, i, action.dir) };
    }
    case 'ADD_EXPERIENCE':
      return {
        ...state,
        experience: [
          ...state.experience,
          {
            id: uid(),
            type: action.entryType,
            title: '',
            org: '',
            start: '',
            end: '',
            details: '',
          },
        ],
      };
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.id ? { ...e, ...action.patch } : e
        ),
      };
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.filter((e) => e.id !== action.id),
      };
    case 'MOVE_EXPERIENCE': {
      const i = state.experience.findIndex((e) => e.id === action.id);
      return { ...state, experience: arrayMove(state.experience, i, action.dir) };
    }
    case 'ADD_LINK':
      return {
        ...state,
        contact: {
          ...state.contact,
          links: [...state.contact.links, { id: uid(), label: '', url: '' }],
        },
      };
    case 'UPDATE_LINK':
      return {
        ...state,
        contact: {
          ...state.contact,
          links: state.contact.links.map((l) =>
            l.id === action.id ? { ...l, ...action.patch } : l
          ),
        },
      };
    case 'REMOVE_LINK':
      return {
        ...state,
        contact: {
          ...state.contact,
          links: state.contact.links.filter((l) => l.id !== action.id),
        },
      };
    default:
      return state;
  }
};

const loadSaved = (): Portfolio => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyPortfolio();
    // Merge with defaults so older saves (missing new fields) don't break
    const saved = JSON.parse(raw) as Partial<Portfolio>;
    const base = emptyPortfolio();
    return {
      profile: { ...base.profile, ...saved.profile },
      about: saved.about ?? '',
      skills: saved.skills ?? [],
      projects: (saved.projects ?? []).map((p) => ({
        ...p,
        imageAlt: p.imageAlt ?? '',
      })) as Portfolio['projects'],
      experience: saved.experience ?? [],
      contact: { ...base.contact, ...saved.contact },
      settings: {
        ...base.settings,
        ...saved.settings,
        sectionOrder:
          saved.settings?.sectionOrder ?? base.settings.sectionOrder,
        hiddenSections: saved.settings?.hiddenSections ?? [],
      },
    };
  } catch {
    return emptyPortfolio();
  }
};

interface Ctx {
  portfolio: Portfolio;
  dispatch: React.Dispatch<Action>;
}

const PortfolioContext = createContext<Ctx | null>(null);

export const PortfolioProvider = ({ children }: { children: ReactNode }) => {
  const [portfolio, dispatch] = useReducer(reducer, null, loadSaved);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // Storage full (usually large photos) — app still works for the session
    }
  }, [portfolio]);

  return (
    <PortfolioContext.Provider value={{ portfolio, dispatch }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
};
