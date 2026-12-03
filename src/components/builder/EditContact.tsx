import { usePortfolio } from '@/context/PortfolioContext';
import { Field, RemoveButton, TextInput, Tip } from './fields';

export default function EditContact() {
  const { portfolio, dispatch } = usePortfolio();
  const { contact } = portfolio;

  return (
    <section id="edit-contact" aria-labelledby="edit-contact-h" className="scroll-mt-24">
      <h2 id="edit-contact-h" className="font-display text-xl font-semibold text-slate-900">
        Contact
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Make it easy for people to reach you — this is how you get hired.
      </p>

      <div className="mt-4 space-y-4">
        <Field label="Email">
          {(id) => (
            <TextInput
              id={id}
              type="email"
              value={contact.email}
              onChange={(e) => dispatch({ type: 'UPDATE_CONTACT', patch: { email: e.target.value } })}
              placeholder="you@example.com"
              autoComplete="email"
            />
          )}
        </Field>

        <Field
          label="Contact form ID (optional)"
          hint={
            <>
              To get messages straight to your inbox, create a free form at{' '}
              <a
                href="https://formspree.io"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700 underline"
              >
                formspree.io
              </a>{' '}
              and paste its ID here (looks like <code>xwkgabcd</code>).
            </>
          }
        >
          {(id) => (
            <TextInput
              id={id}
              value={contact.formspreeId}
              onChange={(e) => dispatch({ type: 'UPDATE_CONTACT', patch: { formspreeId: e.target.value.trim() } })}
              placeholder="e.g. xwkgabcd"
            />
          )}
        </Field>

        <div>
          <h3 className="text-sm font-semibold text-slate-700">Social links</h3>
          <ul className="mt-2 space-y-3">
            {contact.links.map((link, i) => (
              <li key={link.id} className="rounded-card border border-slate-200 bg-white p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={`Label ${i + 1}`}>
                    {(id) => (
                      <TextInput
                        id={id}
                        value={link.label}
                        onChange={(e) =>
                          dispatch({ type: 'UPDATE_LINK', id: link.id, patch: { label: e.target.value } })
                        }
                        placeholder="e.g. GitHub, LinkedIn, TikTok"
                      />
                    )}
                  </Field>
                  <Field label="URL">
                    {(id) => (
                      <TextInput
                        id={id}
                        type="url"
                        value={link.url}
                        onChange={(e) =>
                          dispatch({ type: 'UPDATE_LINK', id: link.id, patch: { url: e.target.value } })
                        }
                        placeholder="https://..."
                      />
                    )}
                  </Field>
                </div>
                <div className="mt-3">
                  <RemoveButton name={link.label || `link ${i + 1}`} onClick={() => dispatch({ type: 'REMOVE_LINK', id: link.id })} />
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => dispatch({ type: 'ADD_LINK' })}
            className="mt-3 min-h-11 rounded-btn border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
          >
            + Add a link
          </button>
        </div>

        <Tip>Only list accounts a recruiter can see — check your privacy settings first!</Tip>
      </div>
    </section>
  );
}
