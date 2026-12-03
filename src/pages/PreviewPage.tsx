import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Rocket } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import PortfolioPreview from '@/components/PortfolioPreview';

export default function PreviewPage() {
  const { portfolio } = usePortfolio();

  useEffect(() => {
    document.title = portfolio.profile.name
      ? `Preview — ${portfolio.profile.name}`
      : 'Preview — FolioFirst';
    return () => {
      document.title = 'FolioFirst — Portfolio builder for teens & freelancers';
    };
  }, [portfolio.profile.name]);

  return (
    <div className="flex h-screen flex-col">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <Link
          to="/builder"
          className="flex min-h-11 items-center gap-2 rounded-btn border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to editing
        </Link>
        <p className="mr-auto text-sm text-slate-500">This is exactly what visitors will see.</p>
        <Link
          to="/publish"
          className="flex min-h-11 items-center gap-2 rounded-btn bg-brand-500 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-900"
        >
          <Rocket size={16} aria-hidden="true" /> Publish
        </Link>
      </div>
      <div className="flex-1">
        <PortfolioPreview portfolio={portfolio} />
      </div>
    </div>
  );
}
