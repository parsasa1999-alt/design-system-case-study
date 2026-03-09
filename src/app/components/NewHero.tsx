import { Language } from '../App';
import { Layers, Users, Coins, Clock } from 'lucide-react';
import heroImage from "../../assets/img-nik-hero.png";

interface MetricCardProps {
  label: string;
  value: string;
  note?: string;
  icon: React.ComponentType<{ size?: number }>;
}

function MetricCard({ label, value, note, icon: Icon }: MetricCardProps) {
  return (
    <div className="flex flex-col gap-2 bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-6">
      <div className="flex items-center gap-2 text-[#ffabf1]">
        <Icon size={20} />
        <span className="text-sm font-semibold">{label}</span>
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
      {note && <p className="text-xs text-[#e3e2e6]/70 italic">{note}</p>}
    </div>
  );
}

interface NewHeroProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Defining Three Brands,',
    titleLine2: 'Unified by One System',
    valueStatement: 'Building a scalable, multi-brand design system to unify experiences across products while maintaining distinct brand identities.',
    snapshotTitle: 'Project Snapshot',
    chips: [
      { label: 'Role', value: 'Visual Designer, Design Chapter Lead Assistant' },
      { label: 'Team', value: '3 designers, 5 engineers' },
      { label: 'Platforms', value: 'Web, iOS, Android' },
      { label: 'Deliverables', value: 'Design system, tokens, documentation' },
      { label: 'Timeframe', value: '18 months (2022–2024)' }
    ],
    metricsTitle: 'Key Metrics',
    metrics: [
      { label: 'Components', value: '120+', note: 'Cross-platform coverage', icon: Layers },
      { label: 'Adoption', value: '85%', note: 'Team usage after 6 months', icon: Users },
      { label: 'Design Tokens', value: '450+', note: 'Semantic & reference tokens', icon: Coins },
      { label: 'Time Saved', value: '40%', note: 'Reduction in design time', icon: Clock }
    ],
    primaryCta: 'View key decisions',
    secondaryCta: 'See artifacts'
  },
  de: {
    title: 'Drei Marken definieren,',
    titleLine2: 'vereint durch ein System',
    valueStatement: 'Aufbau eines skalierbaren Multi-Brand-Designsystems zur Vereinheitlichung von Erfahrungen über Produkte hinweg bei gleichzeitiger Beibehaltung unterschiedlicher Markenidentitäten.',
    snapshotTitle: 'Projektüberblick',
    chips: [
      { label: 'Rolle', value: 'Visual Designer, Design Chapter Lead Assistant' },
      { label: 'Team', value: '3 Designer, 5 Engineers' },
      { label: 'Plattformen', value: 'Web, iOS, Android' },
      { label: 'Ergebnisse', value: 'Designsystem, Tokens, Dokumentation' },
      { label: 'Zeitrahmen', value: '18 Monate (2022–2024)' }
    ],
    metricsTitle: 'Wichtige Kennzahlen',
    metrics: [
      { label: 'Komponenten', value: '120+', note: 'Plattformübergreifende Abdeckung', icon: Layers },
      { label: 'Akzeptanz', value: '85%', note: 'Teamnutzung nach 6 Monaten', icon: Users },
      { label: 'Design-Tokens', value: '450+', note: 'Semantische & Referenz-Tokens', icon: Coins },
      { label: 'Zeitersparnis', value: '40%', note: 'Reduzierung der Designzeit', icon: Clock }
    ],
    primaryCta: 'Wichtige Entscheidungen ansehen',
    secondaryCta: 'Artefakte ansehen'
  }
};

export function NewHero({ language }: NewHeroProps) {
  const t = translations[language];
  
  return (
    <section id="snapshot" className="flex flex-col gap-12 py-16 relative">
      {/* Background Image with Fade Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0a2e] via-transparent to-[#1a0a2e]"></div>
        <img 
          src={heroImage} 
          alt="" 
          className="w-full h-full object-contain object-center"
        />
      </div>
      
      {/* Title & Value Statement */}
      <div className="flex flex-col gap-6 relative z-10">
        <h1 className="text-[clamp(2.5rem,6vw,4rem)] leading-[1.1] text-[#ffabf1] font-bold">
          {t.title}<br />
          {t.titleLine2}
        </h1>
        <p className="text-xl text-[#e3e2e6] leading-relaxed">
          {t.valueStatement}
        </p>
      </div>
      
      {/* Snapshot Chips */}
      <div className="flex flex-col gap-4 relative z-10">
        <h3 className="text-sm text-[#ffabf1] font-semibold uppercase tracking-wide">
          {t.snapshotTitle}
        </h3>
        <div className="flex flex-wrap gap-3">
          {t.chips.map((chip, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-[#2d1b4e]/30 border border-[#ffabf1]/20 rounded-full px-4 py-2"
            >
              <span className="text-[#ffabf1] text-sm font-semibold">{chip.label}:</span>
              <span className="text-[#e3e2e6] text-sm">{chip.value}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Metrics */}
      <div className="flex flex-col gap-6 relative z-10">
        <h3 className="text-sm text-[#ffabf1] font-semibold uppercase tracking-wide">
          {t.metricsTitle}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.metrics.map((metric, index) => (
            <MetricCard
              key={index}
              label={metric.label}
              value={metric.value}
              note={metric.note}
              icon={metric.icon}
            />
          ))}
        </div>
      </div>
      
      {/* CTAs */}
      <div className="flex flex-wrap gap-4 relative z-10">
        <a 
          href="#strategy"
          className="px-8 py-4 bg-[#ffabf1] text-[#1a0a2e] rounded-full hover:bg-[#ff9ee8] transition-colors font-semibold"
        >
          {t.primaryCta}
        </a>
        <a 
          href="#artifacts"
          className="px-8 py-4 bg-transparent border-2 border-[#ffabf1] text-[#ffabf1] rounded-full hover:bg-[#ffabf1]/10 transition-colors font-semibold"
        >
          {t.secondaryCta}
        </a>
      </div>
    </section>
  );
}