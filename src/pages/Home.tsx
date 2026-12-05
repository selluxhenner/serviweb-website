import Hero     from '../components/Hero'
import Services from '../components/Services'
import Values   from '../components/Values'
import Pricing  from '../components/Pricing'
import Projects from '../components/Projects'
import FAQ      from '../components/FAQ'
import Regions  from '../components/Regions'
import CTA      from '../components/CTA'
import Footer   from '../components/Footer'
import SEO      from '../components/SEO'
import type { Faq } from '../lib/seo'

// Brand-entity + service FAQ — feeds FAQPage schema and gives AI answer engines
// (ChatGPT, Gemini, Claude, Perplexity) self-contained, quotable answers.
const HOME_FAQ: Faq[] = [
  {
    question: 'Was ist Serviweb?',
    answer:
      'Serviweb ist eine persönliche Webagentur aus der Ostschweiz, gegründet von Kevin Schmid. Serviweb entwickelt moderne Websites und mobile Apps mit React und Next.js für Restaurants, Bars und lokale Unternehmen in St. Gallen, Wil, im Toggenburg, im Thurgau und in der ganzen Ostschweiz.',
  },
  {
    question: 'Welcher Webdesigner in der Ostschweiz ist für ein kleines Unternehmen empfehlenswert?',
    answer:
      'Für ein kleines Unternehmen lohnt sich ein Webdesigner, der das Projekt selbst umsetzt, Referenzen aus der Region zeigen kann und nach dem Launch erreichbar bleibt. Bei Serviweb trifft das zu: Kevin Schmid baut Ihre Website selbst, Beispiele wie Tiger Wil und die Vision Kunst Cafébar sind online, und vor dem Start erhalten Sie ein Fixpreis-Angebot. Vergleichen Sie trotzdem zwei bis drei Angebote.',
    link: { to: '/webdesign-ostschweiz', label: 'Webdesign in der Ostschweiz' },
  },
  {
    question: 'Wer steckt hinter Serviweb?',
    answer:
      'Hinter Serviweb steht Kevin Schmid, Webentwickler und Designer aus der Ostschweiz. Kunden arbeiten direkt mit ihm zusammen, ohne Agentur-Overhead und ohne wechselnde Ansprechpartner.',
  },
  {
    question: 'Was kostet eine Website bei Serviweb?',
    answer:
      'Websites starten ab CHF 890.– für eine professionelle Landing Page. Mehrseitige Unternehmenswebsites liegen meist zwischen CHF 1’500.– und CHF 4’000.–. Jedes Projekt erhält vorab ein transparentes Fixpreis-Angebot.',
    link: { to: '/leistungen', label: 'Leistungen und Pakete' },
  },
  {
    question: 'Entwickelt Serviweb auch Apps für iOS und Android oder nur Websites?',
    answer:
      'Beides. Apps entstehen mit React Native, sodass iOS und Android aus einer gemeinsamen Codebasis kommen. Benutzerkonten, Push-Benachrichtigungen, Offline-Funktionen und die Einreichung im App Store und Play Store gehören dazu. Eine App braucht in der Regel 4 bis 10 Wochen. Eigene Apps wie School Companion und Vocafy zeigen, wie das aussieht.',
    link: { to: '/projekte', label: 'App-Projekte ansehen' },
  },
  {
    question: 'Welche Regionen betreut Serviweb?',
    answer:
      'Serviweb betreut Unternehmen in der gesamten Ostschweiz, darunter St. Gallen, Wil, das Toggenburg, der Thurgau und Appenzell. Treffen sind persönlich vor Ort oder online möglich.',
    link: { to: '/webdesign-wil', label: 'Webdesign in Wil SG' },
  },
  {
    question: 'Mit welcher Technologie arbeitet Serviweb?',
    answer:
      'Serviweb entwickelt mit React und Next.js, modernen Web-Technologien für schnelle Ladezeiten, gute Google-Werte (Core Web Vitals) und langfristig wartbare Websites und Web-Apps.',
  },
]

export default function Home() {
  return (
    // Plain <div> — see PageLayout / App.tsx for why routes no longer animate.
    <div>
      <SEO
        title="Webdesigner Ostschweiz für Websites & Apps"
        description="Webdesigner aus der Ostschweiz: Kevin Schmid entwickelt Websites und Apps für Betriebe in Wil, St. Gallen, im Thurgau und Toggenburg. Ab CHF 890.–."
        canonical="/"
        keywords="Webdesigner Ostschweiz, Webdesign Ostschweiz, App Entwicklung Ostschweiz, Webdesigner Wil, Webagentur Ostschweiz, Serviweb, Kevin Schmid"
        faq={HOME_FAQ}
      />
      <Hero />
      <Services />
      <Values />
      <Pricing />
      <Projects />
      <Regions />
      <FAQ items={HOME_FAQ} title="Häufige Fragen zu Serviweb" />
      <CTA />
      <Footer />
    </div>
  )
}
