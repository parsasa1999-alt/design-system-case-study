import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Language } from '../App';

interface SectionProps {
  id: string;
  title: string;
  summary: string;
  children: React.ReactNode;
  deepDiveContent?: React.ReactNode;
  language: Language;
}

const deepDiveTranslations = {
  en: {
    deepDive: 'Deep dive',
    showLess: 'Show less'
  },
  de: {
    deepDive: 'Tiefere Einblicke',
    showLess: 'Weniger anzeigen'
  }
};

export function Section({ id, title, summary, children, deepDiveContent, language }: SectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = deepDiveTranslations[language];
  
  return (
    <section id={id} className="flex flex-col gap-8 py-16 scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-col gap-4">
        <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] text-[#ffabf1] font-bold">
          {title}
        </h2>
        <p className="text-lg text-[#e3e2e6] leading-relaxed">
          {summary}
        </p>
      </div>
      
      {/* Body Content */}
      <div className="flex flex-col gap-8">
        {children}
      </div>
      
      {/* Deep Dive Accordion */}
      {deepDiveContent && (
        <div className="mt-8 border border-[#ffabf1]/20 rounded-xl overflow-hidden">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between p-6 bg-[#2d1b4e]/20 hover:bg-[#2d1b4e]/30 transition-colors"
          >
            <span className="text-[#ffabf1] font-semibold">
              {isExpanded ? t.showLess : t.deepDive}
            </span>
            {isExpanded ? (
              <ChevronUp className="text-[#ffabf1]" size={24} />
            ) : (
              <ChevronDown className="text-[#ffabf1]" size={24} />
            )}
          </button>
          
          {isExpanded && (
            <div className="p-6 bg-[#2d1b4e]/10">
              {deepDiveContent}
            </div>
          )}
        </div>
      )}
    </section>
  );
}