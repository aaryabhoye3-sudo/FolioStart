import { usePortfolio } from '@/context/PortfolioContext';
import { Field, ReorderButtons, RemoveButton, TextInput, Tip } from './fields';

const LEVEL_LABELS = ['', 'Learning it', 'Basic', 'Comfortable', 'Strong', 'Advanced'];

export default function EditSkills() {
  const { portfolio, dispatch } = usePortfolio();

  return (
    <section id="edit-skills" aria-labelledby="edit-skills-h" className="scroll-mt-24">
      <h2 id="edit-skills-h" className="font-display text-xl font-semibold text-slate-900">
        Skills
      </h2>
      <p className="mt-1 text-sm text-slate-500">Tools and things you're good at. Levels are optional.</p>

      <ul className="mt-4 space-y-3">
        {portfolio.skills.map((skill, i) => (
          <li
            key={skill.id}
            className="rounded-card border border-slate-200 bg-white p-4 shadow-soft"
          >
            <div className="flex flex-wrap items-end gap-3">
              <div className="min-w-40 flex-1">
                <Field label={`Skill ${i + 1}`}>
                  {(id) => (
                    <TextInput
                      id={id}
                      value={skill.name}
                      onChange={(e) =>
                        dispatch({ type: 'UPDATE_SKILL', id: skill.id, patch: { name: e.target.value } })
                      }
                      placeholder="e.g. Figma, Python, copywriting"
                    />
                  )}
                </Field>
              </div>
              <div className="flex items-end gap-2">
                <ReorderButtons
                  name={skill.name || `skill ${i + 1}`}
                  onUp={() => dispatch({ type: 'MOVE_SKILL', id: skill.id, dir: -1 })}
                  onDown={() => dispatch({ type: 'MOVE_SKILL', id: skill.id, dir: 1 })}
                  upDisabled={i === 0}
                  downDisabled={i === portfolio.skills.length - 1}
                />
                <RemoveButton
                  name={skill.name || `skill ${i + 1}`}
                  onClick={() => dispatch({ type: 'REMOVE_SKILL', id: skill.id })}
                />
              </div>
            </div>

            <div className="mt-3">
              <label htmlFor={`level-${skill.id}`} className="text-sm font-medium text-slate-600">
                Level (optional): <span className="font-semibold text-brand-700">{LEVEL_LABELS[skill.level ?? 0]}</span>
              </label>
              <input
                id={`level-${skill.id}`}
                type="range"
                min={0}
                max={5}
                step={1}
                value={skill.level ?? 0}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_SKILL',
                    id: skill.id,
                    patch: { level: (Number(e.target.value) || undefined) as 1 | 2 | 3 | 4 | 5 | undefined },
                  })
                }
                className="mt-1 h-11 w-full accent-brand-500"
                aria-label={`Level for ${skill.name || 'skill'}`}
              />
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => dispatch({ type: 'ADD_SKILL' })}
        className="mt-4 flex min-h-11 items-center rounded-btn border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
      >
        + Add a skill
      </button>
      <Tip>Listing 3 or more skills makes your portfolio look complete — even school subjects count.</Tip>
    </section>
  );
}
