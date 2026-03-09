import { Language } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ZoomIn } from 'lucide-react';

interface KeyEvidenceProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Key Evidence',
    clickToZoom: 'Click to zoom',
    cards: [
      {
        headline: 'Audit Snapshot (Before)',
        caption: 'A quick inventory of common UI patterns showed inconsistent spacing, typography, and component behavior across products—making reuse and handoff unreliable.'
      },
      {
        headline: 'Token Architecture & Modes',
        caption: 'Semantic tokens + modes enabled multi-brand theming in one system—changing brand values without rewriting component definitions.'
      },
      {
        headline: 'Component Anatomy (States & Variants)',
        caption: 'A single component definition captures states and variants consistently (e.g., enabled/disabled/error), aligning with platform interaction guidance.'
      },
      {
        headline: 'Recipe Example (Composable Pattern)',
        caption: 'Recipes package repeatable patterns beyond single components (forms, headers, sections), accelerating page composition while staying on-system.'
      },
      {
        headline: 'Before/After Consistency Across Products',
        caption: 'After standardization, comparable screens share spacing, type scale, and interaction patterns—reducing visual drift across products and brands.'
      }
    ]
  },
  de: {
    title: 'Wichtige Beweise',
    clickToZoom: 'Zum Vergrößern klicken',
    cards: [
      {
        headline: 'Prüfungs-Schnappschuss (Vorher)',
        caption: 'Eine schnelle Bestandsaufnahme gängiger UI-Muster zeigte inkonsistente Abstände, Typografie und Komponentenverhalten über Produkte hinweg—was Wiederverwendung und Übergabe unzuverlässig machte.'
      },
      {
        headline: 'Token-Architektur und Modi',
        caption: 'Semantische Tokens + Modi ermöglichten Multi-Brand-Theming in einem System—Änderung von Markenwerten ohne Neufassung von Komponentendefinitionen.'
      },
      {
        headline: 'Komponenten-Anatomie (Zustände und Varianten)',
        caption: 'Eine einzige Komponentendefinition erfasst Zustände und Varianten konsistent (z.B. aktiviert/deaktiviert/Fehler) und richtet sich nach Plattform-Interaktionsrichtlinien.'
      },
      {
        headline: 'Rezept-Beispiel (Komponierbares Muster)',
        caption: 'Rezepte verpacken wiederholbare Muster über einzelne Komponenten hinaus (Formulare, Header, Abschnitte) und beschleunigen die Seitenzusammensetzung bei gleichzeitiger Systemtreue.'
      },
      {
        headline: 'Vorher/Nachher-Konsistenz über Produkte hinweg',
        caption: 'Nach der Standardisierung teilen vergleichbare Bildschirme Abstände, Typografieskala und Interaktionsmuster—was visuelle Abweichungen über Produkte und Marken hinweg reduziert.'
      }
    ]
  }
};

export function KeyEvidence({ language }: KeyEvidenceProps) {
  const t = translations[language];
  
  return (
    <section className="py-16 max-w-[1200px]" id="key-evidence">
      <h2 className="text-[clamp(1.5rem,3vw,2rem)] text-[#ffabf1] mb-12">
        {t.title}
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {t.cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 bg-[#2d1b4e]/30 rounded-2xl p-6 border border-[#ffabf1]/10 hover:border-[#ffabf1]/30 transition-colors group cursor-pointer"
          >
            {/* Image Placeholder */}
            <div className="w-full aspect-video bg-[#1a0a2e] rounded-lg flex items-center justify-center border border-[#ffabf1]/20 relative overflow-hidden">
              <ImageWithFallback
                src={`https://images.unsplash.com/photo-${1550000000000 + index * 1000000}?w=600&h=400&fit=crop`}
                alt={card.headline}
                className="w-full h-full object-cover rounded-lg"
              />
              {/* Zoom indicator */}
              <div className="absolute inset-0 bg-[#1a0a2e]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="flex items-center gap-2 text-[#ffabf1]">
                  <ZoomIn size={20} />
                  <span className="text-sm">{t.clickToZoom}</span>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <h3 className="text-lg text-[#ffabf1] leading-snug">
              {card.headline}
            </h3>
            <p className="text-[#e3e2e6] leading-relaxed text-sm">
              {card.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}