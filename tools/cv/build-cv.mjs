/*
 * Gera o currículo a partir de tools/cv/cv-data.mjs:
 *   - cv.html                                       versão interativa (PT + EN, tema, fotografia)
 *   - assets/cv/Jorge_Lourenco_Sumbane_CV_PT.pdf    versão para recrutamento (ATS), português
 *   - assets/cv/Jorge_Lourenco_Sumbane_CV_EN.pdf    versão para recrutamento (ATS), inglês
 *
 * Requisitos: Node 22+ e Google Chrome (ou Edge). Uso, na raiz do portfólio:
 *     node tools/cv/build-cv.mjs
 */
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as CV from './cv-data.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const LANGS = ['pt', 'en'];
const PDF = {
    pt: 'assets/cv/Jorge_Lourenco_Sumbane_CV_PT.pdf',
    en: 'assets/cv/Jorge_Lourenco_Sumbane_CV_EN.pdf'
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const T = (v, lang) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang] : v);
const L = (lang) => CV.labels[lang];

/* ==========================================================
   1. Versão interativa (cv.html)
   ========================================================== */
const index = readFileSync(join(ROOT, 'index.html'), 'utf8');
const sprite = index.match(/<svg width="0" height="0"[\s\S]*?<\/svg>\n/)[0].trim();

const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

