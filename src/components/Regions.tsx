import { Link } from 'react-router-dom'
import { LOCATIONS, SEO_PAGE } from '../data/locations'

// Home page: keyword-anchored links to the regional pages and the SEO page.
// A plain list with one sentence each, so the link text carries the keyword
// ("Webdesign Wil", "Webdesign Thurgau") and the sentence says what is there.
export default function Regions() {
  const items = [...LOCATIONS, SEO_PAGE]
  return (
    <section className="relative py-20 md:py-24" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0' }} aria-labelledby="regionen-heading">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16">
        <div>
          <h2 id="regionen-heading" className="text-3xl md:text-4xl font-black tracking-tight leading-tight mb-4" style={{ color: '#1E3A8A' }}>
            Webdesign in Ihrer Region
          </h2>
          <p className="text-base leading-relaxed" style={{ color: '#475569' }}>
            Die meisten Kundenprojekte von Serviweb stehen in der Region Wil. Betreut werden Betriebe in der ganzen Ostschweiz,
            vor Ort oder per Video. Zu jeder Region gibt es eine eigene Seite mit Beispielen und Antworten.
          </p>
        </div>
        <ul className="divide-y" role="list" style={{ borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', borderColor: '#E2E8F0' }}>
          {items.map((l) => (
            <li key={l.slug} className="py-4" style={{ borderColor: '#E2E8F0' }}>
              <Link to={l.slug} className="text-lg font-bold underline underline-offset-4" style={{ color: '#2563EB' }}>
                {l.crumb}
              </Link>
              <p className="text-sm mt-1" style={{ color: '#64748B' }}>{l.teaser}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
