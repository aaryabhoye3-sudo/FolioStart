import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { PortfolioProvider } from '@/context/PortfolioContext';
import AppNavbar from '@/components/AppNavbar';
import Landing from '@/pages/Landing';
import Builder from '@/pages/Builder';
import PreviewPage from '@/pages/PreviewPage';
import PublishPage from '@/pages/PublishPage';

const TITLES: Record<string, string> = {
  '/': 'FolioFirst — Portfolio builder for teens & freelancers',
  '/builder': 'Builder — FolioFirst',
  '/preview': 'Preview — FolioFirst',
  '/publish': 'Publish — FolioFirst',
};

const ScrollAndTitle = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname !== '/preview') {
      window.scrollTo(0, 0);
      document.title = TITLES[pathname] ?? TITLES['/'];
    }
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <ScrollAndTitle />
        <Routes>
          {/* Full-screen preview without the site chrome */}
          <Route path="/preview" element={<PreviewPage />} />
          <Route
            path="*"
            element={
              <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
                <a
                  href="#main"
                  className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-white"
                >
                  Skip to main content
                </a>
                <AppNavbar />
                <div className="flex-1">
                  <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/builder" element={<Builder />} />
                    <Route path="/publish" element={<PublishPage />} />
                    <Route path="*" element={<Landing />} />
                  </Routes>
                </div>
                <footer className="border-t border-slate-200 bg-white py-6">
                  <p className="mx-auto max-w-6xl px-4 text-sm text-slate-500">
                    FolioFirst — free portfolio builder for teens and early-career freelancers.
                    Your data stays in your browser.
                  </p>
                </footer>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </PortfolioProvider>
  );
}
