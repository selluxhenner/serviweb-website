import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import FAQ from '../components/FAQ'
import { serviceSchema } from '../lib/seo'
import { LOCATIONS, SEO_PAGE, type LocationData, type LandingSection } from '../data/locations'

// Template for the regional pages and /seo-ostschweiz. Content lives in
// src/data/locations.ts. No scroll-reveal animation: the content is in the
// prerendered HTML and visible at once.

const Arrow = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
)

const SERVICES = [
  { label: 'Webdesign und Website-Entwicklung', to: '/leistungen#website' },
  { label: 'App-Entwicklung für iOS und Android', to: '/leistungen#app' },
  { label: 'SEO und lokale Auffindbarkeit', to: '/seo-ostschweiz' },
  { label: 'Fotografie für Website und Social Media', to: '/leistungen#fotografie' },
]

/** "in der Ostschweiz", "in Wil", "im Thurgau", "im Toggenburg". */
const inRegion = (city: string) =>
  city === 'Ostschweiz' ? 'in der Ostschweiz' : city === 'Wil' ? 'in Wil' : `im ${city}`

function Section({ s }: { s: LandingSection }) {
  const ListTag = s.ordered ? 'ol' : 'ul'
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-4" style={{ color: '#1E3A8A' }}>{s.heading}</h2>
      {s.paragraphs.map((p) => (
        <p key={p} className="text-base leading-relaxed mb-4" style={{ color: '#475569' }}>{p}</p>
      ))}
      {s.list && (
        <ListTag className={`space-y-2.5 mb-4 pl-5 ${s.ordered ? 'list-decimal' : 'list-disc'}`} style={{ color: '#0F172A' }}>
          {s.list.map((item) => (
            <li key={item} className="text-base leading-relaxed pl-1">{item}</li>
          ))}
        </ListTag>
      )}
      {s.link && (
        <Link to={s.link.to} className="inline-block text-sm font-semibold underline underline-offset-4" style={{ color: '#2563EB' }}>
          {s.link.label}
        </Link>
      )}
    </div>
  )
}

