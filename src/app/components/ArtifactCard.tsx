import { ExternalLink, FileText, Code, Presentation } from 'lucide-react';
import { Language } from '../App';

interface ArtifactCardProps {
  type: 'figma' | 'docs' | 'repo' | 'slides';
  title: string;
  description: string;
  url: string;
}

const typeConfig = {
  figma: { icon: FileText, label: 'Figma', color: 'text-purple-400' },
  docs: { icon: FileText, label: 'Docs', color: 'text-blue-400' },
  repo: { icon: Code, label: 'Repository', color: 'text-green-400' },
  slides: { icon: Presentation, label: 'Slides', color: 'text-orange-400' }
};

export function ArtifactCard({ type, title, description, url }: ArtifactCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;
  
  return (
    <div className="flex flex-col gap-4 bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl p-6 hover:border-[#ffabf1]/30 transition-colors group">
      {/* Type tag */}
      <div className="flex items-center gap-2">
        <Icon className={config.color} size={16} />
        <span className={`text-xs font-semibold ${config.color}`}>{config.label}</span>
      </div>
      
      {/* Content */}
      <div className="flex flex-col gap-2">
        <h4 className="text-[#ffabf1] font-semibold">{title}</h4>
        <p className="text-[#e3e2e6] text-sm leading-relaxed">{description}</p>
      </div>
      
      {/* Link */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-[#ffabf1] hover:underline text-sm font-semibold mt-auto"
      >
        View artifact
        <ExternalLink size={14} />
      </a>
    </div>
  );
}

// Simple card for main company - no hero asset
export function MainCompanyCard({ type, title, description, url }: ArtifactCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;
  
  return (
    <div className="flex flex-col gap-4 bg-gradient-to-br from-[#ffabf1]/10 to-[#2d1b4e]/20 border-2 border-[#ffabf1]/30 rounded-xl p-8 hover:border-[#ffabf1]/50 transition-all hover:shadow-lg hover:shadow-[#ffabf1]/20">
      {/* Type tag */}
      <div className="flex items-center gap-2">
        <Icon className={config.color} size={20} />
        <span className={`text-sm font-semibold ${config.color}`}>{config.label}</span>
      </div>
      
      {/* Content */}
      <div className="flex flex-col gap-3">
        <h4 className="text-[#ffabf1] text-xl font-bold">{title}</h4>
        <p className="text-[#e3e2e6] leading-relaxed">{description}</p>
      </div>
      
      {/* Link */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-[#ffabf1] hover:underline font-semibold mt-auto group-hover:gap-3 transition-all"
      >
        View artifact
        <ExternalLink size={16} />
      </a>
    </div>
  );
}

interface ArtifactCardsProps {
  language: Language;
}

const translations = {
  en: {
    products: [
      {
        name: 'Nebulox.io',
        artifacts: [
          {
            type: 'figma' as const,
            title: 'Component Library',
            description: 'Complete component library with variants and states for Nebulox platform.',
            url: 'https://www.figma.com/design/OaNgcYd4rnxLrIKUhphcsk/Parsa---Nebulox-Component-Library--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          },
          {
            type: 'figma' as const,
            title: 'Style Guide',
            description: 'Visual style guidelines including typography, colors, and spacing.',
            url: 'https://www.figma.com/design/1N7nPM3s1rQ4SkFpigz29q/Parsa---Nebulox-Style-Guide--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          },
          {
            type: 'figma' as const,
            title: 'Comps',
            description: 'High-fidelity compositions and screen designs for Nebulox.',
            url: 'https://www.figma.com/design/Yem9CuV1MAyu1vGjAJd560/Parsa---Nebulox-Comps--Copy-?m=auto&t=xO41HsFWWQirbI2W-6'
          },
          {
            type: 'figma' as const,
            title: 'Recipes Library',
            description: 'Common UI patterns and component recipes.',
            url: 'https://www.figma.com/design/1g5iQb4FVB1wg0UG1ktMWm/Parsa---Nebulox-Recipes-Library--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          },
          {
            type: 'figma' as const,
            title: 'Brand Guidelines',
            description: 'Brand identity guidelines and asset usage rules.',
            url: 'https://www.figma.com/design/D5S7ozJCiWM1en0WuuLuvy/Parsa---Nebulox-Brand-Guidelines--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          }
        ]
      },
      {
        name: 'Nikpardakht.com',
        artifacts: [
          {
            type: 'figma' as const,
            title: 'Component Library',
            description: 'Payment-focused components and patterns for Nikpardakht.',
            url: 'https://www.figma.com/design/Oee7lZXBzGa6kLdW77JWxv/Parsa---Nik-Pardakht-Component-Library?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Style Guide',
            description: 'Visual design system documentation and usage guidelines.',
            url: 'https://www.figma.com/design/AYtCOxhB6EERMEmfMdtK9p/Parsa---Nik-Pardakht-Style-Guide?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Brand Guidelines',
            description: 'Brand identity guidelines and asset usage rules for Nikpardakht.',
            url: 'https://www.figma.com/design/JnleURpmSUa1ImlTjcf7O4/Parsa---Nik-Pardakht-Brand-Guidelines?m=auto&t=Y64O7oKIEjiehwi6-1'
          }
        ]
      },
      {
        name: 'Hi.exchange',
        artifacts: [
          {
            type: 'figma' as const,
            title: 'Component Library',
            description: 'Crypto exchange components with real-time data visualizations.',
            url: 'https://www.figma.com/design/2ZiG2ITHAPHE3xuPlXGbXS/Parsa---HiExchange-Component-Library?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Style Guide',
            description: 'Design system guidelines for Hi.exchange platform.',
            url: 'https://www.figma.com/design/BP4R3S1J7935gdJ2NJeO1S/Parsa---HiExchange-Style-Guide?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Comps',
            description: 'Trading interface compositions and dashboard designs.',
            url: 'https://www.figma.com/design/r5A8rRmuN0bvjAh9obiUyf/Parsa---HiExchange-Comps?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Recipes Library',
            description: 'Common UI patterns and component recipes for exchange platform.',
            url: 'https://www.figma.com/design/vsvpz9LDdH65GCcC0aGjd7/Parsa---HiExchange-Recipes-Library?m=auto&t=Y64O7oKIEjiehwi6-1'
          }
        ]
      }
    ],
    mainCompany: {
      name: 'Nikandish',
      label: 'Nikandish Group',
      artifacts: [
        {
          type: 'figma' as const,
          title: 'Style Guide',
          description: 'Main company design system guidelines and visual standards.',
          url: 'https://www.figma.com/design/mfX3Gr9bQmIyU9BFhqiNJ2/Parsa---Nik-Andish-Style-Guide?m=auto&t=Y64O7oKIEjiehwi6-1'
        }
      ]
    }
  },
  de: {
    products: [
      {
        name: 'Nebulox.io',
        artifacts: [
          {
            type: 'figma' as const,
            title: 'Komponentenbibliothek',
            description: 'Komplette Komponentenbibliothek mit Varianten und Zuständen für die Nebulox-Plattform.',
            url: 'https://www.figma.com/design/OaNgcYd4rnxLrIKUhphcsk/Parsa---Nebulox-Component-Library--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          },
          {
            type: 'figma' as const,
            title: 'Style Guide',
            description: 'Visuelle Stilrichtlinien einschließlich Typografie, Farben und Abständen.',
            url: 'https://www.figma.com/design/1N7nPM3s1rQ4SkFpigz29q/Parsa---Nebulox-Style-Guide--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          },
          {
            type: 'figma' as const,
            title: 'Comps',
            description: 'Hohe Fidelität-Kompositionen und Bildschirmdesigns für Nebulox.',
            url: 'https://www.figma.com/design/Yem9CuV1MAyu1vGjAJd560/Parsa---Nebulox-Comps--Copy-?m=auto&t=xO41HsFWWQirbI2W-6'
          },
          {
            type: 'figma' as const,
            title: 'Recipes Library',
            description: 'Gängige UI-Muster und Komponentenrezepte.',
            url: 'https://www.figma.com/design/1g5iQb4FVB1wg0UG1ktMWm/Parsa---Nebulox-Recipes-Library--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          },
          {
            type: 'figma' as const,
            title: 'Markenrichtlinien',
            description: 'Markenidentitätsrichtlinien und Regeln für die Verwendung von Assets.',
            url: 'https://www.figma.com/design/D5S7ozJCiWM1en0WuuLuvy/Parsa---Nebulox-Brand-Guidelines--Copy-?m=auto&t=xO41HsFWWQirbI2W-1'
          }
        ]
      },
      {
        name: 'Nikpardakht.com',
        artifacts: [
          {
            type: 'figma' as const,
            title: 'Komponentenbibliothek',
            description: 'Zahlungsorientierte Komponenten und Muster für Nikpardakht.',
            url: 'https://www.figma.com/design/Oee7lZXBzGa6kLdW77JWxv/Parsa---Nik-Pardakht-Component-Library?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Style Guide',
            description: 'Dokumentation des visuellen Designsystems und Nutzungsrichtlinien.',
            url: 'https://www.figma.com/design/AYtCOxhB6EERMEmfMdtK9p/Parsa---Nik-Pardakht-Style-Guide?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Markenrichtlinien',
            description: 'Markenidentitätsrichtlinien und Regeln für die Verwendung von Assets für Nikpardakht.',
            url: 'https://www.figma.com/design/JnleURpmSUa1ImlTjcf7O4/Parsa---Nik-Pardakht-Brand-Guidelines?m=auto&t=Y64O7oKIEjiehwi6-1'
          }
        ]
      },
      {
        name: 'Hi.exchange',
        artifacts: [
          {
            type: 'figma' as const,
            title: 'Komponentenbibliothek',
            description: 'Krypto-Exchange-Komponenten mit Echtzeit-Datenvisualisierungen.',
            url: 'https://www.figma.com/design/2ZiG2ITHAPHE3xuPlXGbXS/Parsa---HiExchange-Component-Library?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Style Guide',
            description: 'Designsystem-Richtlinien für Hi.exchange-Plattform.',
            url: 'https://www.figma.com/design/BP4R3S1J7935gdJ2NJeO1S/Parsa---HiExchange-Style-Guide?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Comps',
            description: 'Trading-Interface-Kompositionen und Dashboard-Designs.',
            url: 'https://www.figma.com/design/r5A8rRmuN0bvjAh9obiUyf/Parsa---HiExchange-Comps?m=auto&t=Y64O7oKIEjiehwi6-1'
          },
          {
            type: 'figma' as const,
            title: 'Recipes Library',
            description: 'Gängige UI-Muster und Komponentenrezepte für Exchange-Plattform.',
            url: 'https://www.figma.com/design/vsvpz9LDdH65GCcC0aGjd7/Parsa---HiExchange-Recipes-Library?m=auto&t=Y64O7oKIEjiehwi6-1'
          }
        ]
      }
    ],
    mainCompany: {
      name: 'Nikandish',
      label: 'Nikandish Group',
      artifacts: [
        {
          type: 'figma' as const,
          title: 'Style Guide',
          description: 'Hauptunternehmensdesignsystemrichtlinien und visuelle Standards.',
          url: 'https://www.figma.com/design/mfX3Gr9bQmIyU9BFhqiNJ2/Parsa---Nik-Andish-Style-Guide?m=auto&t=Y64O7oKIEjiehwi6-1'
        }
      ]
    }
  }
};

export function ArtifactCards({ language }: ArtifactCardsProps) {
  const t = translations[language];
  
  return (
    <div className="flex flex-col gap-12">
      {t.products.map((product, index) => (
        <div key={index} className="flex flex-col gap-6">
          <h3 className="text-2xl text-[#ffabf1] font-bold">{product.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.artifacts.map((artifact, artifactIndex) => (
              <ArtifactCard
                key={artifactIndex}
                type={artifact.type}
                title={artifact.title}
                description={artifact.description}
                url={artifact.url}
              />
            ))}
          </div>
        </div>
      ))}
      <div className="flex flex-col gap-6">
        <h3 className="text-2xl text-[#ffabf1] font-bold">{t.mainCompany.label}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.mainCompany.artifacts.map((artifact, artifactIndex) => (
            <MainCompanyCard
              key={artifactIndex}
              type={artifact.type}
              title={artifact.title}
              description={artifact.description}
              url={artifact.url}
            />
          ))}
        </div>
      </div>
    </div>
  );
}