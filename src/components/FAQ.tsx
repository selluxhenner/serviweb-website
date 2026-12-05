import { Link } from 'react-router-dom'
import type { Faq } from '../lib/seo'

/**
 * FAQ list built on native <details>. Every answer is in the prerendered HTML,
 * open or closed, so Google and AI answer engines can read and quote all of
 * them. Pair with faq={...} on <SEO /> for the matching FAQPage JSON-LD.
 */
export default function FAQ({
  items,
  title = 'Häufige Fragen',
  eyebrow,
}: {
  items: Faq[]
  title?: string
  eyebrow?: string
}) {
  return (
    <section className="relative py-20 md:py-28" style={{ background: '#F1F5F9' }} aria-label="Häufige Fragen">
      <div className="relative max-w-3xl mx-auto px-6">
        {eyebrow && (
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#64748B' }}>{eyebrow}</p>
        )}
        <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight mb-10" style={{ color: '#1E3A8A' }}>{title}</h2>

        <div className="space-y-3">
          {items.map((f, i) => (
            <details
              key={f.question}
              open={i === 0}
              className="group rounded-2xl overflow-hidden"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}
            >
              <summary className="flex items-center justify-between gap-4 text-left px-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-bold" style={{ color: '#1E3A8A' }}>{f.question}</h3>
                <svg
                  className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                  style={{ color: '#2563EB' }}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{f.answer}</p>
                {f.link && (
                  <Link to={f.link.to} className="inline-block mt-3 text-sm font-semibold underline underline-offset-4" style={{ color: '#2563EB' }}>
                    {f.link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
