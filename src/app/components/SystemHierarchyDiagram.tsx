import { ArrowDown } from 'lucide-react';
import { Language } from '../App';

interface SystemHierarchyDiagramProps {
  language: Language;
}

const translations = {
  en: {
    steps: [
      'Design Tokens',
      'Foundations',
      'Core Components',
      'Recipes / Product Patterns',
      'Multi-brand Products'
    ]
  },
  de: {
    steps: [
      'Design-Tokens',
      'Fundamente',
      'Kern-Komponenten',
      'Rezepte / Produktmuster',
      'Multi-Brand-Produkte'
    ]
  }
};

export function SystemHierarchyDiagram({ language }: SystemHierarchyDiagramProps) {
  const t = translations[language];
  
  return (
    <div className="flex items-center justify-center gap-3 flex-wrap my-6">
      {t.steps.map((step, index) => (
        <div key={index} className="flex items-center gap-3">
          <div className="px-4 py-2 bg-[#2d1b4e]/40 border border-[#ffabf1]/40 rounded-lg hover:border-[#ffabf1] transition-colors">
            <span className="text-[#ffabf1] font-medium text-sm whitespace-nowrap">{step}</span>
          </div>
          {index < t.steps.length - 1 && (
            <ArrowDown className="text-[#ffabf1]/60 rotate-[-90deg] shrink-0" size={18} strokeWidth={2} />
          )}
        </div>
      ))}
    </div>
  );
}