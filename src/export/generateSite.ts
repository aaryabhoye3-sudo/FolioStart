import type { Portfolio } from '@/types';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Turns "React, Tailwind, LocalStorage" into an array, tolerating messy input */
export const parseTools = (raw: string): string[] =>
  raw
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

export const toolsToRaw = (tools: string[]) => tools.join(', ');

/** Only http(s) links are allowed in exported pages */
const safeUrl = (url: string): string => {
  const t = url.trim();
  return /^https?:\/\//i.test(t) ? t : t ? `https://${t}` : '';
};

const EXPERIENCE_ICONS: Record<string, string> = {
  work: 'briefcase',
  education: 'graduation',
  certification: 'badge',
};

/* ------------------------------------------------------------------ */
/* Shared CSS                                                          */
/* ------------------------------------------------------------------ */

const css = (accent: string, dark: boolean) => `
:root {
  --accent: ${accent};
  --bg: ${dark ? '#0f172a' : '#ffffff'};
  --surface: ${dark ? '#1e293b' : '#f8fafc'};
  --text: ${dark ? '#e2e8f0' : '#1e293b'};
  --muted: ${dark ? '#94a3b8' : '#475569'};
  --heading: ${dark ? '#f8fafc' : '#0f172a'};
  --border: ${dark ? '#334155' : '#e2e8f0'};
  --on-accent: #ffffff;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  * { transition: none !important; animation: none !important; }
}
body {
  font-family: Inter, system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  font-size: 16px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3 { font-family: Poppins, Inter, system-ui, sans-serif; color: var(--heading); }
h1 { font-size: 2.5rem; line-height: 1.15; }
h2 { font-size: 1.75rem; line-height: 1.25; }
h3 { font-size: 1.25rem; line-height: 1.3; }
.wrap { max-width: 960px; margin: 0 auto; padding: 0 24px; }
a { color: var(--accent); }
a:focus-visible, button:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}
img { max-width: 100%; height: auto; border-radius: 12px; }
nav {
  position: sticky; top: 0; z-index: 20;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
}
nav .wrap { display: flex; align-items: center; gap: 8px; min-height: 60px; flex-wrap: wrap; }
nav .brand { font-weight: 700; font-family: Poppins, sans-serif; font-size: 1rem; color: var(--heading); text-decoration: none; margin-right: auto; }
nav a.link {
  text-decoration: none; color: var(--text); font-size: 0.9rem;
  padding: 10px 12px; border-radius: 8px;
}
nav a.link:hover { background: var(--surface); color: var(--accent); }
.nav-toggle { display: none; }
@media (max-width: 767px) {
  nav .nav-links {
    display: none; width: 100%; flex-direction: column; padding-bottom: 8px;
  }
  nav .nav-links.open { display: flex; }
  .nav-toggle {
    display: inline-flex; align-items: center; justify-content: center;
    width: 44px; height: 44px; border: 1px solid var(--border);
    background: var(--surface); border-radius: 8px; cursor: pointer;
    color: var(--heading);
  }
}
.hero { padding: 64px 0 48px; }
.hero-row { display: flex; gap: 32px; align-items: center; flex-wrap: wrap; }
.hero-text { flex: 1 1 320px; }
.hero h1 { margin-bottom: 8px; }
.tagline { font-size: 1.25rem; color: var(--muted); }
.badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--accent); color: var(--on-accent);
  font-size: 0.875rem; font-weight: 600;
  padding: 4px 12px; border-radius: 999px; margin-bottom: 16px;
}
.meta { color: var(--muted); font-size: 0.9rem; margin-top: 8px; }
.photo {
  width: 160px; height: 160px; border-radius: 50%; object-fit: cover;
  border: 4px solid var(--accent); flex: 0 0 auto;
}
.photo-fallback {
  width: 160px; height: 160px; border-radius: 50%; flex: 0 0 auto;
  background: var(--surface); border: 2px dashed var(--border);
  display: flex; align-items: center; justify-content: center;
  color: var(--muted); font-size: 2.5rem; font-family: Poppins, sans-serif;
}
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 10px 20px; min-height: 44px; border-radius: 8px;
  font-size: 1rem; font-weight: 600; text-decoration: none; cursor: pointer;
  border: 2px solid transparent;
}
.btn-primary { background: var(--accent); color: var(--on-accent); }
.btn-primary:hover { filter: brightness(1.08); }
.btn-outline { border-color: var(--accent); color: var(--accent); background: transparent; }
.btn-outline:hover { background: var(--surface); }
.btn-row { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; }
section { padding: 40px 0; }
section + section { border-top: 1px solid var(--border); }
.eyebrow {
  font-size: 0.875rem; font-weight: 600; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--accent); margin-bottom: 6px;
}
.lede { color: var(--muted); max-width: 65ch; }
.cards { display: grid; grid-template-columns: 1fr; gap: 24px; }
@media (min-width: 768px) { .cards-2 { grid-template-columns: 1fr 1fr; } }
.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 12px; padding: 24px;
}
.card h3 { margin-bottom: 4px; }
.card .sub { color: var(--muted); font-size: 0.9rem; margin-bottom: 12px; }
.tools { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
.tool {
  background: color-mix(in srgb, var(--accent) 12%, var(--bg));
  color: var(--accent);
  font-size: 0.8rem; font-weight: 600;
  padding: 3px 10px; border-radius: 999px;
}
.card .links { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 12px; }
.card .links a { font-size: 0.9rem; font-weight: 600; }
.skills-list { display: flex; flex-wrap: wrap; gap: 12px; }
.skill {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 12px; padding: 10px 16px;
  display: flex; flex-direction: column; gap: 6px; min-width: 130px;
}
.skill .name { font-weight: 600; font-size: 0.95rem; color: var(--heading); }
.skill .bar { height: 5px; border-radius: 999px; background: var(--border); overflow: hidden; width: 110px; }
.skill .bar span { display: block; height: 100%; background: var(--accent); border-radius: 999px; }
.dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; background: var(--border); }
.dot.on { background: var(--accent); }
.dots { display: flex; gap: 4px; }
.xp { border-left: 3px solid var(--accent); padding: 4px 0 4px 20px; margin-bottom: 24px; }
.xp:last-child { margin-bottom: 0; }
.xp .when { color: var(--muted); font-size: 0.85rem; }
.contact-links { display: flex; flex-wrap: wrap; gap: 12px; margin: 16px 0; }
form.contact-form { display: grid; gap: 16px; max-width: 480px; }
form.contact-form label { font-weight: 600; font-size: 0.9rem; color: var(--heading); }
input, textarea {
  width: 100%; font: inherit; color: var(--text);
  background: var(--bg); border: 1px solid var(--border);
  border-radius: 8px; padding: 10px 12px; margin-top: 4px;
}
input:focus, textarea:focus { outline: 3px solid var(--accent); outline-offset: 1px; }
footer { border-top: 1px solid var(--border); padding: 24px 0 40px; color: var(--muted); font-size: 0.875rem; }
.status { margin-top: 12px; font-weight: 600; }
`;

