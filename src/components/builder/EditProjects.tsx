import { useRef } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { fileToCompressedDataUrl } from '@/lib/image';
import { toolsToRaw, parseTools } from '@/export/generateSite';
import { Field, ReorderButtons, RemoveButton, TextInput, TextArea, Tip } from './fields';

export default function EditProjects() {
  const { portfolio, dispatch } = usePortfolio();

  return (
    <section id="edit-projects" aria-labelledby="edit-projects-h" className="scroll-mt-24">
      <h2 id="edit-projects-h" className="font-display text-xl font-semibold text-slate-900">
        Projects
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        School assignments, hobby apps, videos for a friend's shop — they all count.
      </p>

      <ul className="mt-4 space-y-4">
        {portfolio.projects.map((project, i) => (
          <ProjectEditor key={project.id} index={i} />
        ))}
      </ul>

      <button
        type="button"
        onClick={() => dispatch({ type: 'ADD_PROJECT' })}
        className="mt-4 flex min-h-11 items-center rounded-btn border-2 border-dashed border-brand-300 bg-brand-50/50 px-4 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
      >
        + Add a project
      </button>
      <Tip>One great project beats five average ones. Describe what it does and who it helps.</Tip>
    </section>
  );
}

function ProjectEditor({ index }: { index: number }) {
  const { portfolio, dispatch } = usePortfolio();
  const project = portfolio.projects[index];
  const fileRef = useRef<HTMLInputElement>(null);
  const name = project.title || `project ${index + 1}`;

  const onPickImage = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await fileToCompressedDataUrl(file, 1200, 0.8);
      dispatch({ type: 'UPDATE_PROJECT', id: project.id, patch: { imageUrl: dataUrl } });
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not load that image.');
    }
  };

  return (
    <li className="rounded-card border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display font-semibold text-slate-900">
          {project.title || `Project ${index + 1}`}
        </h3>
        <div className="flex gap-2">
          <ReorderButtons
            name={name}
            onUp={() => dispatch({ type: 'MOVE_PROJECT', id: project.id, dir: -1 })}
            onDown={() => dispatch({ type: 'MOVE_PROJECT', id: project.id, dir: 1 })}
            upDisabled={index === 0}
            downDisabled={index === portfolio.projects.length - 1}
          />
          <RemoveButton name={name} onClick={() => dispatch({ type: 'REMOVE_PROJECT', id: project.id })} />
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <Field label="Project name">
          {(id) => (
            <TextInput
              id={id}
              value={project.title}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_PROJECT', id: project.id, patch: { title: e.target.value } })
              }
              placeholder="e.g. Homework Tracker App"
            />
          )}
        </Field>

        <Field label="Description" hint="What does it do? Who is it for? What are you proud of?">
          {(id) => (
            <TextArea
              id={id}
              rows={4}
              value={project.description}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_PROJECT',
                  id: project.id,
                  patch: { description: e.target.value },
                })
              }
              placeholder="A web app 200+ students at my school use to track assignments..."
            />
          )}
        </Field>

        <Field label="Tools used" hint="Separate with commas.">
          {(id) => (
            <TextInput
              id={id}
              value={toolsToRaw(project.tools)}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_PROJECT',
                  id: project.id,
                  patch: { tools: parseTools(e.target.value) },
                })
              }
              placeholder="React, Tailwind, Figma"
            />
          )}
        </Field>

        <div className="flex flex-wrap items-center gap-4">
          {project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt || `${project.title} preview`}
              className="h-20 w-28 rounded-card border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-20 w-28 items-center justify-center rounded-card border-2 border-dashed border-slate-300 text-slate-400">
              <ImageIcon size={24} aria-hidden="true" />
            </div>
          )}
          <div>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex h-11 items-center rounded-btn border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              {project.imageUrl ? 'Change image' : 'Upload image'}
            </button>
            {project.imageUrl && (
              <button
                type="button"
                onClick={() => dispatch({ type: 'UPDATE_PROJECT', id: project.id, patch: { imageUrl: '' } })}
                className="ml-2 h-11 px-2 text-sm text-rose-700 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-600"
              >
                Remove
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label={`Upload image for ${name}`}
              onChange={(e) => {
                onPickImage(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </div>
        </div>

        <Field label="Describe the image (alt text)">
          {(id) => (
            <TextInput
              id={id}
              value={project.imageAlt}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_PROJECT', id: project.id, patch: { imageAlt: e.target.value } })
              }
              placeholder="e.g. Screenshot of the app's home screen"
            />
          )}
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Live link (optional)">
            {(id) => (
              <TextInput
                id={id}
                type="url"
                value={project.liveUrl}
                onChange={(e) =>
                  dispatch({ type: 'UPDATE_PROJECT', id: project.id, patch: { liveUrl: e.target.value } })
                }
                placeholder="https://..."
              />
            )}
          </Field>
          <Field label="Code repository (optional)">
            {(id) => (
              <TextInput
                id={id}
                type="url"
                value={project.repoUrl}
                onChange={(e) =>
                  dispatch({ type: 'UPDATE_PROJECT', id: project.id, patch: { repoUrl: e.target.value } })
                }
                placeholder="https://github.com/..."
              />
            )}
          </Field>
        </div>
      </div>
    </li>
  );
}
