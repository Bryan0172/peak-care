import { homePath } from '../utils/homePath'
import { useParams } from 'react-router-dom'
import { Link, withTrailingSlash } from '../components/Link'
import { Helmet } from 'react-helmet-async'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useLang } from '../context/LanguageContext'
import { getPostBySlug, listedPosts, isUnlisted } from '../data/posts'
import { useSEO } from '../hooks/useSEO'

function formatDate(dateStr, lang) {
  return new Date(dateStr).toLocaleDateString(
    lang === 'bg' ? 'bg-BG' : lang === 'en' ? 'en-GB' : 'de-DE',
    { day: '2-digit', month: 'long', year: 'numeric' }
  )
}

const categoryColors = {
  Schimmelschutz: 'bg-teal-100 text-teal-700',
  Gebäudeschutz: 'bg-blue-100 text-blue-700',
  Krisenvorsorge: 'bg-orange-100 text-orange-700',
}

const POST_IMAGES = {
  'waermeplanung-2026-heizung-feuchte': '/images/covers/waermeplanung-2026.jpg',
  'schimmel-im-winter-erkennen': 'https://images.unsplash.com/photo-1599619585752-c3edb42a414c?auto=format&fit=crop&w=1200&q=80',
  'feuchtigkeit-im-keller-beseitigen': 'https://images.unsplash.com/photo-1581578731-9cdff5a47e16?auto=format&fit=crop&w=1200&q=80',
  'krisensicheres-zuhause-fuer-familien': 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
  'schimmel-badezimmer-ursachen-loesungen': 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80',
  'wasservorrat-anlegen-krisenvorsorge': 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=80',
  'immobilien-bulgarien-kaufen-auslaender': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
  'blackout-vorbereitung-72-stunden': 'https://images.unsplash.com/photo-1497435334941-8c899a9bd771?auto=format&fit=crop&w=1200&q=80',
  'blackout-vorbereitung-zuhause-72-stunden': 'https://images.unsplash.com/photo-1497435334941-8c899a9bd771?auto=format&fit=crop&w=1200&q=80',
  'immobilien-bulgarien-kaufen-auslaender-leitfaden': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
  'wasservorrat-anlegen-krisenvorsorge-anleitung': 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=80',
  'blackout-preparation-home-72-hour-checklist': 'https://images.unsplash.com/photo-1497435334941-8c899a9bd771?auto=format&fit=crop&w=1200&q=80',
  'buying-property-bulgaria-foreigners-honest-guide': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
  'mold-bathroom-causes-permanent-solutions': 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80',
  'emergency-water-supply-crisis-preparedness-guide': 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=80',
}

