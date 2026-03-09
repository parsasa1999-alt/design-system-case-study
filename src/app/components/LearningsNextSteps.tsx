import { Language } from '../App';

interface LearningsNextStepsProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Learnings & Next Steps',
    whatWorkedTitle: 'What worked',
    whatImproveTitle: "What I'd improve",
    nextMilestonesTitle: 'Next milestones',
    learnings: [
      'Multi-brand scaling works best when tokens express intent (semantic) rather than raw values',
      'Documentation and examples drive adoption more than "perfect" component completeness',
      'Governance is necessary early—otherwise inconsistency returns through one-off additions'
    ]
  },
  de: {
    title: 'Erkenntnisse und nächste Schritte',
    whatWorkedTitle: 'Was funktioniert hat',
    whatImproveTitle: 'Was ich verbessern würde',
    nextMilestonesTitle: 'Nächste Meilensteine',
    learnings: [
      'Multi-Brand-Skalierung funktioniert am besten, wenn Tokens Absicht (semantisch) statt rohe Werte ausdrücken',
      'Dokumentation und Beispiele fördern die Akzeptanz mehr als „perfekte" Komponentenvollständigkeit',
      'Governance ist frühzeitig notwendig—sonst kehrt Inkonsistenz durch einmalige Ergänzungen zurück'
    ]
  }
};

export function LearningsNextSteps({ language }: LearningsNextStepsProps) {
  const t = translations[language];
  
  return (
    <section className="py-16 max-w-[1200px]">
      <h2 className="text-[clamp(1.5rem,3vw,2rem)] text-[#ffabf1] mb-12">
        {t.title}
      </h2>
      
      <div className="flex flex-col gap-8">
        {/* Subheadings */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-8">
          <h3 className="text-xl text-[#ffabf1]">{t.whatWorkedTitle}</h3>
          <h3 className="text-xl text-[#ffabf1]">{t.whatImproveTitle}</h3>
          <h3 className="text-xl text-[#ffabf1]">{t.nextMilestonesTitle}</h3>
        </div>
        
        {/* Learnings */}
        <ul className="flex flex-col gap-4">
          {t.learnings.map((learning, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-[#ffabf1] mt-1">→</span>
              <span className="text-[#e3e2e6] leading-relaxed">{learning}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}