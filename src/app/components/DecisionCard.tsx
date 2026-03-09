import { Language } from '../App';
import { Lightbulb, Scale, Target } from 'lucide-react';

interface DecisionCardProps {
  decision: string;
  why: string;
  tradeoffs: string;
  outcome: string;
  emphasis?: 'normal' | 'key';
}

export function DecisionCard({ decision, why, tradeoffs, outcome, emphasis = 'normal' }: DecisionCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl p-5 transition-all duration-300 bg-[#2d1b4e]/20 border-2 border-[#ffabf1]/10 hover:bg-[#ffabf1]/10 hover:border-[#ffabf1]">
      {/* Decision */}
      <div className="flex items-start gap-2">
        <Lightbulb className="text-[#ffabf1] flex-shrink-0 mt-1" size={16} />
        <div className="flex flex-col gap-1">
          <h4 className="text-[#ffabf1] font-semibold text-sm">Decision</h4>
          <p className="text-[#e3e2e6] leading-relaxed text-sm">{decision}</p>
        </div>
      </div>
      
      {/* Why */}
      <div className="flex items-start gap-2">
        <Target className="text-[#ffabf1] flex-shrink-0 mt-1" size={16} />
        <div className="flex flex-col gap-1">
          <h4 className="text-[#ffabf1] font-semibold text-sm">Why</h4>
          <p className="text-[#e3e2e6] leading-relaxed text-sm">{why}</p>
        </div>
      </div>
      
      {/* Tradeoffs */}
      <div className="flex items-start gap-2">
        <Scale className="text-[#ffabf1] flex-shrink-0 mt-1" size={16} />
        <div className="flex flex-col gap-1">
          <h4 className="text-[#ffabf1] font-semibold text-sm">Tradeoffs</h4>
          <p className="text-[#e3e2e6] leading-relaxed text-sm">{tradeoffs}</p>
        </div>
      </div>
      
      {/* Outcome */}
      <div className="bg-[#1a0a2e]/30 rounded-lg p-3 border-l-4 border-[#ffabf1]">
        <p className="text-[#e3e2e6] leading-relaxed text-sm">
          <span className="text-[#ffabf1] font-semibold">Outcome: </span>
          {outcome}
        </p>
      </div>
    </div>
  );
}

interface DecisionCardsProps {
  language: Language;
}

const translations = {
  en: {
    decisions: [
      {
        decision: 'Adopted semantic token architecture',
        why: 'Enable multi-brand theming without redefining components for each brand',
        tradeoffs: 'Higher upfront complexity in token structure; requires team education',
        outcome: 'Successfully deployed 4 brand themes using the same component library'
      },
      {
        decision: 'Component tiering model (primitives → components  recipes)',
        why: 'Reduce one-off variations and establish clear contribution paths',
        tradeoffs: 'Teams initially frustrated by "rules"; needed governance framework',
        outcome: '40% reduction in duplicate components after 6 months'
      },
      {
        decision: 'Platform-specific interaction patterns documented',
        why: 'Ensure native feel on Web vs iOS vs Android while maintaining visual consistency',
        tradeoffs: 'More documentation overhead; platform teams need to collaborate closely',
        outcome: 'Improved accessibility scores and platform compliance reviews'
      }
    ]
  },
  de: {
    decisions: [
      {
        decision: 'Semantische Token-Architektur übernommen',
        why: 'Multi-Brand-Theming ermöglichen, ohne Komponenten für jede Marke neu zu definieren',
        tradeoffs: 'Höhere Anfangskomplexität in der Token-Struktur; erfordert Team-Schulung',
        outcome: '4 Markenthemen erfolgreich mit derselben Komponentenbibliothek bereitgestellt'
      },
      {
        decision: 'Komponenten-Stufenmodell (Primitive → Komponenten → Rezepte)',
        why: 'Einmalige Variationen reduzieren und klare Beitragspfade etablieren',
        tradeoffs: 'Teams anfangs frustriert über „Regeln"; benötigten Governance-Framework',
        outcome: '40% Reduzierung doppelter Komponenten nach 6 Monaten'
      },
      {
        decision: 'Plattformspezifische Interaktionsmuster dokumentiert',
        why: 'Natives Gefühl auf Web vs iOS vs Android sicherstellen bei gleichzeitiger visueller Konsistenz',
        tradeoffs: 'Mehr Dokumentationsaufwand; Plattform-Teams müssen eng zusammenarbeiten',
        outcome: 'Verbesserte Barrierefreiheits-Scores und Plattform-Compliance-Reviews'
      }
    ]
  }
};

export function DecisionCards({ language }: DecisionCardsProps) {
  const t = translations[language];
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {t.decisions.map((decision, index) => (
        <DecisionCard
          key={index}
          decision={decision.decision}
          why={decision.why}
          tradeoffs={decision.tradeoffs}
          outcome={decision.outcome}
          emphasis={index === 0 ? 'key' : 'normal'}
        />
      ))}
    </div>
  );
}