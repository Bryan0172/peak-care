import { Link } from '../components/Link'
import Hero from '../components/Hero'
import ServiceCards from '../components/ServiceCards'
import NewsBlock from '../components/NewsBlock'
import LeadMagnet from '../components/LeadMagnet'
import ContactSection from '../components/ContactSection'
import { useSEO } from '../hooks/useSEO'
import { useLang } from '../context/LanguageContext'

// Homepage-Entitäts-Schema (GEO/SEO): PC-Home hatte KEIN JSON-LD → Google/KI verstanden die
// Entität schlecht. WebSite + LocalBusiness + Person + Kern-Services, areaServed BG + DACH. (02.07.)
const HOME_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://peak-care.com/#website',
      url: 'https://peak-care.com/',
      name: 'Peak Care',
      description: 'Technical property expertise and renovation in Bulgaria for international investors and owners.',
      publisher: { '@id': 'https://peak-care.com/#organization' },
    },
    {
      '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
      '@id': 'https://peak-care.com/#organization',
      name: 'Peak Care',
      url: 'https://peak-care.com/',
      email: 'peakcare@peak-care.com',
      telephone: '+359898436561',
      description: 'Independent technical property expertise and renovation in Bulgaria for international investors and owners: pre-purchase building inspection, technical property oversight, renovation and conversion, sound insulation, and moisture/mould remediation. Reports in German and English. Not a certified sworn appraiser — experience-based technical inspection, independent of sellers.',
      areaServed: [
        { '@type': 'Country', name: 'Bulgaria' },
        { '@type': 'Country', name: 'Germany' },
        { '@type': 'Country', name: 'Austria' },
        { '@type': 'Country', name: 'Switzerland' },
      ],
      founder: { '@id': 'https://peak-care.com/#andreas-donner' },
      knowsAbout: ['Pre-Purchase Building Inspection', 'Technical Property Oversight', 'Building Renovation', 'Moisture and Mould Remediation', 'Sound Insulation', 'Buying Property in Bulgaria'],
    },
    {
      '@type': 'Person',
      '@id': 'https://peak-care.com/#andreas-donner',
      name: 'Andreas Donner',
      jobTitle: 'Building Expert & Founder',
      worksFor: { '@id': 'https://peak-care.com/#organization' },
      knowsAbout: ['Building fabric', 'Renovation', 'Construction oversight', 'Moisture and mould', 'Property in Bulgaria'],
    },
    {
      '@type': 'Service',
      name: 'Pre-Purchase Building Inspection Bulgaria',
      serviceType: 'Pre-Purchase Building Inspection',
      provider: { '@id': 'https://peak-care.com/#organization' },
      areaServed: { '@type': 'Country', name: 'Bulgaria' },
      url: 'https://peak-care.com/bauinspektion-vor-dem-kauf-bulgarien',
    },
    {
      '@type': 'Service',
      name: 'Technical Property Oversight Bulgaria',
      serviceType: 'Technical Property Oversight',
      provider: { '@id': 'https://peak-care.com/#organization' },
      areaServed: { '@type': 'Country', name: 'Bulgaria' },
      url: 'https://peak-care.com/technische-immobilienueberwachung-bulgarien',
    },
    {
      '@type': 'Service',
      name: 'Renovation & Conversion Bulgaria',
      serviceType: 'Building Renovation',
      provider: { '@id': 'https://peak-care.com/#organization' },
      areaServed: { '@type': 'Country', name: 'Bulgaria' },
      url: 'https://peak-care.com/service/renovierung-umbau-ausbau-bulgarien',
    },
  ],
}