function webDoc(lang) {
    const p = CV.person;
    const l = L(lang);
    const id = (name) => `${name}-${lang}`;

    const contacts = [
        [icon('i-pin'), esc(T(p.location, lang)), null],
        [icon('i-mail'), esc(p.email), `mailto:${p.email}`],
        [icon('i-phone'), esc(p.phone), p.phoneHref],
        [icon('i-linkedin'), 'LinkedIn', p.linkedin],
        [icon('i-github'), 'GitHub', p.github],
        [icon('i-globe'), esc(l.portfolio), p.portfolio]
    ].map(([ic, text, href]) => href
        ? `<li><a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${ic}<span>${text}</span></a></li>`
        : `<li><span class="cv-contact-static">${ic}<span>${text}</span></span></li>`).join('\n                        ');

    const education = CV.education.map((e) => `
                        <article class="cv-item">
                            <h3>${esc(T(e.degree, lang))}</h3>
                            <p class="cv-meta">${esc(e.school)} · ${esc(e.place)}</p>
                            <p class="cv-meta cv-period">${esc(T(e.period, lang))}</p>
                            ${e.points ? `<ul class="cv-points">${T(e.points, lang).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
                        </article>`).join('');

    const academic = `
                        <section class="cv-section" aria-labelledby="${id('acad')}">
                            <h2 id="${id('acad')}">${esc(l.academic)}</h2>
                            <ul class="cv-points cv-points-standalone">
${CV.academic[lang].map((x) => `                                <li>${esc(x)}</li>`).join('\n')}
                            </ul>
                        </section>`;

    const objective = `
                        <section class="cv-section" aria-labelledby="${id('obj')}">
                            <h2 id="${id('obj')}">${esc(l.objective)}</h2>
                            <p class="cv-summary">${esc(T(CV.objective, lang))}</p>
                        </section>`;

    const interests = `
                        <section class="cv-section" aria-labelledby="${id('inter')}">
                            <h2 id="${id('inter')}">${esc(l.interests)}</h2>
                            <ul class="cv-chips">${CV.technicalInterests[lang].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
                        </section>`;

    const skills = CV.skills.map((g) => `
                        <div class="cv-skill-group">
                            <h3>${esc(T(g.group, lang))}</h3>
                            <ul class="cv-chips">${T(g.items, lang).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
                        </div>`).join('');

    const courses = `
                        <section class="cv-section" aria-labelledby="${id('courses')}">
                            <h2 id="${id('courses')}">${esc(l.courses)}</h2>
                            <ul class="cv-list">${CV.courses.map((c) => {
                                const by = [T(c.issuer, lang), c.period ? T(c.period, lang) : ''].filter(Boolean).join(' · ');
                                const cert = c.cert ? `<a class="cv-cert" href="${esc(c.cert)}" target="_blank" rel="noopener noreferrer">${esc(l.viewCert)}</a>` : '';
                                return `<li><strong>${esc(T(c.name, lang))}</strong><span>${esc(T(c.topic, lang))}</span><span>${esc(by)}</span>${cert}</li>`;
                            }).join('')}</ul>
                        </section>`;

    const selfLearning = `
                        <section class="cv-section" aria-labelledby="${id('self')}">
                            <h2 id="${id('self')}">${esc(l.selfLearning)}</h2>
                            <ul class="cv-list">${CV.selfLearning[lang].map((x) => `<li><strong>${esc(x.name)}</strong><span>${esc(x.detail)}</span></li>`).join('')}</ul>
                        </section>`;

    const languages = `
                        <section class="cv-section" aria-labelledby="${id('lang')}">
                            <h2 id="${id('lang')}">${esc(l.languages)}</h2>
                            <ul class="cv-list-inline">${CV.languages.map((x) => `<li><strong>${esc(T(x.name, lang))}</strong><span>${esc(T(x.level, lang))}</span></li>`).join('')}</ul>
                        </section>`;

    const soft = `
                        <section class="cv-section" aria-labelledby="${id('soft')}">
                            <h2 id="${id('soft')}">${esc(l.softSkills)}</h2>
                            <ul class="cv-chips cv-chips-soft">${CV.softSkills[lang].map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
                        </section>`;

    const references = `
                        <section class="cv-section" aria-labelledby="${id('ref')}">
                            <h2 id="${id('ref')}">${esc(l.references)}</h2>
                            <p class="cv-references">${esc(T(CV.references, lang))}</p>
                        </section>`;

    return `
            <article class="cv-doc" data-cv-lang="${lang}" lang="${lang}" data-no-i18n>
                <header class="cv-hero">
                    <img class="cv-photo" src="${p.photo}" alt="${lang === 'pt' ? 'Fotografia de' : 'Photo of'} ${esc(p.name)}" width="400" height="600">
                    <div class="cv-id">
                        <h1 class="cv-name">${esc(p.name)}</h1>
                        <p class="cv-role">${esc(T(p.title, lang))}</p>
                        <p class="cv-tagline">${esc(T(p.tagline, lang))}</p>
                        <ul class="cv-contacts" aria-label="${esc(l.contact)}">
                        ${contacts}
                        </ul>
                    </div>
                </header>

                <div class="cv-grid">
                    <div class="cv-main">
                        <section class="cv-section" aria-labelledby="${id('sum')}">
                            <h2 id="${id('sum')}">${esc(l.summary)}</h2>
                            <p class="cv-summary">${esc(T(CV.summary, lang))}</p>
                        </section>

                        <section class="cv-section" aria-labelledby="${id('edu')}">
                            <h2 id="${id('edu')}">${esc(l.education)}</h2>
${education}
                        </section>
${academic}
${objective}
${interests}
                    </div>

                    <aside class="cv-side">
                        <section class="cv-section" aria-labelledby="${id('skills')}">
                            <h2 id="${id('skills')}">${esc(l.skills)}</h2>
${skills}
                        </section>
${courses}
${selfLearning}
${languages}
${soft}
${references}
                    </aside>
                </div>

                <div class="cv-portfolio-cta">
                    <a class="btn btn-primary" href="${esc(p.portfolio)}" target="_blank" rel="noopener noreferrer">
                        ${icon('i-globe')}
                        ${esc(l.portfolioCta)}
                    </a>
                </div>
            </article>`;
}

const p = CV.person;
const webHtml = `<!DOCTYPE html>
<!-- Gerado por tools/cv/build-cv.mjs a partir de tools/cv/cv-data.mjs. Não editar à mão. -->
<html lang="pt" data-title-en="CV — ${esc(p.name)} | ${esc(p.title.en)}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CV — ${esc(p.name)} | ${esc(p.title.pt)}</title>
    <meta name="description" content="Currículo de ${esc(p.name)}, ${esc(p.title.pt.toLowerCase())} em Maputo, Moçambique. Formação em Informática de Sistemas no ISCIM. Competências em PHP, Laravel, MySQL, JavaScript e Java.">
    <meta name="author" content="${esc(p.name)}">
    <meta name="theme-color" content="#1e3a8a">
    <link rel="canonical" href="${CV.SITE}cv.html">
    <link rel="alternate" hreflang="pt" href="${CV.SITE}cv.html">
    <link rel="alternate" hreflang="en" href="${CV.SITE}cv.html?lang=en">
    <meta property="og:type" content="profile">
    <meta property="og:title" content="CV — ${esc(p.name)}">
    <meta property="og:description" content="${esc(p.title.pt)} · Maputo, Moçambique">
    <meta property="og:url" content="${CV.SITE}cv.html">
    <meta property="og:image" content="${CV.SITE}assets/img/og-image.jpg">
    <link rel="icon" type="image/svg+xml" href="favicon.svg">
    <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
    <link rel="manifest" href="site.webmanifest">
    <script>
        (function () {
            var d = document.documentElement, t = null;
            try { t = localStorage.getItem('theme'); } catch (e) {}
            if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            d.setAttribute('data-theme', t);
        })();
    </script>
    <link rel="preload" href="assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="assets/css/cv.css">
<!--PRINT_FIT-->
</head>
<body class="cv-page">

    ${sprite}

    <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>

    <div class="cv-toolbar">
        <div class="cv-toolbar-inner">
            <a class="btn btn-ghost btn-sm cv-back" href="index.html">
                <svg class="icon icon-flip" aria-hidden="true"><use href="#i-arrow"/></svg>
                <span>Voltar ao portfólio</span>
            </a>
            <div class="cv-toolbar-actions">
                <button class="lang-btn" id="langToggle" type="button" aria-label="Alternar idioma" title="English / Português">
                    <svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg>
                    <span id="langLabel">EN</span>
                </button>
                <button class="icon-btn" id="themeToggle" type="button" aria-label="Alternar tema claro/escuro">
                    <svg class="icon icon-moon" aria-hidden="true"><use href="#i-moon"/></svg>
                    <svg class="icon icon-sun" aria-hidden="true"><use href="#i-sun"/></svg>
                </button>
                <button class="btn btn-ghost btn-sm" id="printBtn" type="button" title="Imprime esta página (o tema escuro não é impresso)">
                    <svg class="icon" aria-hidden="true"><use href="#i-file"/></svg>
                    <span>Imprimir</span>
                </button>
                <a class="btn btn-primary btn-sm" id="cvDownload" href="${PDF.pt}" download data-pdf-pt="${PDF.pt}" data-pdf-en="${PDF.en}">
                    <svg class="icon" aria-hidden="true"><use href="#i-download"/></svg>
                    <span>Descarregar PDF</span>
                </a>
            </div>
        </div>
    </div>

    <main class="cv-wrap" id="conteudo">
${LANGS.map(webDoc).join('\n')}
    </main>

    <div class="cv-toast" id="cvToast" role="status" aria-live="polite"></div>

    <script src="assets/js/i18n.js" defer></script>
    <script src="assets/js/page.js" defer></script>
    <script>
        /* Só mostra os avisos. A língua, o tema, a impressão e o PDF são tratados
           por i18n.js e page.js (não registar aqui cliques que alterem o estado,
           senão o tema muda duas vezes e o idioma do endereço perde-se). */
        (function () {
            var root = document.documentElement;
            var langBtn = document.getElementById('langToggle');
            var themeBtn = document.getElementById('themeToggle');
            var toast = document.getElementById('cvToast');
            var toastTimer = null;

            var messages = {
                pt: { langChanged: 'Idioma alterado para português.', themeLight: 'Tema claro ativado.', themeDark: 'Tema escuro ativado.' },
                en: { langChanged: 'Language switched to English.', themeLight: 'Light theme enabled.', themeDark: 'Dark theme enabled.' }
            };

            function showToast(text) {
                if (!toast) return;
                toast.textContent = text;
                toast.classList.add('is-visible');
                clearTimeout(toastTimer);
                toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
            }

            // o aviso lê o estado depois de i18n.js / page.js reagirem ao mesmo clique
            var after = function (fn) { return function () { setTimeout(fn, 0); }; };
            var msg = function () { return messages[root.lang === 'en' ? 'en' : 'pt']; };

            langBtn && langBtn.addEventListener('click', after(function () {
                showToast(msg().langChanged);
            }));
            themeBtn && themeBtn.addEventListener('click', after(function () {
                showToast(root.getAttribute('data-theme') === 'dark' ? msg().themeDark : msg().themeLight);
            }));
        })();
    </script>
</body>
</html>
`;
// a escala de impressão (uma página A4) é calculada mais abaixo, com o Chrome
writeFileSync(join(ROOT, 'cv.html'), webHtml.replace('<!--PRINT_FIT-->\n', ''));

/* ==========================================================
   2. Versão para recrutamento (ATS) → PDF
   ========================================================== */
/* margens da página do PDF (mm): vertical e horizontal */
const PAGE_MARGIN = { v: 12, h: 14 };
const fontUrl = (f) => pathToFileURL(join(ROOT, 'assets', 'fonts', f)).href;

function atsHtml(lang) {
    const l = L(lang);
    const contactLine1 = [T(p.location, lang), p.email, p.phone].join(' | ');
    const linkLine = [
        `LinkedIn: <a href="${p.linkedin}">${esc(short(p.linkedin))}</a>`,
        `GitHub: <a href="${p.github}">${esc(short(p.github))}</a>`
    ].join(' | ');

    return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<title>${esc(p.name)} — CV (${lang.toUpperCase()})</title>
<meta name="author" content="${esc(p.name)}">
<meta name="description" content="${esc(T(p.title, lang))}">
<style>
    @font-face { font-family: "Inter"; font-weight: 400 600; src: url("${fontUrl('inter-latin.woff2')}") format("woff2"); }
    @font-face { font-family: "Plus Jakarta Sans"; font-weight: 600 800; src: url("${fontUrl('plus-jakarta-sans-latin.woff2')}") format("woff2"); }
    @page { size: A4; margin: ${PAGE_MARGIN.v}mm ${PAGE_MARGIN.h}mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: "Inter", Arial, Helvetica, sans-serif; font-size: 9.4pt; line-height: 1.42; color: #1f2937; background: #fff; }
    a { color: #1d4ed8; text-decoration: none; white-space: nowrap; }
    header { display: flex; align-items: center; gap: 12pt; padding-bottom: 6pt; border-bottom: 1.6pt solid #1e3a8a; margin-bottom: 8pt; }
    .photo { flex: none; width: 24mm; height: 30mm; object-fit: cover; object-position: center top; border-radius: 2mm; }
    .id { min-width: 0; }
    h1 { font-family: "Plus Jakarta Sans", Arial, sans-serif; font-size: 20pt; font-weight: 800; color: #111827; letter-spacing: -.2pt; line-height: 1.1; }
    .role { font-family: "Plus Jakarta Sans", Arial, sans-serif; font-size: 11pt; font-weight: 700; color: #1e3a8a; margin: 2pt 0 2pt; }
    .tagline { font-size: 9.2pt; font-weight: 600; color: #1e3a8a; margin: 0 0 4pt; }
    .contact { font-size: 8.6pt; color: #374151; }
    section { margin-top: 7pt; }
    h2 { font-family: "Plus Jakarta Sans", Arial, sans-serif; font-size: 9.4pt; font-weight: 800; text-transform: uppercase; letter-spacing: .8pt;
         color: #1e3a8a; padding-bottom: 1.5pt; border-bottom: .6pt solid #d1d5db; margin-bottom: 4pt; break-after: avoid; }
    h3 { font-size: 9.8pt; font-weight: 600; color: #111827; }
    .entry { margin-bottom: 5pt; break-inside: avoid; }
    .entry p { margin-top: 1pt; }
    .meta { color: #4b5563; font-size: 8.8pt; }
    ul { margin: 2pt 0 0 13pt; }
    li { margin-bottom: .8pt; }
    .skills p { margin-bottom: 1.5pt; }
    .refs { font-style: italic; color: #4b5563; font-size: 8.8pt; }
    strong { font-weight: 600; color: #111827; }
    /* no papel não deve parecer um link */
    a.cert { color: inherit; text-decoration: none; }
    /* Largura útil do A4 (210mm - 2x16mm). O gerador ajusta o zoom e a altura
       deste bloco para o CV ocupar exatamente uma página (ver fitOnePage). */
    #cv { width: ${210 - 2 * PAGE_MARGIN.h}mm; display: flex; flex-direction: column; }
    #cv > * { flex: none; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; column-gap: 7mm; }
</style>
</head>
<body>
<main id="cv">
    <header>
        <img class="photo" src="${pathToFileURL(join(ROOT, p.photo)).href}" alt="${esc(lang === 'en' ? `Photo of ${p.name}` : `Fotografia de ${p.name}`)}">
        <div class="id">
            <h1>${esc(p.name)}</h1>
            <p class="role">${esc(T(p.title, lang))}</p>
            <p class="tagline">${esc(T(p.tagline, lang))}</p>
            <p class="contact">${esc(contactLine1)}</p>
            <p class="contact">${linkLine}</p>
        </div>
    </header>

    <section>
        <h2>${esc(l.summary)}</h2>
        <p>${esc(T(CV.summary, lang))}</p>
    </section>

    <section>
        <h2>${esc(l.skills)}</h2>
${CV.skills.map((g) => `        <p><strong>${esc(T(g.group, lang))}:</strong> ${esc(T(g.items, lang).join(', '))}</p>`).join('\n')}
    </section>

    <section>
        <h2>${esc(l.education)}</h2>
${CV.education.filter((e) => e.pdf).map((e) => `        <div class="entry">
            <h3>${esc(T(e.degree, lang))}</h3>
            <p class="meta">${esc(e.school)}, ${esc(e.place)} | ${esc(T(e.period, lang))}</p>
            ${e.points ? `<ul>${T(e.points, lang).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        </div>`).join('\n')}
    </section>

    <section>
        <h2>${esc(l.academic)}</h2>
        <ul>${CV.academic[lang].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </section>

    <section>
        <h2>${esc(l.objective)}</h2>
        <p>${esc(T(CV.objective, lang))}</p>
    </section>

    <section>
        <h2>${esc(l.interests)}</h2>
        <p>${CV.technicalInterests[lang].map(esc).join(' · ')}</p>
    </section>

    <div class="cols">
    <section>
        <h2>${esc(l.courses)}</h2>
        <ul>${CV.courses.map((c) => {
            const by = [T(c.issuer, lang), c.period ? T(c.period, lang) : ''].filter(Boolean).join(', ');
            const cert = c.cert ? ` — <a class="cert" href="${esc(CV.SITE + c.cert)}">${esc(l.viewCert)}</a>` : '';
            return `<li><strong>${esc(T(c.name, lang))}</strong> — ${esc(by)}${cert}</li>`;
        }).join('')}</ul>
    </section>

    <section>
        <h2>${esc(l.selfLearning)}</h2>
        <ul>${CV.selfLearning[lang].map((x) => `<li><strong>${esc(x.name)}</strong> — ${esc(x.detail)}</li>`).join('')}</ul>
    </section>
    </div>

    <section>
        <h2>${esc(l.languages)}</h2>
        <p>${CV.languages.map((x) => `${esc(T(x.name, lang))} — ${esc(T(x.level, lang))}`).join(' | ')}</p>
    </section>

    <section>
        <h2>${esc(l.softSkills)}</h2>
        <p>${CV.softSkills[lang].map(esc).join(' · ')}</p>
    </section>

    <section>
        <h2>${esc(l.references)}</h2>
        <p class="refs">${esc(T(CV.references, lang))}</p>
    </section>
</main>
</body>
</html>
`;
}

/* ----- impressão para PDF com o Chrome (protocolo DevTools) ----- */
const CHROME = process.env.CHROME_PATH || [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find((c) => existsSync(c));
if (!CHROME) { console.error('Chrome/Edge não encontrado. Defina CHROME_PATH.'); process.exit(1); }

/*
 * Ajusta o CV a exatamente uma página A4: procura a maior escala (zoom) em que
 * o conteúdo cabe na altura útil e depois distribui o espaço que sobra entre as
 * secções, para o texto cobrir a página toda. Com muito conteúdo o texto fica
 * um pouco menor; com pouco, um pouco maior (entre 70% e 130%).
 */
const fitOnePage = `(() => {
    const el = document.getElementById('cv');
    const MM = 96 / 25.4;
    const H = (297 - 2 * ${PAGE_MARGIN.v} - 1.5) * MM;   // altura útil, com folga para arredondamentos
    const W = (210 - 2 * ${PAGE_MARGIN.h}) * MM;
    const set = (z) => { el.style.zoom = z; el.style.width = (W / z) + 'px'; el.style.minHeight = ''; };
    const height = () => el.getBoundingClientRect().height;
    let lo = 0.7, hi = 1.3;
    set(hi);
    if (height() <= H) lo = hi;
    else for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; set(m); if (height() <= H) lo = m; else hi = m; }
    set(lo);
    // getBoundingClientRect já devolve a altura com zoom: converte para unidades internas
    const ratio = height() / el.offsetHeight;
    el.style.minHeight = (H / ratio) + 'px';
    el.style.justifyContent = 'space-between';
    return { zoom: lo, height: height() / MM };
})()`;

const tmp = mkdtempSync(join(tmpdir(), 'cv-build-'));
const PORT = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${join(tmp, 'profile')}`, '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
    let wsUrl;
    for (let i = 0; i < 80 && !wsUrl; i++) {
        try { wsUrl = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {}
        if (!wsUrl) await sleep(200);
    }
    if (!wsUrl) throw new Error('Não foi possível ligar ao Chrome.');
    const ws = new WebSocket(wsUrl);
    await new Promise((r) => ws.addEventListener('open', r));
    let id = 0;
    const pending = new Map();
    const waiters = [];
    ws.addEventListener('message', (e) => {
        const m = JSON.parse(e.data);
        if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
        else if (m.method === 'Page.loadEventFired') waiters.splice(0).forEach((w) => w());
    });
    const send = (method, params = {}) => new Promise((res, rej) => {
        const i = ++id;
        pending.set(i, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
        ws.send(JSON.stringify({ id: i, method, params }));
    });
    await send('Page.enable');
    mkdirSync(join(ROOT, 'assets', 'cv'), { recursive: true });

    for (const lang of LANGS) {
        const file = join(tmp, `cv-${lang}.html`);
        writeFileSync(file, atsHtml(lang));
        if (process.env.CV_KEEP_HTML) writeFileSync(join(process.env.CV_KEEP_HTML, `cv-ats-${lang}.html`), atsHtml(lang));
        const loaded = new Promise((r) => waiters.push(r));
        await send('Page.navigate', { url: pathToFileURL(file).href });
        await loaded;
        await send('Emulation.setEmulatedMedia', { media: 'print' });
        await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
        const fit = (await send('Runtime.evaluate', { expression: fitOnePage, returnByValue: true })).result.value;
        const pdfOptions = {
            paperWidth: 8.27, paperHeight: 11.69, preferCSSPageSize: true,
            printBackground: true, displayHeaderFooter: false,
            generateTaggedPDF: true, generateDocumentOutline: true
        };
        const { data } = await send('Page.printToPDF', pdfOptions);
        // confirma que não existe uma 2.ª página
        const extraPage = await send('Page.printToPDF', { ...pdfOptions, pageRanges: '2' }).then(() => true, () => false);
        if (extraPage) throw new Error(`${PDF[lang]}: o CV ocupa mais de uma página. Reduza o conteúdo em cv-data.mjs.`);
        writeFileSync(join(ROOT, PDF[lang]), Buffer.from(data, 'base64'));
        console.log(`${PDF[lang]} gerado (1 página, escala ${Math.round(fit.zoom * 100)}%)`);
    }

    /* ----- cv.html: escala de impressão para o botão "Imprimir" dar uma só página ----- */
    // procura, para cada língua, a maior escala em que a impressão não passa de uma página
    await send('Emulation.setEmulatedMedia', { media: '' });
    const printZoom = {};
    for (const lang of LANGS) {
        const loaded = new Promise((r) => waiters.push(r));
        await send('Page.navigate', { url: `${pathToFileURL(join(ROOT, 'cv.html')).href}?lang=${lang}` });
        await loaded;
        await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
        const onePage = async (z) => {
            await send('Runtime.evaluate', { expression: `(() => {
                let s = document.getElementById('cv-print-fit');
                if (!s) { s = document.createElement('style'); s.id = 'cv-print-fit'; document.head.append(s); }
                s.textContent = '@media print { .cv-doc { zoom: ${z}; } }';
            })()` });
            return send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, pageRanges: '2' }).then(() => false, () => true);
        };
        let lo = 0.5, hi = 1.3;
        if (await onePage(hi)) lo = hi;
        else for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (await onePage(m)) lo = m; else hi = m; }
        printZoom[lang] = Math.floor(lo * 1000) / 1000;
    }
    const printFit = `    <style id="cv-print-fit">
        /* Gerado: escala para a impressão ocupar exatamente uma página A4 */
        @media print {
${LANGS.map((l) => `            html[lang="${l}"] .cv-doc { zoom: ${printZoom[l]}; }`).join('\n')}
        }
    </style>
`;
    writeFileSync(join(ROOT, 'cv.html'), webHtml.replace('<!--PRINT_FIT-->\n', printFit));
    console.log(`cv.html gerado (impressão numa página: ${LANGS.map((l) => `${l.toUpperCase()} ${Math.round(printZoom[l] * 100)}%`).join(', ')})`);
    ws.close();
} finally {
    chrome.kill();
    await sleep(500);
    try { rmSync(tmp, { recursive: true, force: true }); } catch {}
}