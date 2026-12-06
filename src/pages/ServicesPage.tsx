import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import FAQ from '../components/FAQ'
import { LOCATIONS, SEO_PAGE } from '../data/locations'
import { serviceSchema, type Faq } from '../lib/seo'

const Check = () => (
  <svg className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#2563EB' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const Arrow = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
)

const SERVICES = [
  {
    id: 'website',
    label: 'Website-Entwicklung',
    tagline: 'Von der Idee zur fertigen Website',
    desc: 'Professionelle Websites, die Kunden überzeugen – responsive, schnell und suchmaschinenoptimiert. Von der einfachen Landing Page bis zur komplexen Webapp.',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    tags: ['HTML / CSS', 'JavaScript', 'React', 'Node.js', 'Tailwind CSS'],
    timeline: '2–4 Wochen',
    more: { to: '/webdesign-ostschweiz', label: 'Webdesign in der Ostschweiz: Ablauf und Beispiele' },
    included: [
      'Responsive Design für alle Geräte',
      'Kontaktformular & Reservierungssystem',
      'Google Maps Integration',
      'Bildergalerie & Medienverwaltung',
      'SEO-Grundoptimierung',
      'Hosting-Setup & Domain-Beratung',
      'SSL-Zertifikat',
    ],
    process: [
      { step:'01', title:'Beratung', desc:'Erstes Gespräch über Ziele, Zielgruppe und Wünsche. Kostenlos und unverbindlich.' },
      { step:'02', title:'Konzept', desc:'Ich erstelle eine Struktur und erste Wireframes für die geplante Website.' },
      { step:'03', title:'Design', desc:'Visuelles Design passend zu deiner Marke – modern, klar, professionell.' },
      { step:'04', title:'Entwicklung', desc:'Umsetzung mit sauberem Code. Regelmässige Updates und Feedback-Runden.' },
      { step:'05', title:'Launch', desc:'Finales Testing, Optimierung und Go-Live. Ich begleite den Start.' },
      { step:'06', title:'Support', desc:'Auch nach dem Launch bin ich bei Fragen, Änderungen und Updates erreichbar.' },
    ],
  },
  {
    id: 'app',
    label: 'App-Entwicklung',
    tagline: 'iOS & Android aus einer Codebasis',
    desc: 'Native Mobile Apps für iOS und Android – mit React Native entwickelt für optimale Performance auf beiden Plattformen.',
    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    tags: ['React Native', 'Expo', 'iOS', 'Android', 'Firebase'],
    timeline: '4–10 Wochen',
    more: { to: '/projekte', label: 'App-Projekte ansehen' },
    included: [
      'iOS & Android aus einer Codebasis',
      'Benutzerkonten & Authentifizierung',
      'Push-Benachrichtigungen',
      'Offline-Funktionalität',
      'App Store & Play Store Einreichung',
      'Cloud-Backend & Datenbank',
      'Regelmässige Updates & Wartung',
    ],
    process: [
      { step:'01', title:'Konzept', desc:'Wir definieren gemeinsam die Kernfunktionen und User Flows der App.' },
      { step:'02', title:'Design', desc:'UI/UX Design für iOS und Android – native Designsprache, modernes Look & Feel.' },
      { step:'03', title:'Entwicklung', desc:'React Native Entwicklung mit iterativen Sprints und regelmässigem Feedback.' },
      { step:'04', title:'Testing', desc:'Umfangreiche Tests auf echten Geräten und verschiedenen OS-Versionen.' },
      { step:'05', title:'Store-Einreichung', desc:'Ich übernehme den gesamten Einreichungsprozess für App Store und Play Store.' },
      { step:'06', title:'Launch & Pflege', desc:'Begleitung beim Launch und laufende Wartung mit regelmässigen Updates.' },
    ],
  },
  {
    id: 'seo',
    label: 'SEO & Social Media',
    tagline: 'Gefunden werden, Kunden gewinnen',
    desc: 'Technische Optimierung für bessere Auffindbarkeit in Suchmaschinen und professioneller Social-Media-Auftritt.',
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
    tags: ['Google My Business', 'Meta Tags', 'Analytics', 'Sitemap'],
    timeline: '1–2 Wochen Setup',
    more: { to: '/seo-ostschweiz', label: 'Lokale SEO in der Ostschweiz' },
    included: [
      'Google-Unternehmensprofil (Google My Business) einrichten',
      'Meta-Tags & Open Graph Optimierung',
      'Sitemap & robots.txt',
      'Google Analytics / Search Console',
      'Pagespeed Optimierung',
      'Lokale SEO für Ostschweiz',
    ],
    process: [
      { step:'01', title:'Analyse', desc:'Aktuellen Stand analysieren: Was ist gut? Was fehlt? Wo sind die grössten Hebel?' },
      { step:'02', title:'Technische Optimierung', desc:'Meta-Tags, Ladezeiten, mobile Optimierung und strukturierte Daten.' },
      { step:'03', title:'Lokales SEO', desc:'Google My Business, lokale Keywords und Einträge für die Ostschweiz.' },
      { step:'04', title:'Monitoring', desc:'Einrichten von Analytics Tools für langfristiges Tracking und Verbesserungen.' },
    ],
  },
  {
    id: 'fotografie',
    label: 'Fotografie',
    tagline: 'Professionelle Bilder für deinen Auftritt',
    desc: 'Hochwertige Fotos für Website, Social Media und Marketing – damit dein Online-Auftritt einen starken ersten Eindruck macht.',
    icon: 'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z',
    tags: ['Produktfotografie', 'Teamfotos', 'Interieur', 'Social Media'],
    timeline: '1–3 Tage',
    more: undefined as { to: string; label: string } | undefined,
    included: [
      'Professionelles Shooting vor Ort',
      'Vollständige Bildbearbeitung',
      'Optimierte Versionen für Web & Social',
      'Druckfähige Originaldateien',
      'Unbegrenzte Lizenz zur Nutzung',
    ],
    process: [
      { step:'01', title:'Terminplanung', desc:'Gemeinsame Planung des Shootings – Standort, Timing, Was soll fotografiert werden?' },
      { step:'02', title:'Shooting', desc:'Professionelles Shooting vor Ort – Produkte, Team, Innenräume, Atmosphäre.' },
      { step:'03', title:'Bearbeitung', desc:'Professionelle Nachbearbeitung für optimale Qualität.' },
      { step:'04', title:'Lieferung', desc:'Fertige Bilder als Download in allen benötigten Formaten und Auflösungen.' },
    ],
  },
]


