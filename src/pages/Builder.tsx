import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Rocket, Wand2 } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { demoPortfolio } from '@/data/demo';
import CompletenessMeter from '@/components/CompletenessMeter';
import PortfolioPreview from '@/components/PortfolioPreview';
import EditHero from '@/components/builder/EditHero';
import EditAbout from '@/components/builder/EditAbout';
import EditSkills from '@/components/builder/EditSkills';
import EditProjects from '@/components/builder/EditProjects';
import EditExperience from '@/components/builder/EditExperience';
import EditContact from '@/components/builder/EditContact';
import EditDesign from '@/components/builder/EditDesign';

const STEPS = [
  { id: 1, name: 'Edit', icon: Pencil, to: null },
  { id: 2, name: 'Preview', icon: Eye, to: '/preview' },
  { id: 3, name: 'Publish', icon: Rocket, to: '/publish' },
] as const;

export default function Builder() {
  const { portfolio, dispatch } = usePortfolio();
  const [showPreview, setShowPreview] = useState(false); // mobile preview toggle
  const isBlank =
    !portfolio.profile.name &&
    portfolio.skills.length === 0 &&
    portfolio.projects.length === 0 &&
    !portfolio.about;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24">
      {/* Stepper */}
      <nav aria-label="Builder steps" className="flex items-center justify-center gap-2 py-6 sm:gap-4">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          const active = step.id === 1;
          return (
            <div key={step.id} className="flex items-center gap-2 sm:gap-4">
              {i > 0 && <span aria-hidden="true" className="h-px w-6 bg-slate-300 sm:w-10" />}
              {step.to ? (
                <Link
                  to={step.to}
                  className="flex min-h-11 items-center gap-2 rounded-btn border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 sm:px-4"
                >
                  <Icon size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">{step.name}</span>
                  <span className="sm:hidden">{step.id}</span>
                </Link>
              ) : (
                <span
                  aria-current="step"
                  className="flex min-h-11 items-center gap-2 rounded-btn bg-brand-500 px-3 py-2 text-sm font-semibold text-white sm:px-4"
                >
                  <Icon size={16} aria-hidden="true" />
                  {step.name}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {isBlank && (
        <div className="mb-6 rounded-card border border-brand-200 bg-brand-50 p-5 sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display font-semibold text-slate-900">Start from a full example</h2>
            <p className="mt-1 text-sm text-slate-600">
              Load Maya's demo portfolio, look around, then swap in your own details.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: 'LOAD', portfolio: demoPortfolio() })}
            className="mt-3 flex min-h-11 items-center gap-2 rounded-btn bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-900 sm:mt-0 sm:ml-6 sm:shrink-0"
          >
            <Wand2 size={16} aria-hidden="true" /> Try with demo data
          </button>
        </div>
      )}

      <div className="lg:grid lg:grid-cols-[1fr_1fr] lg:gap-8">
        {/* Form column */}
        <div className="space-y-6">
          <CompletenessMeter />
          <EditHero />
          <EditAbout />
          <EditSkills />
          <EditProjects />
          <EditExperience />
          <EditContact />
          <EditDesign />

          <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-6">
            <Link
              to="/preview"
              className="flex min-h-11 items-center gap-2 rounded-btn bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-900"
            >
              <Eye size={16} aria-hidden="true" /> Full-screen preview
            </Link>
            <Link
              to="/publish"
              className="flex min-h-11 items-center gap-2 rounded-btn border-2 border-brand-500 px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              <Rocket size={16} aria-hidden="true" /> Publish &amp; download
            </Link>
          </div>
        </div>

        {/* Live preview column — beside the form on desktop, behind a toggle on mobile */}
        <div className="mt-8 lg:mt-0">
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            aria-expanded={showPreview}
            aria-controls="mobile-preview"
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-btn border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-soft hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 lg:hidden"
          >
            <Eye size={16} aria-hidden="true" /> {showPreview ? 'Hide' : 'Show'} live preview
          </button>

          <div
            id="mobile-preview"
            className={`mt-4 overflow-hidden rounded-card border border-slate-200 shadow-soft lg:mt-0 ${
              showPreview ? 'block' : 'hidden'
            } lg:block`}
          >
            <p className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Live preview — updates as you type
            </p>
            <div className="h-[70vh] lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
              <PortfolioPreview portfolio={portfolio} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
