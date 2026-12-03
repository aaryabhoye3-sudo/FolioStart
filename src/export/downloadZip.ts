import JSZip from 'jszip';
import type { Portfolio } from '@/types';
import { generateSiteHtml } from './generateSite';

const DEPLOY_GUIDE = `How to put your portfolio online (about 5 minutes)
====================================================

Your portfolio is this folder. Everything is in index.html — no build step needed.

Option 1 — Netlify Drop (easiest)
  1. Go to https://app.netlify.com/drop
  2. Drag this whole folder onto the page
  3. You get a live link like https://your-name.netlify.app — share it!

Option 2 — Vercel
  1. Go to https://vercel.com/new
  2. If asked for a framework, choose "Other"
  3. Upload the folder and deploy

Option 3 — GitHub Pages
  1. Create a new GitHub repository
  2. Upload index.html
  3. In the repo settings, open "Pages" and publish from the main branch

Tip: double-click index.html first to see your portfolio offline in your browser.
`;

export const downloadSiteZip = async (portfolio: Portfolio) => {
  const zip = new JSZip();
  zip.file('index.html', generateSiteHtml(portfolio, { selfContained: true }));
  zip.file('HOW-TO-PUBLISH.txt', DEPLOY_GUIDE);

  // Suggest a readable file name from the user's name
  const slug =
    portfolio.profile.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'portfolio';

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}-portfolio.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};