// Questions people ask before they commission a website or app ("du", like the rest of this page).
const SERVICES_FAQ: Faq[] = [
  {
    question: 'Wie läuft es ab, wenn ich bei dir eine Website erstellen lassen will?',
    answer:
      'Wir beginnen mit einem kostenlosen Gespräch über Ziele, Zielgruppe und Wünsche. Danach erstelle ich Struktur und Wireframes, dann das Design passend zu deiner Marke. In der Entwicklung siehst du den Stand regelmässig und gibst Feedback. Nach Tests und Go-Live bleibe ich für Fragen und Änderungen erreichbar. Eine Website ist meist nach 2 bis 4 Wochen online.',
    link: { to: '/kontakt', label: 'Gespräch vereinbaren' },
  },
  {
    question: 'Kümmerst du dich auch um Hosting, Domain und SSL-Zertifikat für meine neue Website?',
    answer:
      'Ja. Hosting-Setup, Beratung zur Domain und das SSL-Zertifikat sind bei der Website-Entwicklung inbegriffen. Du musst dich nicht selbst um Anbieter und technische Einstellungen kümmern. Eine bestehende Domain kannst du behalten, die neue Website läuft dann unter deiner bisherigen Adresse.',
  },
  {
    question: 'Wie lange dauert es, eine App für iOS und Android entwickeln zu lassen?',
    answer:
      'Eine App braucht in der Regel 4 bis 10 Wochen, je nach Umfang. Ich entwickle mit React Native, deshalb entstehen iOS und Android aus einer Codebasis. Benutzerkonten, Push-Benachrichtigungen und ein Cloud-Backend sind möglich. Die Einreichung im App Store und im Play Store übernehme ich, und nach dem Launch gibt es regelmässige Updates.',
    link: { to: '/projekte', label: 'Apps von Serviweb' },
  },
  {
    question: 'Lohnt sich SEO, wenn ich nur lokal in der Ostschweiz Kundschaft suche?',
    answer:
      'Gerade dann. Wer «Coiffeur Wil» oder «Restaurant Frauenfeld» sucht, will meist bald etwas kaufen oder reservieren. Mit einem vollständigen Google-Unternehmensprofil, schnellen Ladezeiten und Seiten, die Leistung und Ort klar nennen, erscheint dein Betrieb bei genau diesen Suchen. Das Setup dauert 1 bis 2 Wochen.',
    link: { to: '/seo-ostschweiz', label: 'SEO in der Ostschweiz' },
  },
]

