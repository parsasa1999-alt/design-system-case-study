import { Language } from '../App';
import { Chip } from './Chip';
import { User, Grid3x3, Monitor, AlertCircle } from 'lucide-react';

interface HeroProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Building a Multi-Brand Design System at Scale',
    subtitle: 'As a Visual Designer and Design Chapter Lead Assistant, I helped establish brand foundations and a shared component system to reduce UI drift across 3 products (Web + Android).',
    chips: [
      { 
        icon: User,
        label: 'Role',
        items: ['Visual Designer (Brand Identity)', 'Design Chapter Lead Assistant']
      },
      { 
        icon: Grid3x3,
        label: 'Scope',
        items: ['3 products']
      },
      { 
        icon: Monitor,
        label: 'Platforms',
        items: ['Web + Android']
      },
      { 
        icon: AlertCircle,
        label: 'Complexity',
        items: ['4+ brands', 'RTL/LTR', 'Accessibility']
      }
    ],
    atAGlanceTitle: 'At a Glance',
    bullets: [
      'Unified UI patterns across three products into a shared system',
      'Tokenized foundations to support multiple brand identities and theming',
      'Standardized component states/variants for Web + Android conventions',
      'Improved design↔engineering alignment via documentation and handoff conventions'
    ],
    primaryCta: 'See Key Evidence',
    secondaryCta: 'Jump to Outcomes',
    linkCta: 'Open Figma Hub (Optional)'
  },
  de: {
    title: 'Aufbau eines Multi-Brand-Designsystems im großen Maßstab',
    subtitle: 'Als Visual Designer und Design Chapter Lead Assistant half ich dabei, Markenfundamente und ein gemeinsames Komponentensystem zu etablieren, um UI-Abweichungen über 3 Produkte hinweg (Web + Android) zu reduzieren.',
    chips: [
      { 
        icon: User,
        label: 'Rolle',
        items: ['Visual Designer (Markenidentität)', 'Design Chapter Lead Assistant']
      },
      { 
        icon: Grid3x3,
        label: 'Umfang',
        items: ['3 Produkte']
      },
      { 
        icon: Monitor,
        label: 'Plattformen',
        items: ['Web + Android']
      },
      { 
        icon: AlertCircle,
        label: 'Komplexität',
        items: ['4+ Marken', 'RTL/LTR', 'Barrierefreiheit']
      }
    ],
    atAGlanceTitle: 'Auf einen Blick',
    bullets: [
      'UI-Muster über drei Produkte hinweg in einem gemeinsamen System vereinheitlicht',
      'Tokenisierte Grundlagen zur Unterstützung mehrerer Markenidentitäten und Theming',
      'Standardisierte Komponentenzustände/-varianten für Web- und Android-Konventionen',
      'Verbesserte Design↔Engineering-Abstimmung durch Dokumentation und Übergabekonventionen'
    ],
    primaryCta: 'Wichtige Beweise ansehen',
    secondaryCta: 'Zu den Ergebnissen springen',
    linkCta: 'Figma Hub öffnen (Optional)'
  }
};

export function Hero({ language }: HeroProps) {
  const t = translations[language];
  
  return (
    <section className="flex flex-col items-start text-left py-24 gap-8 max-w-[1200px]">
      {/* Title */}
      <h1 className="text-[clamp(2rem,5vw,3.5rem)] leading-tight text-[#ffabf1]">
        {t.title}
      </h1>
      
      {/* Subtitle */}
      <p className="text-lg text-[#e3e2e6] leading-relaxed">
        {t.subtitle}
      </p>
      
      {/* Chips with Icons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {t.chips.map((chip, index) => {
          const Icon = chip.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-3 bg-[#2d1b4e]/30 border border-[#ffabf1]/20 rounded-xl p-4"
            >
              <Icon className="text-[#ffabf1] flex-shrink-0 mt-1" size={20} />
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-[#ffabf1] font-semibold text-sm">{chip.label}</span>
                <div className="flex flex-wrap gap-2">
                  {chip.items.map((item, idx) => (
                    <span key={idx} className="text-[#e3e2e6] text-sm leading-relaxed">
                      {item}{idx < chip.items.length - 1 ? ' •' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* At a Glance */}
      <div className="flex flex-col gap-6 w-full mt-8 bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-8">
        <h3 className="text-xl text-[#ffabf1]">{t.atAGlanceTitle}</h3>
        <ul className="flex flex-col gap-4">
          {t.bullets.map((bullet, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-[#ffabf1] mt-1">•</span>
              <span className="text-[#e3e2e6] leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* CTAs */}
      <div className="flex flex-wrap items-center gap-4 mt-4">
        <a 
          href="#key-evidence"
          className="px-8 py-4 bg-[#ffabf1] text-[#1a0a2e] rounded-full hover:bg-[#ff9ee8] transition-colors font-semibold"
        >
          {t.primaryCta}
        </a>
        <a 
          href="#outcomes"
          className="px-8 py-4 bg-transparent border-2 border-[#ffabf1] text-[#ffabf1] rounded-full hover:bg-[#ffabf1]/10 transition-colors font-semibold"
        >
          {t.secondaryCta}
        </a>
        <a href="#appendix" className="text-[#ffabf1] hover:underline px-4">
          {t.linkCta} →
        </a>
      </div>
    </section>
  );
}