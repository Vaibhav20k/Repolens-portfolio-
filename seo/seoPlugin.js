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
        <h3>${esc(p.name)}: ${esc(p.type)}</h3>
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
    ...d.projects.map((p) => `- ${p.github ? `[${p.name}](${p.github.replace(/\.git$/, '')})` : p.name}: ${p.type}. ${p.overview}`),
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
    },
  }
}