export default function ServicesPage() {
  return (
    <PageLayout>
      <SEO
        title="Website erstellen lassen, Apps & SEO: Leistungen"
        description="Website erstellen lassen, App für iOS und Android entwickeln, lokale SEO und Fotografie: Ablauf, Lieferzeiten und Pakete ab CHF 890.– bei Serviweb."
        canonical="/leistungen"
        keywords="Website erstellen lassen, Webseite erstellen lassen Ostschweiz, App entwickeln lassen, App Entwicklung Ostschweiz, SEO Ostschweiz, Fotografie Unternehmen Ostschweiz"
        breadcrumbs={[{ name: 'Leistungen', url: '/leistungen' }]}
        faq={SERVICES_FAQ}
        jsonLd={[
          serviceSchema({
            name: 'Website erstellen lassen',
            serviceType: 'Webdesign & Webentwicklung',
            description: 'Websites von der Landing Page bis zur Web-App mit Shop oder Buchungssystem, Lieferzeit 2–4 Wochen.',
            url: '/leistungen',
          }),
        ]}
      />
      <Breadcrumbs items={[{ name: 'Leistungen', url: '/leistungen' }]} />
      <div className="relative">

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="py-20 md:py-28" style={{ background:'#FFFFFF' }}>
          <div className="relative max-w-6xl mx-auto px-6">
            <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
              className="mb-6">
              <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: '#64748B' }}>Was ich anbiete</p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4 max-w-3xl" style={{ color: '#1E3A8A' }}>
                Leistungen: Website erstellen lassen, App entwickeln, bei Google gefunden werden
              </h1>
              <p className="text-lg max-w-2xl leading-relaxed mb-3" style={{ color: '#64748B' }}>
                Von der Website bis zur App begleite ich dich durch den gesamten Prozess, persönlich und direkt.
              </p>
              <p className="text-base max-w-2xl leading-relaxed" style={{ color: '#64748B' }}>
                Ich arbeite für Betriebe in der ganzen Ostschweiz, besonders in{' '}
                <Link to="/webdesign-wil" className="underline underline-offset-4" style={{ color: '#2563EB' }}>Wil</Link>, im{' '}
                <Link to="/webdesign-thurgau" className="underline underline-offset-4" style={{ color: '#2563EB' }}>Thurgau</Link> und im{' '}
                <Link to="/webdesign-toggenburg" className="underline underline-offset-4" style={{ color: '#2563EB' }}>Toggenburg</Link>.
                Beispiele findest du bei den{' '}
                <Link to="/projekte" className="underline underline-offset-4" style={{ color: '#2563EB' }}>Projekten</Link>.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Services ──────────────────────────────────────────────────── */}
        {SERVICES.map((s, i) => (
          <section key={s.id} id={s.id}
            className="py-20 md:py-28 relative"
            style={{ background: i % 2 === 0 ? '#F1F5F9' : '#FFFFFF' }}>

            <div className="relative max-w-6xl mx-auto px-6">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-start ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>

                {/* Left: Header + description + included */}
                <motion.div initial={{ opacity:0, x: i % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity:1, x:0 }} viewport={{ once:true, margin:'-60px' }}
                  transition={{ duration:0.7 }}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{ background:'rgba(37,99,235,0.1)' }}>
                      <svg className="w-6 h-6" style={{ color:'#2563EB' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider" style={{ color:'#2563EB' }}>{s.tagline}</div>
                    </div>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: '#1E3A8A' }}>{s.label}</h2>
                  <p className="leading-relaxed mb-6" style={{ color: '#64748B' }}>{s.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {s.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                        style={{ background: 'rgba(37,99,235,0.06)', color: '#2563EB', borderColor: 'rgba(37,99,235,0.2)' }}>{t}</span>
                    ))}
                  </div>

                  <div className="rounded-2xl p-6 mb-6"
                    style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F1F5F9', border:'1px solid #E2E8F0' }}>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color:'#2563EB' }}>Inbegriffen</p>
                    <ul className="space-y-2.5">
                      {s.included.map(item => (
                        <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: '#0F172A' }}>
                          <Check />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm" style={{ color: '#64748B' }}>
                      <svg className="w-4 h-4" style={{ color:'#2563EB' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Lieferzeit: <strong style={{ color: '#0F172A' }}>{s.timeline}</strong></span>
                    </div>
                    <Link to="/kontakt">
                      <motion.span whileHover={{ y:-1 }} whileTap={{ scale:0.97 }}
                        className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
                        style={{ color:'#2563EB', display:'inline-flex' }}>
                        Anfragen <Arrow />
                      </motion.span>
                    </Link>
                  </div>
                  {s.more && (
                    <Link to={s.more.to} className="inline-block mt-4 text-sm font-semibold underline underline-offset-4" style={{ color:'#2563EB' }}>
                      {s.more.label}
                    </Link>
                  )}
                </motion.div>

                {/* Right: Process steps */}
                <motion.div initial={{ opacity:0, x: i % 2 === 0 ? 24 : -24 }}
                  whileInView={{ opacity:1, x:0 }} viewport={{ once:true, margin:'-60px' }}
                  transition={{ duration:0.7, delay:0.1 }}>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-6" style={{ color:'#2563EB' }}>So läuft es ab</p>
                  <div className="space-y-4">
                    {s.process.map((step, si) => (
                      <motion.div key={step.step}
                        initial={{ opacity:0, x:16 }} whileInView={{ opacity:1, x:0 }}
                        viewport={{ once:true, margin:'-30px' }}
                        transition={{ duration:0.5, delay: si * 0.08 }}
                        className="flex gap-4 rounded-2xl p-5"
                        style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F1F5F9', border:'1px solid #E2E8F0' }}>
                        <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black"
                          style={{ background:'rgba(37,99,235,0.1)', color:'#2563EB' }}>{step.step}</div>
                        <div>
                          <p className="font-bold text-sm mb-1" style={{ color: '#1E3A8A' }}>{step.title}</p>
                          <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{step.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        <FAQ items={SERVICES_FAQ} title="Häufige Fragen zu Websites, Apps und SEO" />

        {/* ── Regions ───────────────────────────────────────────────────── */}
        <section className="py-16 md:py-20" style={{ background:'#FFFFFF' }}>
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: '#1E3A8A' }}>Wo ich arbeite</h2>
              <p className="leading-relaxed" style={{ color: '#64748B' }}>
                Besprechungen finden vor Ort oder per Video statt. Zu jeder Region gibt es eine Seite mit Beispielen und den häufigsten Fragen.
              </p>
            </div>
            <ul className="divide-y" role="list" style={{ borderTop:'1px solid #E2E8F0', borderBottom:'1px solid #E2E8F0', borderColor:'#E2E8F0' }}>
              {[...LOCATIONS, SEO_PAGE].map((l) => (
                <li key={l.slug} className="py-4" style={{ borderColor:'#E2E8F0' }}>
                  <Link to={l.slug} className="text-lg font-bold underline underline-offset-4" style={{ color:'#2563EB' }}>{l.crumb}</Link>
                  <p className="text-sm mt-1" style={{ color:'#64748B' }}>{l.teaser}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Pricing CTA ───────────────────────────────────────────────── */}
        <section className="py-20" style={{ background:'#F1F5F9' }}>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}>
              <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: '#1E3A8A' }}>Preise & Pakete</h2>
              <p className="mb-8 max-w-md mx-auto leading-relaxed" style={{ color: '#64748B' }}>
                Transparente Preise ohne versteckte Kosten. Pakete ab CHF 890.–
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/#preise">
                  <motion.span whileHover={{ y:-2 }} whileTap={{ scale:0.97 }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm font-semibold cursor-pointer"
                    style={{ border:'1px solid #CBD5E1', background:'#FFFFFF', color: '#1E3A8A', display:'inline-flex' }}>
                    Preise ansehen <Arrow />
                  </motion.span>
                </Link>
                <Link to="/kontakt">
                  <motion.span whileHover={{ y:-2 }} whileTap={{ scale:0.97 }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm font-bold text-white cursor-pointer"
                    style={{ background:'#2563EB', boxShadow:'0 4px 16px rgba(37,99,235,0.25)', display:'inline-flex' }}>
                    Direkt anfragen <Arrow />
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
    </PageLayout>
  )
}