export default function LocationPage({ data }: { data: LocationData }) {
  const regions = LOCATIONS.filter((l) => l.slug !== data.slug)
  const services = SERVICES.filter((s) => s.to !== data.slug)
  const isSeoPage = data.slug === SEO_PAGE.slug

  return (
    <PageLayout>
      <SEO
        title={data.title}
        description={data.metaDescription}
        canonical={data.slug}
        keywords={data.keywords}
        breadcrumbs={[{ name: data.crumb, url: data.slug }]}
        faq={data.faq}
        jsonLd={[
          serviceSchema({
            name: data.crumb,
            serviceType: data.serviceType,
            description: data.lead,
            url: data.slug,
            areaServed: data.areaServed,
          }),
        ]}
      />

      <Breadcrumbs items={[{ name: data.crumb, url: data.slug }]} />

      {/* ── Hero: H1 + the direct answer ──────────────────────────────── */}
      <section className="relative pt-10 pb-16 md:pt-14 md:pb-20" style={{ background: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1] mb-6" style={{ color: '#1E3A8A' }}>{data.h1}</h1>
            <p className="text-lg md:text-xl leading-relaxed mb-5" style={{ color: '#0F172A' }}>{data.lead}</p>
            {data.intro.map((p) => (
              <p key={p} className="text-base leading-relaxed mb-4" style={{ color: '#475569' }}>{p}</p>
            ))}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/kontakt"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-base font-bold text-white cursor-pointer"
                style={{ background: '#2563EB', boxShadow: '0 4px 20px rgba(37,99,235,0.3)' }}>
                Kostenloses Erstgespräch <Arrow />
              </Link>
              <Link to="/projekte"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-base font-bold cursor-pointer"
                style={{ border: '1px solid #CBD5E1', background: '#FFFFFF', color: '#1E3A8A' }}>
                Projekte ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Towns served ──────────────────────────────────────────────── */}
      <section className="relative py-14 md:py-16" style={{ background: '#F1F5F9' }}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 lg:gap-14 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-4" style={{ color: '#1E3A8A' }}>{data.townsHeading}</h2>
            <p className="text-base leading-relaxed" style={{ color: '#475569' }}>{data.townsText}</p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:pt-2" role="list" aria-label="Orte">
            {data.towns.map((n) => (
              <li key={n} className="px-3 py-1.5 rounded-lg text-sm font-medium"
                style={{ background: '#FFFFFF', border: '1px solid #CBD5E1', color: '#1E3A8A' }}>{n}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Page-specific content ─────────────────────────────────────── */}
      <section className="relative py-16 md:py-24" style={{ background: '#FFFFFF' }}>
        <div className="max-w-3xl mx-auto px-6 space-y-14">
          {data.sections.map((s) => <Section key={s.heading} s={s} />)}
        </div>
      </section>

      {/* ── References ────────────────────────────────────────────────── */}
      {data.references && data.references.length > 0 && (
        <section className="relative py-16 md:py-20" style={{ background: '#F1F5F9' }}>
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-3" style={{ color: '#1E3A8A' }}>{data.referencesHeading}</h2>
            {data.referencesIntro && (
              <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: '#475569' }}>{data.referencesIntro}</p>
            )}
            <ul className="divide-y rounded-2xl overflow-hidden" role="list"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderColor: '#E2E8F0' }}>
              {data.references.map((r) => (
                <li key={r.name} className="grid grid-cols-1 md:grid-cols-[14rem_1fr_auto] gap-1 md:gap-6 px-6 py-5" style={{ borderColor: '#E2E8F0' }}>
                  <div>
                    <p className="font-bold" style={{ color: '#1E3A8A' }}>{r.name}</p>
                    <p className="text-sm" style={{ color: '#64748B' }}>{r.place}</p>
                  </div>
                  <p className="text-sm leading-relaxed md:pt-0.5" style={{ color: '#0F172A' }}>{r.what}</p>
                  {r.href && (
                    <a href={r.href} target="_blank" rel="noopener noreferrer"
                      className="text-sm font-semibold underline underline-offset-4 md:pt-0.5" style={{ color: '#2563EB' }}>
                      {r.href.replace('https://', '')}
                    </a>
                  )}
                  {r.to && (
                    <Link to={r.to} className="text-sm font-semibold underline underline-offset-4 md:pt-0.5" style={{ color: '#2563EB' }}>
                      Projekt ansehen
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <Link to="/projekte" className="inline-block mt-6 text-sm font-semibold underline underline-offset-4" style={{ color: '#2563EB' }}>
              Alle Projekte und Showcase-Designs
            </Link>
          </div>
        </section>
      )}

      {/* ── Services + other regions ──────────────────────────────────── */}
      <section className="relative py-16 md:py-20" style={{ background: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <nav aria-label="Leistungen">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-5" style={{ color: '#1E3A8A' }}>
              {isSeoPage ? 'Weitere Leistungen' : `Leistungen für Betriebe ${inRegion(data.city)}`}
            </h2>
            <ul className="space-y-2" role="list">
              {services.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="text-base font-semibold underline underline-offset-4" style={{ color: '#2563EB' }}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Regionen">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-5" style={{ color: '#1E3A8A' }}>
              {isSeoPage ? 'Webdesign nach Region' : 'Weitere Regionen'}
            </h2>
            <ul className="space-y-3" role="list">
              {regions.map((o) => (
                <li key={o.slug}>
                  <Link to={o.slug} className="text-base font-semibold underline underline-offset-4" style={{ color: '#2563EB' }}>{o.crumb}</Link>
                  <p className="text-sm mt-0.5" style={{ color: '#64748B' }}>{o.teaser}</p>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <FAQ items={data.faq} title={data.faqTitle} />

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="relative py-20 md:py-24" style={{ background: '#FFFFFF' }}>
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4" style={{ color: '#1E3A8A' }}>
            {isSeoPage ? 'Wollen Sie wissen, wo Ihre Website heute steht?' : `Neue Website für Ihren Betrieb ${inRegion(data.city)}?`}
          </h2>
          <p className="mb-8 leading-relaxed" style={{ color: '#475569' }}>
            Das Erstgespräch mit Kevin Schmid ist kostenlos und unverbindlich. Antwort meist innerhalb von 24 Stunden.
          </p>
          <Link to="/kontakt"
            className="inline-flex items-center px-9 py-5 rounded-2xl text-base font-bold text-white cursor-pointer"
            style={{ background: '#2563EB', boxShadow: '0 6px 24px rgba(37,99,235,0.3)' }}>
            Kostenloses Erstgespräch
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
