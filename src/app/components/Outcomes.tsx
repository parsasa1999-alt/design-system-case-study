import { Language } from '../App';

interface OutcomesProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Outcomes',
    resultsTitle: 'Results (what changed)',
    coverageTitle: 'Coverage (what shipped)',
    adoptionTitle: 'Adoption (how it spread)',
    bullets: [
      'More consistent UI across three products and multiple brands',
      'Faster reuse through standardized components and recipes',
      'Clearer design↔engineering alignment using shared naming, docs, and Dev Mode inspection',
      'Stronger baseline for RTL/LTR and accessibility-aware UI decisions'
    ],
    inventoryNote: 'Inventory-backed (see Appendix for details)'
  },
  de: {
    title: 'Ergebnisse',
    resultsTitle: 'Ergebnisse (was sich geändert hat)',
    coverageTitle: 'Abdeckung (was ausgeliefert wurde)',
    adoptionTitle: 'Akzeptanz (wie es sich verbreitet hat)',
    bullets: [
      'Konsistentere UI über drei Produkte und mehrere Marken hinweg',
      'Schnellere Wiederverwendung durch standardisierte Komponenten und Rezepte',
      'Klarere Design↔Engineering-Abstimmung durch gemeinsame Benennung, Dokumentation und Dev-Mode-Inspektion',
      'Stärkere Grundlage für RTL/LTR- und barrierefreiheitsbewusste UI-Entscheidungen'
    ],
    inventoryNote: 'Inventargestützt (siehe Anhang für Details)'
  }
};

export function Outcomes({ language }: OutcomesProps) {
  const t = translations[language];
  
  return (
    <section className="py-16 max-w-[1200px]" id="outcomes">
      <h2 className="text-[clamp(1.5rem,3vw,2rem)] text-[#ffabf1] mb-12">
        {t.title}
      </h2>
      
      <div className="flex flex-col gap-8">
        {/* Subheadings */}
        <div className="flex flex-col gap-2">
          <h3 className="text-xl text-[#ffabf1]">{t.resultsTitle}</h3>
          <h3 className="text-xl text-[#ffabf1]">{t.coverageTitle}</h3>
          <h3 className="text-xl text-[#ffabf1]">{t.adoptionTitle}</h3>
        </div>
        
        {/* Results */}
        <ul className="flex flex-col gap-4">
          {t.bullets.map((bullet, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-[#ffabf1] mt-1">✓</span>
              <span className="text-[#e3e2e6] leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
        
        {/* Inventory Note */}
        <div className="bg-[#2d1b4e]/30 rounded-2xl p-6 border border-[#ffabf1]/10">
          <p className="text-[#e3e2e6] text-sm italic">
            <span className="text-[#ffabf1]">📊 </span>
            {t.inventoryNote}
          </p>
        </div>
      </div>
    </section>
  );
}