export default function BlogPost() {
  const { slug } = useParams()
  const { lang, t } = useLang()
  const b = t.blog
  const post = getPostBySlug(slug)

  useSEO({
    // Suffix einmal normalisieren: einige Frontmatter-Titel enthalten "| Peak Care" bereits → sonst Dopplung.
    title: post ? `${post.title.replace(/\s*\|\s*Peak Care\s*$/i, '')} | Peak Care` : 'Ratgeber | Peak Care',
    description: post?.excerpt,
    canonical: `https://peak-care.com/blog/${slug}`,
    image: POST_IMAGES[slug],
    type: 'article',
    noindex: isUnlisted(post),
    // REQ-2026-07-29-WEB-HEALTH: 35 von 50 PC-Seiten ohne JSON-LD, praktisch der komplette
    // Blog (33 Beiträge) — hier einmal im Template statt 33x von Hand.
    jsonLd: post ? {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title.replace(/\s*\|\s*Peak Care\s*$/i, ''),
      description: post.excerpt,
      datePublished: post.date,
      inLanguage: post.lang === 'en' ? 'en' : 'de',
      author: { '@type': 'Organization', name: post.author || 'Peak Care Team' },
      publisher: { '@type': 'Organization', name: 'Peak Care', url: 'https://peak-care.com' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `https://peak-care.com/blog/${slug}` },
      ...(POST_IMAGES[slug] ? { image: POST_IMAGES[slug] } : {}),
    } : null,
  })

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{b.notFound}</h1>
        <Link to="/blog" className="btn-primary">{b.backToBlog}</Link>
      </div>
    )
  }

  // Weitere Artikel in der Sprache des Artikels (01.11.2026: keine deutschen Titel unter englischen Artikeln)
  const others = listedPosts.filter((p) => p.slug !== slug)
  const sameLangOthers = others.filter((p) => (p.lang || 'de') === (post.lang || 'de'))
  // Auswahl: gleiche Kategorie zuerst, je Artikel leicht rotiert, damit jeder Beitrag intern verlinkt wird
  // und nicht immer dieselben zwei Artikel erscheinen (SEO 12.11.2026, 4 statt 2 Verweise).
  const pool = sameLangOthers.length >= 4 ? sameLangOthers : (sameLangOthers.length >= 2 ? sameLangOthers : others)
  const relH = [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7)
  const relRot = (arr) => (arr.length ? [...arr.slice(relH % arr.length), ...arr.slice(0, relH % arr.length)] : arr)
  const related = [
    ...relRot(pool.filter((p) => p.category === post.category)),
    ...relRot(pool.filter((p) => p.category !== post.category)),
  ].slice(0, 4)
  const heroImg = POST_IMAGES[slug]

  // Feuchte- und Schimmel-Ratgeber fuehren direkt zu den passenden Leistungsseiten (15.12.2026)
  const isEnPost = post.lang === 'en'
  // Waermeplanung behandelt deutsches Recht, nicht Bulgarien: dort kein Kasten
  const isMoisturePost = !isUnlisted(post) && slug !== 'waermeplanung-2026-heizung-feuchte' && /schimmel|mold|feucht|damp/.test(slug)
  const moistureServices = isEnPost
    ? [
        { to: '/service/mold-removal-bansko', label: 'Mold Removal in Bansko' },
        { to: '/service/mold-removal-sofia', label: 'Mold Removal in Sofia' },
        { to: '/mould-damp-site-visit-bulgaria', label: 'Mold & Damp Site Visit' },
      ]
    : [
        { to: '/service/schimmelbeseitigung-bansko', label: 'Schimmelbeseitigung in Bansko' },
        { to: '/service/schimmelbeseitigung-sofia', label: 'Schimmelbeseitigung in Sofia' },
        { to: '/service/kellerabdichtung-bansko', label: 'Kellerabdichtung in Bansko' },
      ]

  return (
    <article className="min-h-screen bg-white">
      {/* <html lang> folgt der Frontmatter-Sprache des Posts, nicht dem globalen
          UI-Umschalter (P3 Web-Health-Restlücke) — sonst deklarieren englische
          Artikel weiterhin lang="de", wenn niemand den Umschalter berührt hat. */}
      {post.lang && <Helmet htmlAttributes={{ lang: post.lang }} />}
      {/* Hero image */}
      {heroImg && (
        <div className="relative h-64 md:h-80 overflow-hidden bg-gray-900">
          <img src={heroImg} alt={post.title} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-3xl mx-auto px-4 pb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-600'}`}>
                {post.category}
              </span>
              <span className="text-xs text-gray-400">{post.readingTime} {b.reading}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">{post.title}</h1>
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-8 flex items-center gap-2 flex-wrap">
          <Link to={homePath(lang)} className="hover:text-teal-600 transition-colors">{t.nav.home}</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-teal-600 transition-colors">{b.headline}</Link>
          <span>/</span>
          <span className="text-gray-600 truncate max-w-xs">{post.title}</span>
        </nav>

        {/* If no hero image, show title here */}
        {!heroImg && (
          <>
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[post.category] || 'bg-gray-100 text-gray-600'}`}>
                {post.category}
              </span>
              <span className="text-xs text-gray-400">{post.readingTime}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">{post.title}</h1>
          </>
        )}

        {/* Excerpt */}
        <p className="text-lg text-gray-500 mb-6 leading-relaxed border-l-4 border-teal-400 pl-4">
          {post.excerpt}
        </p>

        {/* Author */}
        <div className="flex items-center gap-3 pb-8 mb-8 border-b border-gray-100">
          <div className="w-9 h-9 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {post.author ? post.author[0] : 'P'}
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-800">{post.author || 'Peak Care Team'}</div>
            <div className="text-xs text-gray-400">{formatDate(post.date, lang)}</div>
          </div>
        </div>

        {isMoisturePost && (
          <aside className="mb-10 rounded-2xl border border-teal-200 bg-teal-50 p-6">
            <p className="font-bold text-gray-900 mb-3">
              {isEnPost ? 'Mold or damp in your property in Bulgaria?' : 'Schimmel oder Feuchte in Ihrer Immobilie in Bulgarien?'}
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-3">
              {moistureServices.map((s) => (
                <Link key={s.to} to={s.to} className="text-teal-700 font-semibold underline underline-offset-2 hover:text-teal-900">
                  {s.label} →
                </Link>
              ))}
            </div>
          </aside>
        )}

        {/* Content */}
        <div className="prose-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{ a: ({ node, href, children, ...rest }) => <a href={withTrailingSlash(href)} {...rest}>{children}</a> }}
          >{post.content}</ReactMarkdown>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gray-950 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-2">{b.ctaHeadline}</h3>
          <p className="text-gray-400 mb-5">{b.ctaSub}</p>
          <a href={homePath(lang, '#kontakt')} className="btn-primary">{b.ctaBtn}</a>
        </div>

        {/* Money-Page-Verlinkung (REFOCUS Cluster-Rebalancing): rankende Blog-Sichtbarkeit auf Hoch-Wert-Leistungen leiten */}
        <div className="mt-10 border border-gray-200 rounded-2xl p-6 bg-gray-50">
          <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
            {lang === 'en' ? 'Our services for property buyers & owners' : lang === 'bg' ? 'Нашите услуги за купувачи и собственици' : 'Unsere Leistungen für Käufer & Eigentümer'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { to: lang === 'en' ? '/pre-purchase-building-inspection-bulgaria' : '/bauinspektion-vor-dem-kauf-bulgarien', label: lang === 'en' ? 'Pre-Purchase Building Inspection' : lang === 'bg' ? 'Техническа проверка преди покупка' : 'Bauinspektion vor dem Kauf' },
              { to: lang === 'en' ? '/technical-property-oversight-bulgaria' : '/technische-immobilienueberwachung-bulgarien', label: lang === 'en' ? 'Technical Property Oversight' : lang === 'bg' ? 'Технически надзор на имоти' : 'Technische Immobilienüberwachung' },
              { to: '/service/renovierung-umbau-ausbau-bulgarien', label: lang === 'en' ? 'Renovation & Conversion (DE)' : lang === 'bg' ? 'Саниране и преустройство (DE)' : 'Renovierung & Umbau' },
            ].map((s) => (
              <Link key={s.to} to={s.to} className="block bg-white border border-gray-200 rounded-lg p-4 text-sm font-medium text-gray-800 hover:border-teal-500 hover:text-teal-600 transition-colors">
                {s.label} →
              </Link>
            ))}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-14">
            <h3 className="text-xl font-bold text-gray-900 mb-6">{b.related}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="card group p-5 flex gap-4 items-start hover:-translate-y-0.5 transition-transform"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                    <img
                      src={POST_IMAGES[p.slug] || 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=200&q=60'}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${categoryColors[p.category] || 'bg-gray-100 text-gray-600'}`}>
                      {p.category}
                    </span>
                    <h4 className="font-semibold text-gray-900 mt-1 text-sm group-hover:text-teal-600 transition-colors leading-snug">
                      {p.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