// 06.12.2026 (Andreas-Go im SEO-Chat): Wintereinstieg Feuchte/Schimmel direkt unter dem Hero.
// BG fuehrt auf die BG-Seite /ogled-muhal-vlaga/, weil der Sofort-Check nur DE/EN vorliegt.
const WINTER = {
  de: {
    label: 'Winter in Bulgarien',
    h: 'Feuchte Wände, Schimmel in den Ecken, nasser Keller?',
    p: 'In der Heizperiode zeigt sich, wo Feuchte im Haus sitzt. Mit dem kostenlosen Schimmel-Sofort-Check sehen Sie in wenigen Minuten, wie dringend es ist. Oder Sie schicken uns direkt Ihre Anfrage.',
    b1: 'Schimmel-Sofort-Check (kostenlos)', href1: '/schimmel-sofort-check/',
    b2: 'Anfrage senden',
  },
  en: {
    label: 'Winter in Bulgaria',
    h: 'Damp walls, mould in the corners, a wet basement?',
    p: 'The heating season shows where moisture sits in a building. Our free mould self-check (PDF, English and German) tells you in a few minutes how urgent it is. Or send us your enquiry directly.',
    b1: 'Free mould self-check', href1: '/schimmel-sofort-check/',
    b2: 'Send an enquiry',
  },
  bg: {
    label: 'Зима в България',
    h: 'Влажни стени, мухъл по ъглите, мокро мазе?',
    p: 'През отоплителния сезон се вижда къде в сградата има влага. Опишете ни какво виждате и ще ви кажем дали е нужен оглед на място.',
    b1: 'Оглед за мухъл и влага', href1: '/ogled-muhal-vlaga/',
    b2: 'Изпратете запитване',
  },
}

