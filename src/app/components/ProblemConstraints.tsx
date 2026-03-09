import { Language } from '../App';

interface ProblemConstraintsProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Problem & Constraints',
    problemsTitle: 'Problems (Before)',
    constraintsTitle: 'Constraints & Requirements',
    problems: [
      'Visual inconsistencies across products & platforms',
      'Repeated design decisions slowing delivery',
      'No shared language between design & engineering'
    ],
    constraints: [
      'Must support 4+ brands with distinct identities',
      'Android & Web with native platform conventions',
      'RTL/LTR languages, accessibility compliance'
    ],
    context: 'This lack of standards increased rework and made cross-team collaboration harder.'
  },
  de: {
    title: 'Problem und Einschränkungen',
    problemsTitle: 'Probleme (Vorher)',
    constraintsTitle: 'Einschränkungen und Anforderungen',
    problems: [
      'Visuelle Inkonsistenzen über Produkte und Plattformen hinweg',
      'Wiederholte Designentscheidungen, die die Lieferung verlangsamen',
      'Keine gemeinsame Sprache zwischen Design und Engineering'
    ],
    constraints: [
      'Muss 4+ Marken mit unterschiedlichen Identitäten unterstützen',
      'Android und Web mit nativen Plattformkonventionen',
      'RTL/LTR-Sprachen, Einhaltung der Barrierefreiheit'
    ],
    context: 'Dieser Mangel an Standards erhöhte die Nacharbeit und erschwerte die teamübergreifende Zusammenarbeit.'
  }
};

export function ProblemConstraints({ language }: ProblemConstraintsProps) {
  const t = translations[language];
  
  return (
    <section className="py-16 max-w-[1200px]">
      <h2 className="text-[clamp(1.5rem,3vw,2rem)] text-[#ffabf1] mb-12">
        {t.title}
      </h2>
      
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Problems */}
        <div className="flex flex-col gap-6 bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-8">
          <h3 className="text-xl text-[#ffabf1]">{t.problemsTitle}</h3>
          <ul className="flex flex-col gap-4">
            {t.problems.map((problem, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-[#ffabf1] mt-1">•</span>
                <span className="text-[#e3e2e6] leading-relaxed">{problem}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Constraints */}
        <div className="flex flex-col gap-6 bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-8">
          <h3 className="text-xl text-[#ffabf1]">{t.constraintsTitle}</h3>
          <ul className="flex flex-col gap-4">
            {t.constraints.map((constraint, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-[#ffabf1] mt-1">•</span>
                <span className="text-[#e3e2e6] leading-relaxed">{constraint}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      {/* Context */}
      <p className="text-[#e3e2e6] leading-relaxed italic mt-6">
        {t.context}
      </p>
    </section>
  );
}