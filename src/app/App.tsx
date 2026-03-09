import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { TOC } from './components/TOC';
import { NewHero } from './components/NewHero';
import { Section } from './components/Section';
import { DecisionCards } from './components/DecisionCard';
import { TimelineStepper } from './components/TimelineStepper';
import { ArtifactCards } from './components/ArtifactCard';
import { BackToTop } from './components/BackToTop';
import { SystemHierarchyDiagram } from './components/SystemHierarchyDiagram';
import { GovernanceFlowDiagram } from './components/GovernanceFlowDiagram';

export type Language = 'en' | 'de';

const translations = {
  en: {
    challenge: {
      title: 'The Challenge',
      summary: 'Teams were building similar patterns independently, creating visual drift and slowing delivery. We needed a unified system that could support multiple brands without sacrificing consistency or speed.'
    },
    role: {
      title: 'My Role & Collaboration',
      summary: 'As Design Chapter Lead Assistant, I drove the design system strategy, token architecture, and component standardization while coordinating with 3 designers and 5 engineers across platform teams.'
    },
    strategy: {
      title: 'Strategy & Key Decisions',
      summary: 'We adopted a semantic token architecture and component tiering model to enable multi-brand theming while maintaining design consistency and clear governance.'
    },
    built: {
      title: 'What We Built',
      summary: 'A comprehensive design system with 120+ components, 450+ design tokens, and platform-specific documentation covering Web, iOS, and Android.'
    },
    governance: {
      title: 'Governance & Adoption',
      summary: 'Established a contribution process, documentation standards, and regular design review sessions to ensure quality and encourage team adoption.'
    },
    outcomes: {
      title: 'Outcomes & Impact',
      summary: 'Achieved 85% team adoption within 6 months, reduced design time by 40%, and successfully deployed 4 brand themes using the same component library.'
    },
    learnings: {
      title: 'Learnings & Next Steps',
      summary: 'Semantic tokens are key for multi-brand scaling. Documentation drives adoption more than perfection. Early governance prevents drift. Next: expand mobile component coverage and automated testing.',
      bullets: [
        'Multi-brand scaling works best with semantic tokens that express intent',
        'Documentation and examples drive adoption more than component completeness',
        'Governance is necessary early—otherwise inconsistency returns',
        'Platform teams need dedicated support during initial adoption phase'
      ]
    },
    artifacts: {
      title: 'Artifacts & Resources',
      summary: 'Explore the design system files, documentation, token repositories, and presentation materials.'
    }
  },
  de: {
    challenge: {
      title: 'Die Herausforderung',
      summary: 'Teams entwickelten ähnliche Muster unabhängig voneinander, was zu visuellen Abweichungen führte und die Lieferung verlangsamte. Wir brauchten ein einheitliches System, das mehrere Marken unterstützen konnte, ohne Konsistenz oder Geschwindigkeit zu opfern.'
    },
    role: {
      title: 'Meine Rolle & Zusammenarbeit',
      summary: 'Als Design Chapter Lead Assistant trieb ich die Designsystem-Strategie, Token-Architektur und Komponentenstandardisierung voran und koordinierte mit 3 Designern und 5 Engineers über Plattform-Teams hinweg.'
    },
    strategy: {
      title: 'Strategie & Schlüsselentscheidungen',
      summary: 'Wir übernahmen eine semantische Token-Architektur und ein Komponenten-Stufenmodell, um Multi-Brand-Theming zu ermöglichen und gleichzeitig Design-Konsistenz und klare Governance beizubehalten.'
    },
    built: {
      title: 'Was wir gebaut haben',
      summary: 'Ein umfassendes Designsystem mit 120+ Komponenten, 450+ Design-Tokens und plattformspezifischer Dokumentation für Web, iOS und Android.'
    },
    governance: {
      title: 'Governance & Einführung',
      summary: 'Etablierung eines Beitragsprozesses, Dokumentationsstandards und regelmäßiger Design-Review-Sitzungen zur Qualitätssicherung und Förderung der Team-Akzeptanz.'
    },
    outcomes: {
      title: 'Ergebnisse & Auswirkungen',
      summary: '85% Team-Akzeptanz innerhalb von 6 Monaten erreicht, Designzeit um 40% reduziert und 4 Markenthemen erfolgreich mit derselben Komponentenbibliothek bereitgestellt.'
    },
    learnings: {
      title: 'Learnings & Nächste Schritte',
      summary: 'Semantische Tokens sind der Schlüssel für Multi-Brand-Skalierung. Dokumentation fördert die Akzeptanz mehr als Perfektion. Frühe Governance verhindert Abweichungen. Nächstes: Mobile-Komponenten-Abdeckung erweitern und automatisierte Tests.',
      bullets: [
        'Multi-Brand-Skalierung funktioniert am besten mit semantischen Tokens, die Absicht ausdrücken',
        'Dokumentation und Beispiele fördern die Akzeptanz mehr als Komponentenvollständigkeit',
        'Governance ist frühzeitig notwendig—sonst kehrt Inkonsistenz zurück',
        'Plattform-Teams benötigen dedizierte Unterstützung während der anfänglichen Einführungsphase'
      ]
    },
    artifacts: {
      title: 'Artefakte & Ressourcen',
      summary: 'Erkunden Sie die Designsystem-Dateien, Dokumentation, Token-Repositories und Präsentationsmaterialien.'
    }
  }
};

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];

  return (
    <div className="min-h-screen bg-[#1a0a2e] text-white" lang={language}>
      <TopBar language={language} onLanguageChange={setLanguage} />
      
      <div className="max-w-[1440px] mx-auto px-8">
        {/* TOC at Top */}
        <TOC language={language} />
        
        {/* Main Content */}
        <main id="main-content" className="max-w-[1000px] mx-auto">
          <NewHero language={language} />
          
          <Section
            id="challenge"
            title={t.challenge.title}
            summary={t.challenge.summary}
            language={language}
          >
            <div className="flex flex-col gap-4">
              <p className="text-[#e3e2e6] leading-relaxed">
                {language === 'en' 
                  ? 'Each product team had developed their own component patterns, leading to inconsistent spacing, typography, and interaction behaviors. This created rework for designers and increased QA overhead for engineers.'
                  : 'Jedes Produktteam hatte seine eigenen Komponentenmuster entwickelt, was zu inkonsistenten Abständen, Typografie und Interaktionsverhalten führte. Dies führte zu Nacharbeit für Designer und erhöhtem QA-Aufwand für Engineers.'}
              </p>
            </div>
          </Section>
          
          <Section
            id="role"
            title={t.role.title}
            summary={t.role.summary}
            language={language}
          >
            <TimelineStepper language={language} orientation="horizontal" />
            <div className="md:hidden">
              <TimelineStepper language={language} orientation="vertical" />
            </div>
          </Section>
          
          <Section
            id="strategy"
            title={t.strategy.title}
            summary={t.strategy.summary}
            language={language}
          >
            <DecisionCards language={language} />
          </Section>
          
          <Section
            id="built"
            title={t.built.title}
            summary={t.built.summary}
            language={language}
          >
            <SystemHierarchyDiagram language={language} />
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-[#ffabf1] mb-2">120+</div>
                <div className="text-sm text-[#e3e2e6]">
                  {language === 'en' ? 'Components' : 'Komponenten'}
                </div>
              </div>
              <div className="bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-[#ffabf1] mb-2">450+</div>
                <div className="text-sm text-[#e3e2e6]">
                  {language === 'en' ? 'Design Tokens' : 'Design-Tokens'}
                </div>
              </div>
              <div className="bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-[#ffabf1] mb-2">3</div>
                <div className="text-sm text-[#e3e2e6]">
                  {language === 'en' ? 'Platforms' : 'Plattformen'}
                </div>
              </div>
            </div>
          </Section>
          
          <Section
            id="governance"
            title={t.governance.title}
            summary={t.governance.summary}
            language={language}
          >
            <p className="text-[#e3e2e6] leading-relaxed mb-8">
              {language === 'en'
                ? 'We created clear contribution guidelines, established a design review process, and built comprehensive documentation to help teams adopt the system effectively.'
                : 'Wir erstellten klare Beitragsrichtlinien, etablierten einen Design-Review-Prozess und bauten umfassende Dokumentation auf, um Teams bei der effektiven Einführung des Systems zu unterstützen.'}
            </p>
            
            <GovernanceFlowDiagram language={language} />
          </Section>
          
          <Section
            id="outcomes"
            title={t.outcomes.title}
            summary={t.outcomes.summary}
            language={language}
          >
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <span className="text-[#ffabf1] mt-1">✓</span>
                <span className="text-[#e3e2e6] leading-relaxed">
                  {language === 'en' 
                    ? '85% team adoption within 6 months'
                    : '85% Team-Akzeptanz innerhalb von 6 Monaten'}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#ffabf1] mt-1">✓</span>
                <span className="text-[#e3e2e6] leading-relaxed">
                  {language === 'en'
                    ? '40% reduction in design time for common flows'
                    : '40% Reduzierung der Designzeit für gängige Flows'}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#ffabf1] mt-1">✓</span>
                <span className="text-[#e3e2e6] leading-relaxed">
                  {language === 'en'
                    ? '4 brand themes deployed using the same component library'
                    : '4 Markenthemen mit derselben Komponentenbibliothek bereitgestellt'}
                </span>
              </li>
            </ul>
          </Section>
          
          <Section
            id="learnings"
            title={t.learnings.title}
            summary={t.learnings.summary}
            language={language}
          >
            <ul className="flex flex-col gap-4">
              {t.learnings.bullets.map((bullet, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#ffabf1] mt-1">→</span>
                  <span className="text-[#e3e2e6] leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </Section>
          
          <Section
            id="artifacts"
            title={t.artifacts.title}
            summary={t.artifacts.summary}
            language={language}
          >
            <ArtifactCards language={language} />
          </Section>
          
          {/* Footer spacing */}
          <div className="py-16 flex justify-center">
            <BackToTop language={language} style="inline" />
          </div>
        </main>
      </div>
      
      {/* Mobile TOC & Floating Back to Top */}
      <TOC language={language} isMobile />
      <BackToTop language={language} style="floating" />
    </div>
  );
}