/* ------------------------------------------------------------------ */
/* Section renderers                                                   */
/* ------------------------------------------------------------------ */

const heroSection = (p: Portfolio) => {
  const { profile } = p;
  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const photo = profile.photoUrl
    ? `<img class="photo" src="${esc(profile.photoUrl)}" alt="${esc(profile.photoAlt || `Portrait of ${profile.name}`)}">`
    : `<div class="photo-fallback" aria-hidden="true">${esc(initials || '★')}</div>`;
  return `<header class="hero"><div class="wrap">
  <div class="hero-row">
    ${photo}
    <div class="hero-text">
      ${profile.openToWork ? '<span class="badge">✓ Open to internships & freelance</span>' : ''}
      <h1>${esc(profile.name) || 'Your Name'}</h1>
      <p class="tagline">${esc(profile.tagline)}</p>
      ${profile.location ? `<p class="meta">📍 ${esc(profile.location)}</p>` : ''}
      <div class="btn-row">
        ${
          profile.resumeUrl
            ? `<a class="btn btn-primary" href="${esc(safeUrl(profile.resumeUrl))}" target="_blank" rel="noopener">View my resume</a>`
            : ''
        }
        ${p.contact.email ? `<a class="btn btn-outline" href="mailto:${esc(p.contact.email)}">Get in touch</a>` : ''}
      </div>
    </div>
  </div>
</div></header>`;
};

