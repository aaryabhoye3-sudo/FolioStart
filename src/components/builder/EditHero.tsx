import { useRef } from 'react';
import { Camera } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { fileToCompressedDataUrl } from '@/lib/image';
import { Field, TextInput, Tip } from './fields';

export default function EditHero() {
  const { portfolio, dispatch } = usePortfolio();
  const { profile } = portfolio;
  const fileRef = useRef<HTMLInputElement>(null);

  const onPickPhoto = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await fileToCompressedDataUrl(file, 600, 0.85);
      dispatch({ type: 'UPDATE_PROFILE', patch: { photoUrl: dataUrl } });
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not load that image.');
    }
  };

  return (
    <section id="edit-hero" aria-labelledby="edit-hero-h" className="scroll-mt-24">
      <h2 id="edit-hero-h" className="font-display text-xl font-semibold text-slate-900">
        Hero
      </h2>
      <p className="mt-1 text-sm text-slate-500">The first thing people see. Make it count!</p>

      <div className="mt-4 space-y-4">
        <Field label="Your name">
          {(id) => (
            <TextInput
              id={id}
              value={profile.name}
              onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', patch: { name: e.target.value } })}
              placeholder="e.g. Maya Torres"
              autoComplete="name"
            />
          )}
        </Field>

        <Field label="Tagline" hint="One line that says what you do.">
          {(id) => (
            <>
              <TextInput
                id={id}
                value={profile.tagline}
                onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', patch: { tagline: e.target.value } })}
                placeholder="e.g. Frontend developer building friendly web apps for students"
              />
              <Tip>Lead with what you do, not your job title. &ldquo;I build websites people love to use&rdquo; beats &ldquo;Web developer&rdquo;.</Tip>
            </>
          )}
        </Field>

        <div className="flex flex-wrap items-center gap-4">
          {profile.photoUrl ? (
            <img
              src={profile.photoUrl}
              alt="Your profile photo preview"
              className="h-20 w-20 rounded-full border-2 border-brand-500 object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-slate-300 text-slate-400">
              <Camera size={24} aria-hidden="true" />
            </div>
          )}
          <div>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex h-11 items-center rounded-btn border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              {profile.photoUrl ? 'Change photo' : 'Upload photo'}
            </button>
            {profile.photoUrl && (
              <button
                type="button"
                onClick={() => dispatch({ type: 'UPDATE_PROFILE', patch: { photoUrl: '' } })}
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
              aria-label="Upload profile photo"
              onChange={(e) => {
                onPickPhoto(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          </div>
        </div>

        <Field label="Describe the photo (alt text)" hint="Required for accessibility — describe what's in the photo.">
          {(id) => (
            <TextInput
              id={id}
              value={profile.photoAlt}
              onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', patch: { photoAlt: e.target.value } })}
              placeholder="e.g. Maya smiling in front of a bookshelf"
            />
          )}
        </Field>

        <Field label="Location" hint="City and region is plenty — helps local clients find you.">
          {(id) => (
            <TextInput
              id={id}
              value={profile.location}
              onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', patch: { location: e.target.value } })}
              placeholder="e.g. Austin, TX"
            />
          )}
        </Field>

        <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-card border border-slate-200 bg-slate-50 p-4">
          <input
            type="checkbox"
            checked={profile.openToWork}
            onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', patch: { openToWork: e.target.checked } })}
            className="h-5 w-5 accent-brand-500"
          />
          <span className="text-sm font-medium text-slate-700">
            Show the &ldquo;Open to internships &amp; freelance&rdquo; badge on my portfolio
          </span>
        </label>

        <Field label="Link to your resume or CV (optional)" hint="A Google Drive or Dropbox link works great.">
          {(id) => (
            <TextInput
              id={id}
              type="url"
              value={profile.resumeUrl}
              onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', patch: { resumeUrl: e.target.value } })}
              placeholder="https://..."
            />
          )}
        </Field>
      </div>
    </section>
  );
}
