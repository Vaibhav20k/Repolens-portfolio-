/**
 * SEO / GEO / AEO build plugin.
 *
 * Everything is generated from src/data/portfolioData.js so the site,
 * structured data, crawler HTML and llms.txt never drift apart:
 *  - JSON-LD graph (WebSite, ProfilePage, Person, projects ItemList, FAQPage)
 *  - static, semantic HTML inside #root for crawlers / AI bots that don't run JS
 *    (React replaces it on first render)
 *  - /llms.txt and /llms-full.txt for AI assistants
 *  - /sitemap.xml
 */
import { portfolioData as d } from '../src/data/portfolioData.js'

const SITE = d.siteUrl.replace(/\/$/, '')
const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const today = () => new Date().toISOString().slice(0, 10)
const awardTitle = (a) => a.split(' - ')[0]
const awardText = (a) => a.split(' - ').slice(1).join(' - ') || a

const sameAs = [d.contact.github, d.contact.linkedin, d.contact.instagram, 'https://vaibhav20k.github.io/blog/']

const knowsAbout = [
  'Machine Learning', 'Data Science', 'Deep Learning', 'Large Language Models',
  'Retrieval-Augmented Generation', 'Multi-Agent AI Systems', 'Graph Neural Networks',
  'Anomaly Detection', 'Real-Time Data Pipelines', 'MLOps',
  'Python', 'SQL', 'PyTorch', 'XGBoost', 'Scikit-Learn', 'LangChain', 'LangGraph',
  'FastAPI', 'Apache Kafka', 'Redis', 'PostgreSQL', 'Docker', 'React',
]

function jsonLd() {
  const person = {
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: d.fullName,
    givenName: 'Vaibhav',
    familyName: 'Kandpal',
    alternateName: [d.handle],
    url: `${SITE}/`,
    image: `${SITE}/og-image.png`,
    jobTitle: 'Machine Learning Engineer',
    description: d.summary,
    email: `mailto:${d.contact.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
    nationality: { '@type': 'Country', name: 'India' },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Dr. Akhilesh Das Gupta Institute of Professional Studies',
      alternateName: 'ADGIPS',
      address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
    },
    knowsAbout,
    knowsLanguage: ['en', 'hi'],
    award: d.achievements.map((a) => `${awardTitle(a)}: ${awardText(a)}`),
    sameAs,
  }

  const projects = {
    '@type': 'ItemList',
    '@id': `${SITE}/#projects`,
    name: `Projects by ${d.fullName}`,
    numberOfItems: d.projects.length,
    itemListElement: d.projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SoftwareSourceCode',
        name: p.name,
        description: p.overview,
        ...(p.github ? { codeRepository: p.github.replace(/\.git$/, '') } : {}),
        ...(p.live ? { url: p.live } : {}),
        programmingLanguage: p.techStack?.languages || [],
        keywords: p.tech.join(', '),
        author: { '@id': `${SITE}/#person` },
        ...(p.image ? { image: `${SITE}${p.image}` } : {}),
      },
    })),
  }

  const faq = {
    '@type': 'FAQPage',
    '@id': `${SITE}/#faq`,
    mainEntity: d.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: `${d.fullName} · Portfolio`,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE}/#profile`,
        url: `${SITE}/`,
        name: `${d.fullName}, Machine Learning Engineer`,
        isPartOf: { '@id': `${SITE}/#website` },
        mainEntity: { '@id': `${SITE}/#person` },
        about: { '@id': `${SITE}/#person` },
        dateModified: today(),
        hasPart: [{ '@id': `${SITE}/#projects` }, { '@id': `${SITE}/#faq` }],
      },
      person,
      projects,
      faq,
    ],
  }
}

const slug = (p) => String(p.id).toLowerCase()
const projectUrl = (p) => `${SITE}/projects/${slug(p)}/`
const clip = (t = '', n = 155) => (t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t)
const STACK_LABELS = { languages: 'Languages', frameworks: 'Frameworks', mlAi: 'ML / AI', databases: 'Data stores', devops: 'DevOps', tools: 'Tools' }

