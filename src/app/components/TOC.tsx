import { useState, useEffect } from 'react';
import { X, Menu } from 'lucide-react';
import { Language } from '../App';

interface TOCProps {
  language: Language;
  isMobile?: boolean;
}

const translations = {
  en: {
    title: 'On this page',
    sections: [
      { id: 'snapshot', label: 'Project snapshot' },
      { id: 'challenge', label: 'The challenge' },
      { id: 'role', label: 'My role' },
      { id: 'strategy', label: 'Strategy & decisions' },
      { id: 'built', label: 'What we built' },
      { id: 'governance', label: 'Governance' },
      { id: 'outcomes', label: 'Outcomes' },
      { id: 'learnings', label: 'Learnings' },
      { id: 'artifacts', label: 'Artifacts' }
    ]
  },
  de: {
    title: 'Auf dieser Seite',
    sections: [
      { id: 'snapshot', label: 'Projektüberblick' },
      { id: 'challenge', label: 'Herausforderung' },
      { id: 'role', label: 'Meine Rolle' },
      { id: 'strategy', label: 'Strategie & Entscheidungen' },
      { id: 'built', label: 'Was wir gebaut haben' },
      { id: 'governance', label: 'Governance' },
      { id: 'outcomes', label: 'Ergebnisse' },
      { id: 'learnings', label: 'Learnings' },
      { id: 'artifacts', label: 'Artefakte' }
    ]
  }
};

export function TOC({ language, isMobile = false }: TOCProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      const sections = t.sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(t.sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [t.sections]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  if (isMobile) {
    return (
      <>
        {/* Mobile TOC Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#ffabf1] rounded-full flex items-center justify-center shadow-lg hover:bg-[#ff9ee8] transition-colors"
        >
          <Menu className="text-[#1a0a2e]" size={24} />
        </button>

        {/* Mobile TOC Drawer */}
        {isOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-[#1a0a2e]/95 backdrop-blur-sm">
            <div className="flex flex-col h-full p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl text-[#ffabf1] font-semibold">{t.title}</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#ffabf1]/10 transition-colors"
                >
                  <X className="text-[#ffabf1]" size={24} />
                </button>
              </div>
              
              <nav className="flex flex-col gap-2">
                {t.sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => handleClick(section.id)}
                    className={`text-left px-4 py-3 rounded-lg transition-colors ${
                      activeSection === section.id
                        ? 'bg-[#ffabf1] text-[#1a0a2e] font-semibold'
                        : 'text-[#e3e2e6] hover:bg-[#2d1b4e]/30'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        )}
      </>
    );
  }

  // Desktop TOC Rail
  return (
    <aside className="hidden lg:block sticky top-20 z-30 w-full mb-8">
      <nav className="hidden bg-[#1a0a2e]/98 backdrop-blur-md border-b border-[#ffabf1]/20 rounded-lg py-4 px-6 shadow-lg">
        <div className="flex items-center gap-6 overflow-x-auto">
          <span className="text-xs text-[#ffabf1] font-semibold uppercase tracking-wide whitespace-nowrap">
            {t.title}
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            {t.sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleClick(section.id)}
                className={`text-sm px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                  activeSection === section.id
                    ? 'bg-[#ffabf1] text-[#1a0a2e] font-semibold shadow-md'
                    : 'text-[#e3e2e6] hover:bg-[#2d1b4e] hover:text-[#ffabf1]'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
}