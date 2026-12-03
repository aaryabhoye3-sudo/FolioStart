import { usePortfolio } from '@/context/PortfolioContext';
import { ACCENT_COLORS, SECTION_LABELS, type TemplateId } from '@/types';
import { Sun, Moon, Eye, EyeOff } from 'lucide-react';

const TEMPLATES: { id: TemplateId; name: string; blurb: string }[] = [
  { id: 'minimal', name: 'Minimal', blurb: 'Clean and calm' },
  { id: 'creative', name: 'Creative', blurb: 'Bolder and colorful' },
  { id: 'professional', name: 'Professional', blurb: 'Classic and trusted' },
];

export default function EditDesign() {
  const { portfolio, dispatch } = usePortfolio();
  const { settings } = portfolio;

  return (
    <section id="edit-design" aria-labelledby="edit-design-h" className="scroll-mt-24">
      <h2 id="edit-design-h" className="font-display text-xl font-semibold text-slate-900">
        Design
      </h2>
      <p className="mt-1 text-sm text-slate-500">Pick a look — your content never changes.</p>

      {/* Templates */}
      <fieldset className="mt-4">
        <legend className="text-sm font-semibold text-slate-700">Template</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {TEMPLATES.map((t) => (
            <label
              key={t.id}
              className={`flex min-h-11 cursor-pointer flex-col justify-center rounded-card border-2 p-3 transition-colors ${
                settings.template === t.id
                  ? 'border-brand-500 bg-brand-50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <input
                type="radio"
                name="template"
                value={t.id}
                checked={settings.template === t.id}
                onChange={() => dispatch({ type: 'UPDATE_SETTINGS', patch: { template: t.id } })}
                className="sr-only"
              />
              <span className="text-sm font-semibold text-slate-900">{t.name}</span>
              <span className="text-xs text-slate-500">{t.blurb}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Theme */}
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-slate-700">Theme</legend>
        <div className="mt-2 inline-flex rounded-btn border border-slate-300 p-1">
          <button
            type="button"
            onClick={() => dispatch({ type: 'UPDATE_SETTINGS', patch: { theme: 'light' } })}
            aria-pressed={settings.theme === 'light'}
            className={`flex min-h-11 items-center gap-2 rounded-btn px-4 text-sm font-medium transition-colors ${
              settings.theme === 'light' ? 'bg-brand-500 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Sun size={16} aria-hidden="true" /> Light
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: 'UPDATE_SETTINGS', patch: { theme: 'dark' } })}
            aria-pressed={settings.theme === 'dark'}
            className={`flex min-h-11 items-center gap-2 rounded-btn px-4 text-sm font-medium transition-colors ${
              settings.theme === 'dark' ? 'bg-brand-500 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Moon size={16} aria-hidden="true" /> Dark
          </button>
        </div>
      </fieldset>

      {/* Accent */}
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-slate-700">Accent color</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => dispatch({ type: 'UPDATE_SETTINGS', patch: { accentColor: c.value } })}
              aria-label={`${c.name} accent`}
              aria-pressed={settings.accentColor === c.value}
              className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform hover:scale-105 ${
                settings.accentColor === c.value ? 'border-slate-900' : 'border-transparent'
              }`}
              style={{ backgroundColor: c.value }}
            >
              {settings.accentColor === c.value && <Eye size={16} className="text-white" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Section visibility & order */}
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-slate-700">Sections</legend>
        <p className="mt-1 text-xs text-slate-500">Hide what you don't need, reorder the rest.</p>
        <ul className="mt-2 space-y-2">
          {settings.sectionOrder.map((id, i) => {
            const hidden = settings.hiddenSections.includes(id);
            return (
              <li
                key={id}
                className="flex items-center justify-between gap-3 rounded-card border border-slate-200 bg-white px-4 py-2"
              >
                <span className={`text-sm font-medium ${hidden ? 'text-slate-400' : 'text-slate-800'}`}>
                  {SECTION_LABELS[id]}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const order = [...settings.sectionOrder];
                      if (i === 0) return;
                      [order[i - 1], order[i]] = [order[i], order[i - 1]];
                      dispatch({ type: 'UPDATE_SETTINGS', patch: { sectionOrder: order } });
                    }}
                    disabled={i === 0}
                    aria-label={`Move ${SECTION_LABELS[id]} up`}
                    className="flex h-11 w-11 items-center justify-center rounded-btn text-slate-600 hover:bg-slate-100 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const order = [...settings.sectionOrder];
                      if (i === order.length - 1) return;
                      [order[i + 1], order[i]] = [order[i], order[i + 1]];
                      dispatch({ type: 'UPDATE_SETTINGS', patch: { sectionOrder: order } });
                    }}
                    disabled={i === settings.sectionOrder.length - 1}
                    aria-label={`Move ${SECTION_LABELS[id]} down`}
                    className="flex h-11 w-11 items-center justify-center rounded-btn text-slate-600 hover:bg-slate-100 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = hidden
                        ? settings.hiddenSections.filter((s) => s !== id)
                        : [...settings.hiddenSections, id];
                      dispatch({ type: 'UPDATE_SETTINGS', patch: { hiddenSections: next } });
                    }}
                    aria-label={hidden ? `Show ${SECTION_LABELS[id]} section` : `Hide ${SECTION_LABELS[id]} section`}
                    aria-pressed={hidden}
                    className={`flex h-11 w-11 items-center justify-center rounded-btn ${
                      hidden ? 'text-slate-400 hover:bg-slate-100' : 'text-brand-700 hover:bg-brand-50'
                    } focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500`}
                  >
                    {hidden ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </fieldset>
    </section>
  );
}