const aboutSection = (p: Portfolio) => `
<section id="about" aria-labelledby="about-h">
  <div class="wrap">
    <p class="eyebrow">About</p>
    <h2 id="about-h">A little about me</h2>
    <p class="lede" style="margin-top:16px">${esc(p.about).replace(/\n{2,}/g, '</p><p class="lede" style="margin-top:16px">')}</p>
  </div>
</section>`;

const skillsSection = (p: Portfolio) => {
  const items = p.skills
    .filter((s) => s.name.trim())
    .map((s) => {
      const level = s.level ?? 0;
      const visual = level
        ? `<span class="dots" role="img" aria-label="Level ${level} of 5">${[1, 2, 3, 4, 5]
            .map((i) => `<span class="dot${i <= level ? ' on' : ''}"></span>`)
            .join('')}</span>`
        : '';
      return `<li class="skill"><span class="name">${esc(s.name)}</span>${visual}</li>`;
    })
    .join('');
  return `<section id="skills" aria-labelledby="skills-h">
  <div class="wrap">
    <p class="eyebrow">Skills</p>
    <h2 id="skills-h">What I work with</h2>
    <ul class="skills-list" style="list-style:none;margin-top:24px">${items}</ul>
  </div>
</section>`;
};

const projectCard = (pr: Portfolio['projects'][0]) => {
  const tools = pr.tools.map((t) => `<span class="tool">${esc(t)}</span>`).join('');
  const links = [
    pr.liveUrl
      ? `<a href="${esc(safeUrl(pr.liveUrl))}" target="_blank" rel="noopener">Live site ↗</a>`
      : '',
    pr.repoUrl
      ? `<a href="${esc(safeUrl(pr.repoUrl))}" target="_blank" rel="noopener">Code ↗</a>`
      : '',
  ]
    .filter(Boolean)
    .join('');
  return `<article class="card">
  ${pr.imageUrl ? `<img loading="lazy" src="${esc(pr.imageUrl)}" alt="${esc(pr.imageAlt || pr.title)}" style="margin-bottom:16px">` : ''}
  <h3>${esc(pr.title)}</h3>
  ${tools ? `<div class="tools">${tools}</div>` : ''}
  <p>${esc(pr.description)}</p>
  ${links ? `<div class="links">${links}</div>` : ''}
</article>`;
};

const projectsSection = (p: Portfolio) => `
<section id="projects" aria-labelledby="projects-h">
  <div class="wrap">
    <p class="eyebrow">Projects</p>
    <h2 id="projects-h">Things I've built</h2>
    <div class="cards cards-2" style="margin-top:24px">
      ${p.projects.filter((pr) => pr.title.trim()).map(projectCard).join('\n')}
    </div>
  </div>
</section>`;

const experienceSection = (p: Portfolio) => {
  const items = p.experience
    .filter((e) => e.title.trim())
    .map((e) => {
      const icon = EXPERIENCE_ICONS[e.type] ?? 'briefcase';
      const when = [e.start, e.end].filter(Boolean).join(' – ');
      const typeLabel =
        e.type === 'education'
          ? 'Education'
          : e.type === 'certification'
            ? 'Certification'
            : 'Work';
      return `<div class="xp">
  <p class="meta" style="margin-top:0">${icon === 'graduation' ? '🎓' : icon === 'badge' ? '🎖' : '💼'} ${typeLabel}${when ? ` · ${esc(when)}` : ''}</p>
  <h3 style="font-size:1.1rem">${esc(e.title)}</h3>
  <p class="sub" style="margin-bottom:8px">${esc(e.org)}</p>
  ${e.details ? `<p>${esc(e.details)}</p>` : ''}
</div>`;
    })
    .join('');
  return `<section id="experience" aria-labelledby="exp-h">
  <div class="wrap">
    <p class="eyebrow">Experience &amp; Education</p>
    <h2 id="exp-h">My path so far</h2>
    <div style="margin-top:24px">${items}</div>
  </div>
</section>`;
};

