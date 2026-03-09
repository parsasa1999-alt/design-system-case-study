import { Language } from '../App';
import { ArrowRight } from 'lucide-react';

interface ApproachDecisionsProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Approach & Key Decisions',
    approachTitle: 'Approach (5 steps)',
    steps: [
      { label: 'Audit', description: 'inventory UI patterns across products and capture inconsistencies' },
      { label: 'Foundations', description: 'define typography, color, spacing, and accessibility rules' },
      { label: 'Tokens', description: 'create semantic tokens and modes for brand/theming contexts' },
      { label: 'Components', description: 'standardize components with states/variants and platform notes' },
      { label: 'Recipes + Governance', description: 'document composable patterns and update workflow' }
    ],
    decisionsTitle: 'Key Decisions (what we standardized and why)',
    decisions: [
      'Used semantic tokens to keep components stable while brands/theme values change',
      'Defined a component tiering model (primitives → components → recipes) to reduce one-offs',
      'Documented Web vs Android interaction states and conventions for consistent implementation'
    ],
    diagramLabel: 'Token tiers: base → semantic → component'
  },
  de: {
    title: 'Ansatz und Schlüsselentscheidungen',
    approachTitle: 'Ansatz (5 Schritte)',
    steps: [
      { label: 'Prüfung', description: 'UI-Muster über Produkte hinweg inventarisieren und Inkonsistenzen erfassen' },
      { label: 'Grundlagen', description: 'Typografie, Farbe, Abstände und Barrierefreiheitsregeln definieren' },
      { label: 'Tokens', description: 'Semantische Tokens und Modi für Marken-/Theming-Kontexte erstellen' },
      { label: 'Komponenten', description: 'Komponenten mit Zuständen/Varianten und Plattformhinweisen standardisieren' },
      { label: 'Rezepte + Governance', description: 'Komponierbare Muster dokumentieren und Workflow aktualisieren' }
    ],
    decisionsTitle: 'Schlüsselentscheidungen (was wir standardisiert haben und warum)',
    decisions: [
      'Semantische Tokens verwendet, um Komponenten stabil zu halten, während sich Marken-/Theme-Werte ändern',
      'Komponenten-Stufenmodell definiert (Primitive → Komponenten → Rezepte), um Einzelfälle zu reduzieren',
      'Web- vs. Android-Interaktionszustände und -Konventionen dokumentiert für konsistente Implementierung'
    ],
    diagramLabel: 'Token-Stufen: Basis → Semantisch → Komponente'
  }
};

export function ApproachDecisions({ language }: ApproachDecisionsProps) {
  const t = translations[language];
  
  return (
    <section className="py-16 max-w-[1200px]">
      <h2 className="text-[clamp(1.5rem,3vw,2rem)] text-[#ffabf1] mb-12">
        {t.title}
      </h2>
      
      {/* Approach Title */}
      <h3 className="text-xl text-[#ffabf1] mb-8">{t.approachTitle}</h3>
      
      {/* Horizontal Stepper */}
      <div className="flex flex-col gap-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {t.steps.map((step, index) => (
            <div key={index} className="flex flex-col gap-3 bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#ffabf1] text-[#1a0a2e] flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  {index + 1}
                </div>
                <span className="text-[#ffabf1] font-semibold text-sm">
                  {step.label}
                </span>
              </div>
              <span className="text-[#e3e2e6] text-sm leading-relaxed">
                {step.description}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Key Decisions */}
      <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="flex-1">
          <h3 className="text-xl text-[#ffabf1] mb-6">{t.decisionsTitle}</h3>
          <ul className="flex flex-col gap-4">
            {t.decisions.map((decision, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-[#ffabf1] mt-1">•</span>
                <span className="text-[#e3e2e6] leading-relaxed">{decision}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Token Diagram */}
        <div className="bg-[#2d1b4e]/30 rounded-2xl p-6 border border-[#ffabf1]/20 flex items-center justify-center min-w-[280px]">
          <div className="flex flex-col gap-3 items-center">
            <div className="text-center text-sm text-[#ffabf1] mb-2">{t.diagramLabel}</div>
            <div className="flex flex-col gap-2 w-full">
              <div className="bg-[#ffabf1]/20 rounded px-4 py-3 text-center text-[#e3e2e6] text-sm">
                {language === 'en' ? 'Base' : 'Basis'}
              </div>
              <ArrowRight className="text-[#ffabf1] mx-auto rotate-90" size={20} />
              <div className="bg-[#ffabf1]/40 rounded px-4 py-3 text-center text-[#e3e2e6] text-sm">
                {language === 'en' ? 'Semantic' : 'Semantisch'}
              </div>
              <ArrowRight className="text-[#ffabf1] mx-auto rotate-90" size={20} />
              <div className="bg-[#ffabf1]/60 rounded px-4 py-3 text-center text-[#e3e2e6] text-sm">
                {language === 'en' ? 'Component' : 'Komponente'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}