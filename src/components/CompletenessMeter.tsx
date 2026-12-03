import { CheckCircle2, Circle } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { completeness, scrollToSection } from '@/lib/completeness';

const ACTION_TARGETS: Record<string, string> = {
  hero: 'edit-hero',
  about: 'edit-about',
  skills: 'edit-skills',
  projects: 'edit-projects',
  contact: 'edit-contact',
};

export default function CompletenessMeter() {
  const { portfolio } = usePortfolio();
  const { checks, percent, complete } = completeness(portfolio);

  return (
    <section
      aria-label="Profile completeness"
      className="rounded-card border border-slate-200 bg-white p-5 shadow-soft"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-semibold text-slate-900">
          {complete ? 'Portfolio complete! 🎉' : 'Portfolio strength'}
        </h2>
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            complete ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-50 text-brand-700'
          }`}
          aria-hidden="true"
        >
          {percent}%
        </span>
      </div>

      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Profile ${percent}% complete`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${complete ? 'bg-emerald-500' : 'bg-brand-500'}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-slate-500">
        {complete
          ? 'Everything a recruiter needs is here. Time to publish!'
          : 'Tick these off to make your portfolio irresistible:'}
      </p>

      <ul className="mt-3 space-y-2">
        {checks.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => scrollToSection(ACTION_TARGETS[c.action])}
              className="flex w-full items-start gap-2.5 rounded-btn px-2 py-2.5 text-left transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              {c.done ? (
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <Circle size={20} className="mt-0.5 shrink-0 text-slate-300" aria-hidden="true" />
              )}
              <span className={`text-sm ${c.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                {c.label}
              </span>
              <span className="sr-only">{c.done ? ' (done)' : ' (click to edit)'}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