const contactSection = (p: Portfolio) => {
  const links = p.contact.links
    .filter((l) => l.label.trim() && l.url.trim())
    .map(
      (l) =>
        `<a class="btn btn-outline" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${esc(l.label)}</a>`
    )
    .join('');
  const form = p.contact.email
    ? p.contact.formspreeId
      ? `<form class="contact-form" style="margin-top:24px" action="https://formspree.io/f/${esc(p.contact.formspreeId)}" method="POST">
      <div><label for="cf-name">Your name<input id="cf-name" name="name" type="text" autocomplete="name" required></label></div>
      <div><label for="cf-email">Your email<input id="cf-email" name="email" type="email" autocomplete="email" required></label></div>
      <div><label for="cf-msg">Message<textarea id="cf-msg" name="message" rows="4" required></textarea></label></div>
      <button class="btn btn-primary" type="submit">Send message</button>
      <p class="status" role="status" hidden></p>
    </form>`
      : `<p style="margin-top:16px"><a class="btn btn-primary" href="mailto:${esc(p.contact.email)}">Email me at ${esc(p.contact.email)}</a></p>`
    : '';
  return `<section id="contact" aria-labelledby="contact-h">
  <div class="wrap">
    <p class="eyebrow">Contact</p>
    <h2 id="contact-h">Let's work together</h2>
    ${links ? `<div class="contact-links">${links}</div>` : ''}
    ${form}
  </div>
</section>`;
};

const SECTION_RENDERERS: Record<string, (p: Portfolio) => string> = {
  about: aboutSection,
  skills: skillsSection,
  projects: projectsSection,
  experience: experienceSection,
  contact: contactSection,
};

/* ------------------------------------------------------------------ */
/* Full-page generator (used for live preview AND the ZIP export)      */
/* ------------------------------------------------------------------ */

export const generateSiteHtml = (p: Portfolio, options?: { selfContained?: boolean }): string => {
  const dark = p.settings.theme === 'dark';
  const accent = /^#[0-9a-fA-F]{6}$/.test(p.settings.accentColor)
    ? p.settings.accentColor
    : '#0e7490';

  const navLinks = ['about', 'skills', 'projects', 'experience', 'contact']
    .filter((id) => !p.settings.hiddenSections.includes(id as never))
    .map(
      (id) =>
        `<a class="link" href="#${id}" data-nav>${id === 'experience' ? 'Experience' : id[0].toUpperCase() + id.slice(1)}</a>`
    )
    .join('');

  const body = heroSection(p) + p.settings.sectionOrder
    .filter((id) => !p.settings.hiddenSections.includes(id))
    .map((id) => SECTION_RENDERERS[id]?.(p) ?? '')
    .join('\n');

  const title = p.profile.name
    ? `${p.profile.name} — ${p.profile.tagline || 'Portfolio'}`
    : 'My Portfolio';

  const formScript = p.contact.formspreeId
    ? `<script>
  // AJAX submit to Formspree so visitors get inline feedback
  document.querySelectorAll('form.contact-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.status');
      status.hidden = true;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (res.ok) { form.reset(); status.textContent = 'Thanks! Your message was sent.'; }
          else { status.textContent = 'Something went wrong — please email me directly.'; }
          status.hidden = false;
        })
        .catch(function () {
          status.textContent = 'Network error — please email me directly.';
          status.hidden = false;
        });
    });
  });
</script>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.profile.tagline || `${p.profile.name}'s portfolio`)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Poppins:wght@600;700&display=swap" rel="stylesheet">
<style>${css(accent, dark)}</style>
</head>
<body>
<nav aria-label="Main">
  <div class="wrap">
    <a class="brand" href="#top">${esc(p.profile.name || 'Portfolio')}</a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">☰</button>
    <div class="nav-links" id="nav-links">${navLinks}</div>
  </div>
</nav>
<main id="top">
${body}
</main>
<footer>
  <div class="wrap">© ${new Date().getFullYear()} ${esc(p.profile.name || 'Portfolio')} · Built with FolioFirst</div>
</footer>
<script>
  (function () {
    var btn = document.querySelector('.nav-toggle');
    var links = document.getElementById('nav-links');
    if (!btn || !links) return;
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.addEventListener('click', function (e) {
      if (e.target.matches('a')) {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  })();
</script>
${formScript}
</body>
</html>`;
};