export default function Home() {
  const { t, lang } = useLang()
  const w = WINTER[lang] || WINTER.en

  const SEO_BY_LANG = {
    de: {
      title: 'Technische Immobilien-Expertise & Sanierung in Bulgarien | Peak Care',
      description: 'Peak Care: technische Immobilien-Expertise für Investoren und Eigentümer in Bulgarien — Bausubstanz-Begutachtung vor dem Kauf, Renovierung, Um- & Ausbau, technische Immobilienüberwachung. Schimmel, Feuchte und Schallschutz als Spezialgebiete.',
      canonical: 'https://peak-care.com/',
    },
    en: {
      title: 'Technical Property Expertise & Renovation in Bulgaria | Peak Care',
      description: 'Peak Care: technical property expertise for investors and owners in Bulgaria — pre-purchase building assessment, renovation, conversion and remote property oversight. Mold, moisture and sound insulation as specialties.',
      canonical: 'https://peak-care.com/',
    },
    bg: {
      title: 'Техническа експертиза и ремонт на имоти в България | Peak Care',
      description: 'Peak Care: техническа експертиза за инвеститори и собственици на имоти в България — оглед преди покупка, ремонт, надзор на дейности от разстояние. Плесен, влага и звукоизолация като специалности.',
      canonical: 'https://peak-care.com/bg/',
    },
  }

  useSEO({
    ...SEO_BY_LANG[lang] || SEO_BY_LANG.de,
    jsonLd: HOME_JSONLD,
    alternates: [
      // 26.08.2026: hreflang="de" entfernt (Andreas-Direktauftrag). Die Startseite ist
      // englisch (lang="en"); eine deutsche Fassung existiert nicht. /bg/ ist real und bleibt.
      // 03.09.2026 (SEO/GEO, REQ-E-2026-09-02-ESKALATION-...): /en/ war byte-nah identisch
      // mit / (defaultLang='en') und leitet jetzt per 301 auf / weiter - hreflang zeigt
      // deshalb direkt auf die Root, nicht mehr auf die (weiterleitende) /en/-Adresse.
      { hreflang: 'en', href: 'https://peak-care.com/' },
      { hreflang: 'bg', href: 'https://peak-care.com/bg/' },
      { hreflang: 'x-default', href: 'https://peak-care.com/' },
    ],
  })

  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 1a. Wintereinstieg Feuchte/Schimmel (06.12.2026) */}
      <section id="winter-feuchte" className="bg-teal-950 border-t border-teal-800/60 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
          <div className="flex-1 min-w-0">
            <p className="text-teal-300 text-xs font-semibold uppercase tracking-widest mb-2">{w.label}</p>
            <h2 className="text-white text-xl md:text-2xl font-bold leading-snug mb-2">{w.h}</h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">{w.p}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href={w.href1} className="flex items-center justify-center bg-teal-500 hover:bg-teal-400 text-white font-bold px-6 py-3 rounded-xl transition-colors text-center">
              {w.b1}
            </a>
            <a href="#kontakt" className="flex items-center justify-center bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-xl border border-white/15 transition-colors text-center">
              {w.b2}
            </a>
          </div>
        </div>
      </section>

      {/* 1b. Renovation Pillars strip */}
      <section className="bg-gray-900 border-y border-gray-800 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{t.pillars.item1Title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t.pillars.item1Text}</p>
              </div>
            </div>
            {/* Pillar 2 */}
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{t.pillars.item2Title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t.pillars.item2Text}</p>
              </div>
            </div>
            {/* Pillar 3 */}
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{t.pillars.item3Title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t.pillars.item3Text}</p>
                <a href="/service/renovierung-umbau-ausbau-bulgarien/" className="inline-block mt-2 text-xs text-teal-400 hover:text-teal-300 underline underline-offset-2">
                  {t.pillars.cta} →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services */}
      <ServiceCards />

      {/* 3. Selected Projects */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal-400 mb-3">
              {lang === 'en' ? 'Selected Projects' : lang === 'bg' ? 'Избрани проекти' : 'Ausgewählte Projekte'}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              {lang === 'en' ? 'Real cases. Documented results.' : lang === 'bg' ? 'Реални случаи. Документирани резултати.' : 'Echte Fälle. Dokumentierte Ergebnisse.'}
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              {lang === 'en' ? 'Each project is different. The approach is always the same: identify the real cause, define the right fix, and control the execution until the result is stable.' : lang === 'bg' ? 'Всеки проект е различен. Подходът остава един и същ: да се установи истинската причина, да се определи правилното решение и да се контролира изпълнението до постигане на стабилен резултат.' : 'Jedes Projekt ist anders. Die Vorgehensweise bleibt gleich: Ursache erkennen, die richtige Lösung definieren und die Umsetzung bis zu einem stabilen Ergebnis kontrollieren.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Case 1 — Sofia */}
            <div className="bg-gray-900 border border-teal-800/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">Sofia</span>
                <span className="text-xs text-gray-500">{lang === 'en' ? 'Apartment' : lang === 'bg' ? 'Апартамент' : 'Wohnung'}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-3">
                {lang === 'en' ? 'Mold returning despite repeated treatments' : lang === 'bg' ? 'Мухъл, който се връща въпреки повторни третирания' : 'Schimmel trotz wiederholter Behandlung'}
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Situation' : lang === 'bg' ? 'Изходна ситуация' : 'Ausgangslage'}</span><br />
                  {lang === 'en' ? 'Ground-floor apartment in an older building in Sofia. Bedroom with limited ventilation.' : lang === 'bg' ? 'Апартамент на партерен етаж в по-стара сграда в София. Спалня с ограничено проветряване.' : 'Erdgeschosswohnung in einem Altbau in Sofia. Schlafzimmer mit eingeschränkter Belüftung.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'bg' ? 'Проблем' : 'Problem'}</span><br />
                  {lang === 'en' ? 'The mold kept coming back. Several treatments had been done — each time it looked fixed, but only temporarily. Health symptoms started to appear. The real cause had never been addressed.' : lang === 'bg' ? 'Мухълът се връщаше. Бяха направени няколко третирания – всеки път изглеждаше отстранен, но само временно. Появиха се здравословни оплаквания. Истинската причина никога не е била отстранена.' : 'Der Schimmel kam immer wieder. Mehrere Behandlungen wurden durchgeführt — jedes Mal schien es behoben, aber nur vorübergehend. Gesundheitliche Beschwerden traten auf. Die eigentliche Ursache wurde nie angegangen.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'What changed' : lang === 'bg' ? 'Какво се промени' : 'Was sich geändert hat'}</span><br />
                  {lang === 'en' ? 'We stopped treating the surface. Instead, we identified the actual source — moisture combined with structural weak points — and rebuilt the affected areas accordingly.' : lang === 'bg' ? 'Спряхме да третираме повърхността. Вместо това установихме действителния източник – влага в съчетание със строителни слабости – и възстановихме засегнатите зони съответно.' : 'Wir haben aufgehört, die Oberfläche zu behandeln. Stattdessen haben wir die eigentliche Quelle identifiziert — Feuchtigkeit kombiniert mit strukturellen Schwachstellen — und die betroffenen Bereiche neu aufgebaut.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Result' : lang === 'bg' ? 'Резултат' : 'Ergebnis'}</span><br />
                  {lang === 'en' ? 'No visible recurrence after remediation. Stable indoor climate. For the first time, the problem was addressed at its source — not covered.' : lang === 'bg' ? 'Без видимо връщане след саниране. Стабилен микроклимат. За първи път проблемът е решен при източника – а не прикрит.' : 'Keine sichtbare Rückkehr nach der Sanierung. Stabiles Raumklima. Zum ersten Mal wurde das Problem an der Ursache behandelt — nicht überdeckt.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Mold Removal' : lang === 'bg' ? 'Отстраняване на мухъл' : 'Schimmelbeseitigung'}</span>
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Root Cause Fix' : lang === 'bg' ? 'Отстраняване на причината' : 'Ursachenbehandlung'}</span>
              </div>
            </div>

            {/* Case 2 — Bansko */}
            <div className="bg-gray-900 border border-teal-800/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">Bansko</span>
                <span className="text-xs text-gray-500">{lang === 'en' ? 'Holiday Property' : lang === 'bg' ? 'Ваканционен имот' : 'Ferienimmobilie'}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-3">
                {lang === 'en' ? 'Property losing value due to hidden structural issues' : lang === 'bg' ? 'Имот, губещ стойност заради скрити строителни проблеми' : 'Wertverlust durch versteckte Baumängel'}
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Situation' : lang === 'bg' ? 'Изходна ситуация' : 'Ausgangslage'}</span><br />
                  {lang === 'en' ? 'Holiday apartment in Bansko, unused for several years.' : lang === 'bg' ? 'Ваканционен апартамент в Банско, необитаван в продължение на няколко години.' : 'Ferienwohnung in Bansko, seit mehreren Jahren ungenutzt.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'bg' ? 'Проблем' : 'Problem'}</span><br />
                  {lang === 'en' ? 'Outdated surfaces were obvious — but the bigger issue was hidden: wear, inefficiencies, and structural weaknesses that made the property unattractive for rental.' : lang === 'bg' ? 'Остарелите повърхности бяха очевидни – но по-големият проблем беше скрит: износване, неефективност и строителни слабости, които правеха имота непривлекателен за отдаване под наем.' : 'Veraltete Oberflächen waren offensichtlich — das größere Problem war jedoch verborgen: Verschleiß, Ineffizienzen und strukturelle Schwächen, die die Immobilie unattraktiv für die Vermietung machten.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'What changed' : lang === 'bg' ? 'Какво се промени' : 'Was sich geändert hat'}</span><br />
                  {lang === 'en' ? 'We didn\'t just renovate visually. We reworked the apartment from a usability and longevity perspective — layout, materials, and functional details.' : lang === 'bg' ? 'Не го обновихме само визуално. Преработихме апартамента от гледна точка на използваемост и дълготрайност – разпределение, материали и функционални детайли.' : 'Wir haben nicht nur optisch renoviert. Wir haben die Wohnung aus der Perspektive von Nutzbarkeit und Langlebigkeit überarbeitet — Grundriss, Materialien und funktionale Details.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Result' : lang === 'bg' ? 'Резултат' : 'Ergebnis'}</span><br />
                  {lang === 'en' ? 'Significantly higher rental appeal. Stronger pricing potential. A property that works again — not just looks better.' : lang === 'bg' ? 'Значително по-висока привлекателност за наем. По-добър ценови потенциал. Имот, който отново функционира – а не просто изглежда по-добре.' : 'Deutlich höhere Vermietungsattraktivität. Stärkeres Preispotenzial. Eine Immobilie, die wieder funktioniert — nicht nur besser aussieht.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Renovation' : lang === 'bg' ? 'Реновиране' : 'Renovierung'}</span>
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Rental Value' : lang === 'bg' ? 'Наемна стойност' : 'Vermietungswert'}</span>
              </div>
            </div>

            {/* Case 3 — Bulgaria */}
            <div className="bg-gray-900 border border-teal-800/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">{lang === 'en' ? 'Rural Bulgaria' : lang === 'bg' ? 'Селски район в България' : 'Ländliches Bulgarien'}</span>
                <span className="text-xs text-gray-500">{lang === 'en' ? 'Single-Family House' : lang === 'bg' ? 'Еднофамилна къща' : 'Einfamilienhaus'}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-3">
                {lang === 'en' ? 'Moisture damaging the building from inside' : lang === 'bg' ? 'Влага, която разрушава сградата отвътре' : 'Feuchtigkeit beschädigt Gebäude von innen'}
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Situation' : lang === 'bg' ? 'Изходна ситуация' : 'Ausgangslage'}</span><br />
                  {lang === 'en' ? 'Older single-family house without modern sealing systems.' : lang === 'bg' ? 'По-стара еднофамилна къща без съвременни хидроизолационни системи.' : 'Älteres Einfamilienhaus ohne moderne Abdichtungssysteme.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'bg' ? 'Проблем' : 'Problem'}</span><br />
                  {lang === 'en' ? 'Moisture rising through multiple walls. Damaged plaster, persistent damp air, declining living quality. This was not a cosmetic issue — it was structural.' : lang === 'bg' ? 'Влага, издигаща се през няколко стени. Повредена мазилка, постоянно влажен въздух, намаляващо качество на живот. Това не беше козметичен проблем – той беше конструктивен.' : 'Feuchtigkeit stieg durch mehrere Wände auf. Beschädigter Putz, anhaltend feuchte Luft, sinkende Wohnqualität. Das war kein kosmetisches Problem — es war strukturell.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'What changed' : lang === 'bg' ? 'Какво се промени' : 'Was sich geändert hat'}</span><br />
                  {lang === 'en' ? 'We identified the exact source of moisture and implemented proper sealing solutions before restoring affected areas.' : lang === 'bg' ? 'Установихме точния източник на влагата и приложихме подходящи хидроизолационни решения, преди да възстановим засегнатите зони.' : 'Wir haben die genaue Feuchtigkeitsquelle identifiziert und ordentliche Abdichtungslösungen umgesetzt, bevor wir die betroffenen Bereiche wiederhergestellt haben.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Result' : lang === 'bg' ? 'Резултат' : 'Ergebnis'}</span><br />
                  {lang === 'en' ? 'Dry walls. Stable indoor conditions. Long-term protection of the building — not temporary repair.' : lang === 'bg' ? 'Сухи стени. Стабилни условия в помещенията. Дългосрочна защита на сградата – а не временен ремонт.' : 'Trockene Wände. Stabile Innenbedingungen. Langfristiger Schutz des Gebäudes — keine vorübergehende Reparatur.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Waterproofing' : lang === 'bg' ? 'Хидроизолация' : 'Abdichtung'}</span>
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Structural Fix' : lang === 'bg' ? 'Конструктивно саниране' : 'Strukturelle Sanierung'}</span>
              </div>
            </div>

            {/* Case 4 — Burgas */}
            <div className="bg-gray-900 border border-teal-800/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">Burgas</span>
                <span className="text-xs text-gray-500">{lang === 'en' ? 'Apartment' : lang === 'bg' ? 'Апартамент' : 'Wohnung'}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-3">
                {lang === 'en' ? 'Constant noise affecting daily life' : lang === 'bg' ? 'Постоянен шум, който засяга ежедневието' : 'Dauerlärm beeinträchtigt den Alltag'}
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Situation' : lang === 'bg' ? 'Изходна ситуация' : 'Ausgangslage'}</span><br />
                  {lang === 'en' ? 'Apartment located directly on a high-traffic road in Burgas.' : lang === 'bg' ? 'Апартамент, разположен директно на натоварен път в Бургас.' : 'Wohnung direkt an einer stark befahrenen Straße in Burgas.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'bg' ? 'Проблем' : 'Problem'}</span><br />
                  {lang === 'en' ? 'Continuous noise — especially at night and during work hours. Home office almost impossible.' : lang === 'bg' ? 'Непрекъснат шум – особено през нощта и в работно време. Работа от вкъщи – почти невъзможна.' : 'Dauerhafter Lärm — besonders nachts und während der Arbeitszeiten. Homeoffice nahezu unmöglich.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'What changed' : lang === 'bg' ? 'Какво се промени' : 'Was sich geändert hat'}</span><br />
                  {lang === 'en' ? 'We developed a targeted sound protection solution — combining wall and window adjustments to reduce external noise effectively.' : lang === 'bg' ? 'Разработихме целенасочено решение за шумоизолация – комбинация от корекции по стени и прозорци за ефективно намаляване на външния шум.' : 'Wir haben eine gezielte Schallschutzlösung entwickelt — Kombination aus Wand- und Fensteranpassungen zur effektiven Reduzierung des Außenlärms.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Result' : lang === 'bg' ? 'Резултат' : 'Ergebnis'}</span><br />
                  {lang === 'en' ? 'Noticeably quieter environment. Usable living and working space again. Significant improvement in quality of life.' : lang === 'bg' ? 'Осезаемо по-тиха среда. Отново използваемо място за живот и работа. Значително подобрение на качеството на живот.' : 'Spürbar ruhigere Umgebung. Wieder nutzbarer Wohn- und Arbeitsraum. Deutliche Verbesserung der Lebensqualität.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Sound Protection' : lang === 'bg' ? 'Шумоизолация' : 'Schallschutz'}</span>
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Home Office' : lang === 'bg' ? 'Работа от вкъщи' : 'Homeoffice'}</span>
              </div>
            </div>

            {/* Case 5 — Varna */}
            <div className="bg-gray-900 border border-teal-800/30 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">Varna</span>
                <span className="text-xs text-gray-500">{lang === 'en' ? 'Rental Property' : lang === 'bg' ? 'Наемен имот' : 'Mietobjekt'}</span>
              </div>
              <h3 className="text-white font-bold text-base mb-3">
                {lang === 'en' ? 'Property not usable due to multiple issues' : lang === 'bg' ? 'Имот, негоден за ползване заради множество проблеми' : 'Wohnung wegen mehrerer Mängel nicht nutzbar'}
              </h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Situation' : lang === 'bg' ? 'Изходна ситуация' : 'Ausgangslage'}</span><br />
                  {lang === 'en' ? 'Rental apartment in Varna, vacant for a longer period.' : lang === 'bg' ? 'Наемен апартамент във Варна, необитаван за по-дълъг период.' : 'Mietwohnung in Varna, über einen längeren Zeitraum leer stehend.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'bg' ? 'Проблем' : 'Problem'}</span><br />
                  {lang === 'en' ? 'Combination of moisture, mold, and general deterioration. The apartment was not rentable in its condition.' : lang === 'bg' ? 'Комбинация от влага, мухъл и общо влошено състояние. Апартаментът не можеше да се отдава под наем в това състояние.' : 'Kombination aus Feuchtigkeit, Schimmel und allgemeinem Verfall. Die Wohnung war in ihrem Zustand nicht vermietbar.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'What changed' : lang === 'bg' ? 'Какво се промени' : 'Was sich geändert hat'}</span><br />
                  {lang === 'en' ? 'We approached the project as a system — removing root causes of moisture, eliminating mold, and fully restoring the property.' : lang === 'bg' ? 'Подходихме към проекта като към система – отстраняване на причините за влагата, премахване на мухъла и пълно възстановяване на имота.' : 'Wir haben das Projekt als System angegangen — Beseitigung der Feuchtigkeitsursachen, Schimmelentfernung und vollständige Wiederherstellung der Immobilie.'}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-300">{lang === 'en' ? 'Result' : lang === 'bg' ? 'Резултат' : 'Ergebnis'}</span><br />
                  {lang === 'en' ? 'Fully functional, rentable apartment. Improved property value and long-term usability restored.' : lang === 'bg' ? 'Напълно функциониращ апартамент, подходящ за наем. Подобрена стойност на имота и възстановена дългосрочна използваемост.' : 'Voll funktionsfähige, vermietbare Wohnung. Verbesserter Immobilienwert und langfristige Nutzbarkeit wiederhergestellt.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Full Restoration' : lang === 'bg' ? 'Цялостно възстановяване' : 'Vollsanierung'}</span>
                <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-md">{lang === 'en' ? 'Rental Ready' : lang === 'bg' ? 'Готов за отдаване' : 'Vermietungsbereit'}</span>
              </div>
            </div>

          </div>
          <div className="text-center mt-10">
            <p className="text-gray-400 text-sm max-w-2xl mx-auto">
              {lang === 'en' ? 'If your property has a recurring moisture, mold, renovation, noise or value-risk problem, we can assess the situation and define a practical solution path.' : lang === 'bg' ? 'Ако във Вашия имот има повтарящ се проблем с влага, мухъл, реновиране, шум или риск за стойността, можем да оценим ситуацията и да определим практичен път към решение.' : 'Wenn Ihre Immobilie ein wiederkehrendes Feuchtigkeits-, Schimmel-, Sanierungs-, Schallschutz- oder Wertverlustproblem hat, prüfen wir die Situation und entwickeln einen praktikablen Lösungsweg.'}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Stats */}
      <section className="py-14 bg-teal-600">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: 'DE · EN · BG', label: t.stats.objects },
              { value: '25+', label: t.stats.years },
              { value: '1:1', label: t.stats.satisfaction },
              { value: 'Video', label: t.stats.response },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-extrabold text-white mb-1">{s.value}</div>
                <div className="text-teal-100 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Blog / News */}
      <NewsBlock />

      {/* 7. Lead Magnet – email list builder */}
      <LeadMagnet />

      {/* 8. Contact */}
      <ContactSection />
    </>
  )
}