/** One standalone, crawlable page per project, so each can rank and be cited on its own. */
function projectPage(p) {
  const url = projectUrl(p)
  const title = `${p.name}: ${p.type} | ${d.fullName}`
  const desc = clip(p.overview)
  const image = p.image ? `${SITE}${p.image}` : `${SITE}/og-image.png`
  const code = p.github ? p.github.replace(/\.git$/, '') : ''
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${url}#project`,
        name: p.name,
        description: p.description || p.overview,
        url,
        ...(code ? { codeRepository: code } : {}),
        programmingLanguage: p.techStack?.languages || [],
        keywords: p.tech.join(', '),
        image,
        author: { '@type': 'Person', '@id': `${SITE}/#person`, name: d.fullName, url: `${SITE}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: d.fullName, item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: p.name, item: url },
        ],
      },
    ],
  }
  const stack = Object.entries(p.techStack || {})
    .filter(([, l]) => l?.length)
    .map(([k, l]) => `<li><strong>${esc(STACK_LABELS[k] || k)}:</strong> ${esc(l.join(', '))}</li>`)
    .join('')
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<link rel="canonical" href="${url}" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<meta property="og:type" content="article" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${esc(image)}" />
<meta name="twitter:card" content="summary_large_image" />
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{color-scheme:dark}
body{margin:0;background:#0b0a09;color:#f5f0e8;font:16px/1.65 system-ui,-apple-system,Segoe UI,sans-serif}
main{max-width:760px;margin:0 auto;padding:48px 20px 80px}
a{color:#c8f560}h1{font-size:clamp(2rem,6vw,3.2rem);line-height:1.05;margin:.2em 0 .1em;letter-spacing:-.03em}
.type{color:#bdb6a8;font-family:ui-monospace,monospace;font-size:.85rem;text-transform:uppercase;letter-spacing:.08em}
h2{margin-top:2rem;font-size:1.1rem;color:#c8f560}ul{padding-left:1.2rem}
.cta{display:inline-block;margin:.3rem .6rem .3rem 0;padding:.55rem .95rem;border:1px solid #c8f560;border-radius:999px;text-decoration:none}
.cta.primary{background:#c8f560;color:#0b0a09;font-weight:600}
</style>
</head>
<body>
<main>
<p><a href="/">← ${esc(d.fullName)}</a></p>
<p class="type">${esc(p.type)}</p>
<h1>${esc(p.name)}</h1>
<p>${esc(p.overview)}</p>
<p>${[code && `<a class="cta primary" href="${esc(code)}">Source on GitHub</a>`, p.live && `<a class="cta" href="${esc(p.live)}">Live demo</a>`, `<a class="cta" href="/">Full portfolio</a>`].filter(Boolean).join('')}</p>
${p.description ? `<h2>What it is</h2><p>${esc(p.description)}</p>` : ''}
${p.problemSolves ? `<h2>Problem it solves</h2><p>${esc(p.problemSolves)}</p>` : ''}
${p.architecture ? `<h2>Architecture</h2><p>${esc(p.architecture)}</p>` : ''}
${p.highlights?.length ? `<h2>Highlights</h2><ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
${stack ? `<h2>Tech stack</h2><ul>${stack}</ul>` : ''}
<h2>Built by</h2>
<p><a href="/">${esc(d.fullName)}</a>, ${esc(d.roles[0])}, ${esc(d.contact.location)}. <a href="mailto:${esc(d.contact.email)}">${esc(d.contact.email)}</a></p>
</main>
</body>
</html>
`
}

/** Semantic HTML for crawlers that don't execute JavaScript. */
function staticHtml() {
  const c = d.contact
  return `
<div class="prerender">
  <header>
    <p>Hello! I'm</p>
    <h1>${esc(d.fullName)}</h1>
    <p><strong>${esc(d.roles.join(' · '))}</strong></p>
    <p>${esc(d.summary)}</p>
    <nav aria-label="Main">
      <a href="#about">About</a> · <a href="#work">Work</a> · <a href="#faq">FAQ</a> · <a href="#contact">Contact</a> ·
      <a href="/resume.pdf">Résumé (PDF)</a> · <a href="https://vaibhav20k.github.io/blog/">Blog</a>
    </nav>
  </header>
  <main>
    <section id="about">
      <h2>About ${esc(d.fullName)}</h2>
      <p>${esc(d.about.paragraph)}</p>
      <h3>Education</h3>
      <ul>${d.education.map((e) => `<li>${esc(e.degree)}, ${esc(e.school)} (${esc(e.years)})</li>`).join('')}</ul>
      <h3>Experience</h3>
      <ul>${d.experience.map((e) => `<li><strong>${esc(e.role)}, ${esc(e.org)}</strong> (${esc(e.duration)}): ${esc(e.description)}</li>`).join('')}</ul>
      <h3>Awards</h3>
      <ul>${d.achievements.map((a) => `<li><strong>${esc(awardTitle(a))}</strong>: ${esc(awardText(a))}</li>`).join('')}</ul>
      <h3>Skills</h3>
      <ul>${Object.values(d.skills).map((l) => `<li>${esc(l.join(', '))}</li>`).join('')}</ul>
    </section>
    <section id="work">
      <h2>Projects</h2>
      ${d.projects.map((p) => `
      <article>
        <h3><a href="/projects/${slug(p)}/">${esc(p.name)}</a>: ${esc(p.type)}</h3>
        <p>${esc(p.overview)}</p>
        <p>${esc(p.problemSolves || '')}</p>
        <p>Tech: ${esc(p.tech.join(', '))}</p>
        <p>${[p.github && `<a href="${esc(p.github.replace(/\.git$/, ''))}">Source on GitHub</a>`, p.live && `<a href="${esc(p.live)}">Live demo</a>`].filter(Boolean).join(' · ')}</p>
      </article>`).join('')}
    </section>
    <section id="faq">
      <h2>Frequently asked questions</h2>
      ${d.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n      ')}
    </section>
    <section id="contact">
      <h2>Contact</h2>
      <p>Email: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
      <p><a href="${esc(c.github)}" rel="me">GitHub</a> · <a href="${esc(c.linkedin)}" rel="me">LinkedIn</a> · <a href="${esc(c.instagram)}" rel="me">Instagram</a></p>
      <p>Location: ${esc(c.location)}</p>
    </section>
  </main>
</div>`
}

function llmsTxt(full = false) {
  const c = d.contact
  const lines = [
    `# ${d.fullName}`,
    '',
    `> ${d.summary}`,
    '',
    `- Website: ${SITE}/`,
    `- Roles: ${d.roles.join(', ')}`,
    `- Location: ${c.location} (IST, UTC+5:30)`,
    `- Education: ${d.education.map((e) => `${e.degree}, ${e.school}, ${e.years}`).join('; ')}`,
    `- Email: ${c.email}`,
    `- GitHub: ${c.github}`,
    `- LinkedIn: ${c.linkedin}`,
    `- Résumé (PDF): ${SITE}/resume.pdf`,
    '',
    '## Awards',
    ...d.achievements.map((a) => `- ${awardTitle(a)}: ${awardText(a)}`),
    '',
    '## Experience',
    ...d.experience.map((e) => `- ${e.role}, ${e.org} (${e.duration}): ${e.description}`),
    '',
    '## Projects',
    ...d.projects.map((p) => `- [${p.name}](${projectUrl(p)}): ${p.type}. ${p.overview}${p.github ? ` Code: ${p.github.replace(/\.git$/, '')}` : ''}`),
    '',
    '## Skills',
    ...Object.entries(d.skills).map(([k, l]) => `- ${d.skillLabels?.[k] || k}: ${l.join(', ')}`),
    '',
    '## FAQ',
    ...d.faq.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ]
  if (full) {
    lines.push('## Project details', '')
    for (const p of d.projects) {
      lines.push(`### ${p.name}: ${p.type}`, '', p.description, '', `Problem: ${p.problemSolves}`, '', `Architecture: ${p.architecture}`, '')
      lines.push('Highlights:', ...p.highlights.map((h) => `- ${h}`), '', `Tech: ${p.tech.join(', ')}`)
      if (p.github) lines.push(`Code: ${p.github.replace(/\.git$/, '')}`)
      if (p.live) lines.push(`Live: ${p.live}`)
      lines.push('')
    }
  }
  return lines.join('\n') + '\n'
}

function sitemap() {
  const urls = [
    { loc: `${SITE}/`, priority: '1.0' },
    { loc: `${SITE}/resume.pdf`, priority: '0.8' },
    ...d.projects.map((p) => ({ loc: projectUrl(p), priority: '0.7' })),
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${today()}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`
}

export default function seoPlugin() {
  return {
    name: 'portfolio-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace('<!--SEO_JSONLD-->', `<script type="application/ld+json">${JSON.stringify(jsonLd())}</script>`)
          .replace('<!--SEO_STATIC-->', staticHtml())
          .replaceAll('%SITE_URL%', SITE)
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pm = req.url?.split('?')[0].match(/^\/projects\/([^/]+)\/?$/)
        const proj = pm && d.projects.find((p) => slug(p) === pm[1].toLowerCase())
        if (proj) { res.setHeader('Content-Type', 'text/html; charset=utf-8'); return res.end(projectPage(proj)) }
        const map = { '/llms.txt': () => llmsTxt(false), '/llms-full.txt': () => llmsTxt(true), '/sitemap.xml': sitemap }
        const fn = map[req.url?.split('?')[0]]
        if (!fn) return next()
        res.setHeader('Content-Type', req.url.endsWith('.xml') ? 'application/xml' : 'text/plain; charset=utf-8')
        res.end(fn())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(false) })
      this.emitFile({ type: 'asset', fileName: 'llms-full.txt', source: llmsTxt(true) })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
      for (const p of d.projects) this.emitFile({ type: 'asset', fileName: `projects/${slug(p)}/index.html`, source: projectPage(p) })
    },
  }
}
