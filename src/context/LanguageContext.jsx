import { createContext, useContext, useEffect, useState } from 'react'
import { translations, defaultLang } from '../i18n/translations'
import { getPostBySlug } from '../data/posts'
import { getZipperPage } from '../data/zipperPages'

const LanguageContext = createContext(null)

// Routen-Sprache-Fix (REQ-2026-07-19-PC-SPRACHROUTING-BUG): ohne diese Zuordnung
// initialisiert der Context immer mit defaultLang ('de'), auch auf einer explizit
// englischsprachigen URL — Googlebot/Erstbesucher sahen dort deutschen Content, im
// Rohcode UND nach Hydration. Bewusst scope-begrenzt auf die belegten Seitenpaare
// (kein generisches URL->Sprache-System, Andreas-Go 19.07.).
const EN_ROUTE_PATHS = [
  '/pre-purchase-building-inspection-bulgaria',
  '/technical-property-oversight-bulgaria',
  '/service/building-management-bulgaria',
  // W2 PC-3 Landeseite (13.10.2026), EN-Haelfte des BG/EN-Paars
  '/mould-damp-site-visit-bulgaria',
  // Legionellen-Landingpage (31.10.2026), EN-Fassung
  '/legionella-water-hygiene-hotels-bulgaria',
  // Privacy Policy EN (01.11.2026)
  '/privacy-policy',
]

// W2 PC-3 Landeseite (13.10.2026): erste eigenstaendige BG-Unterseite. Gleiche
// Scope-Disziplin wie oben (nur das bekannte Seitenpaar), sonst fiele /ogled-muhal-vlaga
// auf defaultLang zurueck und lieferte englischen Rahmen um bulgarischen Text.
const BG_ROUTE_PATHS = [
  '/ogled-muhal-vlaga',
  // Legionellen-Landingpage (31.10.2026), BG-Fassung
  '/legionela-vodna-higiena-hoteli-bulgaria',
  // Politika za poveritelnost BG (01.11.2026)
  '/politika-za-poveritelnost',
]

// REQ-2026-08-25-PC-UND-PCAI-ANTWORTEN-…-DUPLIKATE: same bug class as EN_ROUTE_PATHS
// above, missing half — the German-slug counterpart of each pair above was never added
// here, so it fell through to defaultLang ('en') and rendered byte-identical to its
// English twin (same title, lang="en" under a German URL, both self-canonical). Fixed
// symmetrically, same scope discipline as the 19.07. fix (exact known page pairs only).
const DE_ROUTE_PATHS = [
  '/bauinspektion-vor-dem-kauf-bulgarien',
  '/technische-immobilienueberwachung-bulgarien',
  '/service/hausverwaltung-bulgarien',
  // REQ-2026-09-28-WEB-HEALTH ⑧-Nachtrag (01.10., SEO/GEO): /datenschutz ist eine
  // einzige, german-only Seite (useSEO, kein useLang()-Aufruf, keine EN-Fassung) —
  // fiel damit auf defaultLang ('en') zurueck wie die Blog-Posts ohne lang-Frontmatter.
  '/datenschutz',
  // REQ-2026-10-12-WEB-HEALTH-ROUTING-AN-SEO-PAKET-16-10 (2): Lead-Magnet ist german-only
  // (Titel/Texte DE), lieferte aber lang="en" aus — gleiche Fehlerklasse wie /datenschutz.
  '/schimmel-sofort-check',
  // Impressum ist eine rein deutschsprachige Rechtsseite (01.11.2026): sonst lang="en" um deutschen Text.
  '/impressum',
  // Legionellen-Landingpage (30.10.2026): vorerst german-only, sonst lang="en" wie /datenschutz.
  '/legionellen-wasserhygiene-hotel-bulgarien',
]

