import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, CheckCircle2, Share2, PartyPopper } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { downloadSiteZip } from '@/export/downloadZip';
import { completeness } from '@/lib/completeness';
import CompletenessMeter from '@/components/CompletenessMeter';

export default function PublishPage() {
  const { portfolio } = usePortfolio();
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const { complete } = completeness(portfolio);

  const onDownload = async () => {
    setDownloading(true);
    setError('');
    try {
      await downloadSiteZip(portfolio);
      setDone(true);
    } catch {
      setError('Something went wrong creating your ZIP. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 pb-24 pt-10">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-card bg-brand-50 text-brand-700">
          <PartyPopper size={28} aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-slate-900">
          {complete ? "You're ready to publish!" : 'Almost there!'}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          {complete
            ? 'Download your portfolio as a website folder and put it online — it takes about 5 minutes.'
            : 'You can download now, but finishing the checklist below will make your portfolio much stronger.'}
        </p>
      </div>

      {!complete && (
        <div className="mt-8">
          <CompletenessMeter />
        </div>
      )}

      <section aria-labelledby="download-h" className="mt-8 rounded-card border border-slate-200 bg-white p-6 shadow-soft">
        <h2 id="download-h" className="font-display text-xl font-semibold text-slate-900">
          Step 1 — Download your portfolio
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          You'll get a ZIP file containing your finished website. Unzip it and double-click{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">index.html</code> to see it —
          it works even with no internet.
        </p>
        <button
          type="button"
          onClick={onDownload}
          disabled={downloading}
          className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-btn bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-lift transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-900 disabled:opacity-60 sm:w-auto"
        >
          <Download size={18} aria-hidden="true" />
          {downloading ? 'Creating your website…' : 'Download as ZIP'}
        </button>
        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-rose-700">
            {error}
          </p>
        )}
        {done && (
          <p role="status" className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={16} aria-hidden="true" /> Downloaded! Unzip it and open index.html to check it out.
          </p>
        )}
      </section>

      <section aria-labelledby="host-h" className="mt-6 rounded-card border border-slate-200 bg-white p-6 shadow-soft">
        <h2 id="host-h" className="font-display text-xl font-semibold text-slate-900">
          Step 2 — Put it online (free)
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            Go to <a className="font-semibold text-brand-700 underline" href="https://app.netlify.com/drop" target="_blank" rel="noopener noreferrer">Netlify Drop</a> (no account needed to try it).
          </li>
          <li>Drag the unzipped folder onto the page.</li>
          <li>
            You get a live link like <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">your-name.netlify.app</code> — add it to your Instagram bio, CV, and internship emails.
          </li>
        </ol>
        <p className="mt-3 text-sm text-slate-500">
          The ZIP also includes a <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">HOW-TO-PUBLISH.txt</code> with Vercel and GitHub Pages steps.
        </p>
      </section>

      <section aria-labelledby="share-h" className="mt-6 rounded-card border border-slate-200 bg-white p-6 shadow-soft">
        <h2 id="share-h" className="flex items-center gap-2 font-display text-xl font-semibold text-slate-900">
          <Share2 size={20} aria-hidden="true" /> Where to share your link
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
          <li className="flex gap-2"><CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" /> Email signature when you apply for internships</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" /> Your social profiles and Discord bio</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" /> DMs to local businesses offering freelance work</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" /> College and scholarship applications</li>
        </ul>
      </section>

      <div className="mt-8 text-center">
        <Link
          to="/builder"
          className="inline-flex min-h-11 items-center rounded-btn border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
        >
          Keep editing my portfolio
        </Link>
      </div>
    </main>
  );
}
