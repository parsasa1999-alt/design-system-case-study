import { ArrowRight } from 'lucide-react';
import { Language } from '../App';

interface GovernanceFlowDiagramProps {
  language: Language;
}

const steps = [
  { emoji: '📝', en: 'Request', de: 'Anfrage' },
  { emoji: '🔍', en: 'Review', de: 'Review' },
  { emoji: '✨', en: 'Prototype', de: 'Prototyp' },
  { emoji: '⚙️', en: 'Implement', de: 'Implementierung' },
  { emoji: '📚', en: 'Document', de: 'Dokumentation' },
  { emoji: '🚀', en: 'Release', de: 'Release' }
];

export function GovernanceFlowDiagram({ language }: GovernanceFlowDiagramProps) {
  return (
    <div className="bg-gradient-to-r from-[#2d1b4e]/30 to-[#1a0a2e]/30 border border-[#ffabf1]/20 rounded-lg p-4 my-4">
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#1a0a2e]/60 border border-[#ffabf1]/30 rounded-md hover:bg-[#2d1b4e]/60 hover:border-[#ffabf1]/50 transition-all">
              <span className="text-lg">{step.emoji}</span>
              <span className="text-[#e3e2e6] text-sm font-medium whitespace-nowrap">
                {language === 'en' ? step.en : step.de}
              </span>
            </div>
            {index < steps.length - 1 && (
              <ArrowRight className="text-[#ffabf1]/40 shrink-0" size={16} strokeWidth={2} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}