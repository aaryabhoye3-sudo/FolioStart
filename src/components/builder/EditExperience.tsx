import { usePortfolio } from '@/context/PortfolioContext';
import type { ExperienceType } from '@/types';
import { Field, ReorderButtons, RemoveButton, TextInput, TextArea } from './fields';

const TYPE_OPTIONS: { value: ExperienceType; label: string }[] = [
  { value: 'work', label: 'Work / volunteering' },
  { value: 'education', label: 'Education' },
  { value: 'certification', label: 'Certification / course' },
];

export default function EditExperience() {
  const { portfolio, dispatch } = usePortfolio();

  return (
    <section id="edit-experience" aria-labelledby="edit-experience-h" className="scroll-mt-24">
      <h2 id="edit-experience-h" className="font-display text-xl font-semibold text-slate-900">
        Experience &amp; Education
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Clubs, volunteering, and courses belong here too — not just jobs.
      </p>

      <ul className="mt-4 space-y-4">
        {portfolio.experience.map((entry, i) => {
          const name = entry.title || `entry ${i + 1}`;
          return (
            <li key={entry.id} className="rounded-card border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display font-semibold text-slate-900">
                  {entry.title || `Entry ${i + 1}`}
                </h3>
                <div className="flex gap-2">
                  <ReorderButtons
                    name={name}
                    onUp={() => dispatch({ type: 'MOVE_EXPERIENCE', id: entry.id, dir: -1 })}
                    onDown={() => dispatch({ type: 'MOVE_EXPERIENCE', id: entry.id, dir: 1 })}
                    upDisabled={i === 0}
                    downDisabled={i === portfolio.experience.length - 1}
                  />
                  <RemoveButton name={name} onClick={() => dispatch({ type: 'REMOVE_EXPERIENCE', id: entry.id })} />
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <fieldset>
                  <legend className="mb-1.5 text-sm font-semibold text-slate-700">Type</legend>
                  <div className="flex flex-wrap gap-2">
                    {TYPE_OPTIONS.map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex min-h-11 cursor-pointer items-center rounded-btn border px-3 text-sm font-medium transition-colors ${
                          entry.type === opt.value
                            ? 'border-brand-500 bg-brand-50 text-brand-700'
                            : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`type-${entry.id}`}
                          value={opt.value}
                          checked={entry.type === opt.value}
                          onChange={() =>
                            dispatch({ type: 'UPDATE_EXPERIENCE', id: entry.id, patch: { type: opt.value } })
                          }
                          className="sr-only"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Title / role">
                    {(id) => (
                      <TextInput
                        id={id}
                        value={entry.title}
                        onChange={(e) =>
                          dispatch({ type: 'UPDATE_EXPERIENCE', id: entry.id, patch: { title: e.target.value } })
                        }
                        placeholder="e.g. Volunteer Web Developer"
                      />
                    )}
                  </Field>
                  <Field label="Organization / school">
                    {(id) => (
                      <TextInput
                        id={id}
                        value={entry.org}
                        onChange={(e) =>
                          dispatch({ type: 'UPDATE_EXPERIENCE', id: entry.id, patch: { org: e.target.value } })
                        }
                        placeholder="e.g. Austin Animal Shelter"
                      />
                    )}
                  </Field>
                  <Field label="Start">
                    {(id) => (
                      <TextInput
                        id={id}
                        value={entry.start}
                        onChange={(e) =>
                          dispatch({ type: 'UPDATE_EXPERIENCE', id: entry.id, patch: { start: e.target.value } })
                        }
                        placeholder="e.g. Summer 2025"
                      />
                    )}
                  </Field>
                  <Field label="End" hint="Leave empty if it's current.">
                    {(id) => (
                      <TextInput
                        id={id}
                        value={entry.end}
                        onChange={(e) =>
                          dispatch({ type: 'UPDATE_EXPERIENCE', id: entry.id, patch: { end: e.target.value } })
                        }
                        placeholder="e.g. Present"
                      />
                    )}
                  </Field>
                </div>

                <Field label="Details (optional)" hint="One line on what you did and the result.">
                  {(id) => (
                    <TextArea
                      id={id}
                      rows={2}
                      value={entry.details}
                      onChange={(e) =>
                        dispatch({
                          type: 'UPDATE_EXPERIENCE',
                          id: entry.id,
                          patch: { details: e.target.value },
                        })
                      }
                      placeholder="Rebuilt the adoption page; visits doubled in three months."
                    />
                  )}
                </Field>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => dispatch({ type: 'ADD_EXPERIENCE', entryType: 'work' })}
          className="min-h-11 rounded-btn border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
        >
          + Add work
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'ADD_EXPERIENCE', entryType: 'education' })}
          className="min-h-11 rounded-btn border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
        >
          + Add education
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'ADD_EXPERIENCE', entryType: 'certification' })}
          className="min-h-11 rounded-btn border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
        >
          + Add certification
        </button>
      </div>
    </section>
  );
}
