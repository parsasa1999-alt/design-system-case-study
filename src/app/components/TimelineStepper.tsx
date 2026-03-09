import { Language } from '../App';
import { Check } from 'lucide-react';

interface TimelineStepperProps {
  language: Language;
  orientation?: 'horizontal' | 'vertical';
}

const translations = {
  en: {
    steps: [
      { label: 'Discover/Align', description: 'Audit existing patterns, align stakeholders' },
      { label: 'Foundations', description: 'Define typography, color, spacing rules' },
      { label: 'Tokens', description: 'Create semantic token system' },
      { label: 'Components', description: 'Standardize component library' },
      { label: 'Governance', description: 'Establish contribution process' },
      { label: 'Adoption', description: 'Roll out to product teams' },
      { label: 'Outcomes', description: 'Measure impact and iterate' }
    ]
  },
  de: {
    steps: [
      { label: 'Entdecken/Abstimmen', description: 'Bestehende Muster prüfen, Stakeholder abstimmen' },
      { label: 'Grundlagen', description: 'Typografie, Farbe, Abstandsregeln definieren' },
      { label: 'Tokens', description: 'Semantisches Token-System erstellen' },
      { label: 'Komponenten', description: 'Komponentenbibliothek standardisieren' },
      { label: 'Governance', description: 'Beitragsprozess etablieren' },
      { label: 'Einführung', description: 'Einführung bei Produktteams' },
      { label: 'Ergebnisse', description: 'Auswirkungen messen und iterieren' }
    ]
  }
};

export function TimelineStepper({ language, orientation = 'horizontal' }: TimelineStepperProps) {
  const t = translations[language];
  
  if (orientation === 'vertical') {
    return (
      <div className="flex flex-col gap-4">
        {t.steps.map((step, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-[#ffabf1] flex items-center justify-center">
                <Check className="text-[#1a0a2e]" size={20} />
              </div>
              {index < t.steps.length - 1 && (
                <div className="w-0.5 h-full min-h-[60px] bg-[#ffabf1]/30 mt-2" />
              )}
            </div>
            <div className="flex flex-col gap-2 pb-8">
              <h4 className="text-[#ffabf1] font-semibold">{step.label}</h4>
              <p className="text-[#e3e2e6] text-sm leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  
  // Horizontal
  return (
    <div className="relative">
      {/* Fade overlays to indicate scrollability */}
      <div className="absolute left-0 top-0 bottom-4 w-16 bg-gradient-to-r from-[#1a0a2e] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-4 w-16 bg-gradient-to-l from-[#1a0a2e] to-transparent z-10 pointer-events-none" />
      
      <div className="hidden md:block overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-[#ffabf1]/50 scrollbar-track-[#2d1b4e]/30">
        <div className="flex items-start gap-4 min-w-max px-16">
          {t.steps.map((step, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className="flex flex-col items-center gap-2 min-w-[180px]">
                <div className="w-12 h-12 rounded-full bg-[#ffabf1] flex items-center justify-center font-bold text-[#1a0a2e]">
                  {index + 1}
                </div>
                <div className="flex flex-col gap-2 text-center">
                  <h4 className="text-[#ffabf1] font-semibold text-sm">{step.label}</h4>
                  <p className="text-[#e3e2e6] text-xs leading-relaxed">{step.description}</p>
                </div>
              </div>
              {index < t.steps.length - 1 && (
                <div className="w-8 h-0.5 bg-[#ffabf1]/30 mt-6 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}