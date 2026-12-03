import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Smartphone, CheckCircle2, Wand2, Pencil, Rocket } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { demoPortfolio } from '@/data/demo';
import PortfolioPreview from '@/components/PortfolioPreview';

const BENEFITS = [
  {
    icon: Clock,
    title: 'Ready in 10 minutes',
    body: 'Fill in a few friendly forms, watch your portfolio build itself as you type, and download a finished website.',
  },
  {
    icon: CheckCircle2,
    title: 'Built to impress recruiters',
    body: 'A clear layout that shows who you are, what you can do, and how to reach you — in the first 15 seconds.',
  },
  {
    icon: Smartphone,
    title: 'Looks great on phones',
    body: 'Most people open portfolio links on mobile. Yours will look polished on every screen, automatically.',
  },
];

export default function Landing() {
  const { dispatch } = usePortfolio();
  const navigate = useNavigate();
  const sample = demoPortfolio();

  return (
    <main id="main">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 text-center sm:pt-20">
        <p className="mx-auto w-fit rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
          For ages 14–19 &amp; early-career freelancers
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
          Your first portfolio, professional and online — in under 10 minutes.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          No code, no design skills, no cost. Build a portfolio that gets you internships and
          freelance clients, then publish it anywhere with one download.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/builder"
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-btn bg-brand-500 px-8 py-3 text-base font-semibold text-white shadow-lift transition-all hover:bg-brand-600 hover:shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-900 sm:w-auto"
          >
            Create my portfolio <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            href="#sample"
            className="flex min-h-11 w-full items-center justify-center rounded-btn border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 sm:w-auto"
          >
            See an example
          </a>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-h" className="mx-auto max-w-6xl px-4 py-12">
        <h2 id="benefits-h" className="sr-only">Why FolioFirst</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <article key={b.title} className="rounded-card border border-slate-200 bg-white p-6 shadow-soft">
                <span className="flex h-11 w-11 items-center justify-center rounded-btn bg-brand-50 text-brand-700">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sample portfolio preview */}
      <section id="sample" aria-labelledby="sample-h" className="scroll-mt-20 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="sample-h" className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              This is what you'll walk away with
            </h2>
            <p className="mt-3 text-slate-600">
              A real example — Maya, a 17-year-old developer. Yours will have your own colors,
              photo, and projects.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-card border border-slate-200 bg-white shadow-lift">
            <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-4 py-2.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-rose-300" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-300" />
              <span className="ml-3 truncate rounded-full bg-white px-3 py-1 text-xs text-slate-500">
                maya-portfolio.netlify.app
              </span>
            </div>
            <div className="h-[480px]">
              <PortfolioPreview portfolio={sample} />
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => {
                dispatch({ type: 'LOAD', portfolio: demoPortfolio() });
                navigate('/builder');
              }}
              className="flex min-h-11 mx-auto items-center gap-2 rounded-btn border-2 border-brand-500 px-6 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              <Wand2 size={16} aria-hidden="true" /> Try the builder with this demo data
            </button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-h" className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="how-h" className="text-center font-display text-2xl font-bold text-slate-900 sm:text-3xl">
          Three steps, no code
        </h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { icon: Pencil, title: '1. Fill in friendly forms', body: 'Name, a few projects, some skills. Tips along the way tell you exactly what to write.' },
            { icon: CheckCircle2, title: '2. Watch it build live', body: 'Your portfolio appears next to the form and updates as you type. Choose colors and templates.' },
            { icon: Rocket, title: '3. Publish anywhere', body: 'Download one file, drag it onto Netlify, and share your link. Done.' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="rounded-card border border-slate-200 bg-white p-6 shadow-soft">
                <span className="flex h-11 w-11 items-center justify-center rounded-btn bg-brand-50 text-brand-700">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 text-center">
          <Link
            to="/builder"
            className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-brand-500 px-8 py-3 text-base font-semibold text-white shadow-lift hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-900"
          >
            Create my portfolio — it's free <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