// A186-SEO (29.07., Andreas-Go): /en und /bg sind jetzt echte, eigenständig indexierte
// Homepage-Varianten (vorher: self-canonical zur deutschen Startseite, siehe
// pc-en-bg-canonical-fix.md). Scope bewusst auf genau diese zwei Pfade begrenzt.
const LANG_ROUTE_PREFIXES = { '/en': 'en', '/bg': 'bg' }

// REQ-2026-08-19-PC-49-URLS-...: same bug, wider surface. The 19.07. fix above only
// covered two static landing-page paths — every /blog/:slug post carrying its own
// `lang: en` frontmatter (11 posts) still fell through to defaultLang here, so
// Googlebot/the Puppeteer prerender saw a German nav/footer/CTA block wrapped around
// English article text. Blog posts already declare their language in frontmatter;
// read it instead of hardcoding another static list.
const BLOG_POST_PATH = /^\/blog\/([^/]+)$/

// REQ-2026-09-28-WEB-HEALTH (11 aufeinanderfolgende Läufe geflaggt, ⑧): dieselbe
// Bug-Klasse ein drittes Mal — /service/:slug (ZipperPage) trägt pro Eintrag ein
// eigenes `lang`-Feld in zipperPages.js, das hier nie abgefragt wurde. ZipperPage.jsx
// versucht es zusätzlich über react-helmet-async zu setzen, das laut App.jsx-Kommentar
// für <html lang> nachweislich unzuverlässig ist — die einzige verlässliche Zuweisung
// ist der synchrone HtmlLang-Effect in App.jsx, und der liest ausschließlich diesen
// Context. Ohne diesen Fall fielen alle 5 deutschen Zipper-Seiten (u. a.
// schimmelbeseitigung-bansko, kellerabdichtung-bansko) auf defaultLang ('en') zurück.
const ZIPPER_PATH = /^\/service\/([^/]+)$/

function initialLang() {
  if (typeof window === 'undefined') return defaultLang
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  if (EN_ROUTE_PATHS.includes(path)) return 'en'
  if (DE_ROUTE_PATHS.includes(path)) return 'de'
  if (BG_ROUTE_PATHS.includes(path)) return 'bg'
  if (LANG_ROUTE_PREFIXES[path]) return LANG_ROUTE_PREFIXES[path]
  // Startseite: zuvor gewaehlte Sprache Deutsch ueberlebt das Neuladen (Sitzung); sonst EN wie bisher.
  if (path === '/') {
    try {
      if (window.sessionStorage.getItem('pc_lang') === 'de') return 'de'
    } catch (e) { /* privat/blockiert */ }
  }
  const blogMatch = path.match(BLOG_POST_PATH)
  if (blogMatch) {
    const post = getPostBySlug(blogMatch[1])
    // A643-SEO 09.10.2026 (Web-Health 09.10.): bisher nur 'en' abgefragt, die 16 DE-Posts
    // fielen auf defaultLang ('en') zurueck -> englische Navigation/Fusszeile im Prerender.
    if (post?.lang) return post.lang
  }
  const zipperMatch = path.match(ZIPPER_PATH)
  if (zipperMatch) {
    const page = getZipperPage(zipperMatch[1])
    if (page?.lang) return page.lang
  }
  return defaultLang
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)
  // 06.12.2026 (Andreas-Go, DE-Einstieg): aktuelle Sprache fuer die Sitzung merken, auch wenn sie
  // aus der Adresse kommt (z. B. deutsche Leistungsseite). Sonst landet "Startseite"/"Kontakt" (Link auf /,
  // volles Neuladen) auf EN. Prerender oeffnet je Route eine neue Seite, / bleibt dort EN.
  useEffect(() => {
    try { window.sessionStorage.setItem('pc_lang', lang) } catch (e) { /* privat/blockiert */ }
  }, [lang])
  const t = translations[lang]
  // E-books always shown in EN when BG is selected (books not available in Bulgarian)
  const tBooks = lang === 'bg' ? translations['en'] : t
  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tBooks }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
