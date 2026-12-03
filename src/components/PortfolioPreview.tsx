import { useEffect, useMemo, useRef } from 'react';
import type { Portfolio } from '@/types';
import { generateSiteHtml } from '@/export/generateSite';

interface Props {
  portfolio: Portfolio;
  className?: string;
}

/**
 * Renders the generated site inside a sandboxed iframe. The iframe gives a
 * true "this is the real page" preview, isolated styles and all, and it is
 * exactly what gets exported.
 */
export default function PortfolioPreview({ portfolio, className }: Props) {
  const html = useMemo(() => generateSiteHtml(portfolio), [portfolio]);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const urlRef = useRef<string>('');

  // Revoke old blob URLs so we don't leak memory while typing
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    urlRef.current = url;
    frame.src = url;
    return () => {
      URL.revokeObjectURL(url);
      urlRef.current = '';
    };
  }, [html]);

  return (
    <iframe
      ref={frameRef}
      title="Portfolio preview"
      className={className}
      sandbox="allow-same-origin allow-scripts allow-popups"
      style={{ border: 0, width: '100%', height: '100%', background: 'white' }}
    />
  );
}
