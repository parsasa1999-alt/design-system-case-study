import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Language } from '../App';

interface AppendixProps {
  language: Language;
}

const translations = {
  en: {
    title: 'Appendix',
    figmaHubTitle: 'Figma Hub (by product)',
    inventoryTitle: 'Inventory snapshots (components/tokens)',
    measurementTitle: 'Measurement notes (if any)',
    tableHeaders: {
      product: 'Product',
      comps: 'Comps / UI files',
      recipes: 'Recipes library',
      brand: 'Brand guidelines',
      inventory: 'Inventory snapshot',
      notes: 'Notes'
    },
    products: {
      nebulox: {
        name: 'Nebulox',
        comps: 'Parsa - Nebulox Comps',
        compsUrl: 'https://www.figma.com/design/Yem9CuV1MAyu1vGjAJd560/Parsa---Nebulox-Comps--Copy-?m=auto&t=xO41HsFWWQirbI2W-6',
        recipes: 'Parsa - Nebulox Recipes Library',
        recipesUrl: 'https://www.figma.com/design/1g5iQb4FVB1wg0UG1ktMWm/Parsa---Nebulox-Recipes-Library--Copy-?m=auto&t=xO41HsFWWQirbI2W-1',
        brand: 'Parsa - Nebulox Brand Guidelines',
        brandUrl: 'https://www.figma.com/design/D5S7ozJCiWM1en0WuuLuvy/Parsa---Nebulox-Brand-Guidelines--Copy-?m=auto&t=xO41HsFWWQirbI2W-1',
        inventory: 'TBD (add component/token count screenshot)',
        notes: 'Links provided; ensure access permissions for reviewers.'
      },
      nikpardakht: {
        name: 'Nikpardakht',
        comps: 'TBD (add link)',
        recipes: 'TBD',
        brand: 'TBD',
        inventory: 'TBD',
        notes: 'Add one example screen + one shared component page.'
      },
      hiexchange: {
        name: 'Hi.Exchange',
        comps: 'TBD (add link)',
        recipes: 'TBD',
        brand: 'TBD',
        inventory: 'TBD',
        notes: 'Add one RTL/LTR example if applicable.'
      }
    },
    inventoryProof: {
      title: 'Inventory proof',
      components: 'Components: ____ (screenshot link)',
      tokens: 'Tokens/Variables: ____ (screenshot link)',
      method: 'Measurement method (if any): ____ (tool/source + timeframe)'
    }
  },
  de: {
    title: 'Anhang',
    figmaHubTitle: 'Figma Hub (nach Produkt)',
    inventoryTitle: 'Inventar-Schnappschüsse (Komponenten/Tokens)',
    measurementTitle: 'Messbemerkungen (falls vorhanden)',
    tableHeaders: {
      product: 'Produkt',
      comps: 'Komps / UI-Dateien',
      recipes: 'Rezeptbibliothek',
      brand: 'Markenrichtlinien',
      inventory: 'Inventar-Schnappschuss',
      notes: 'Notizen'
    },
    products: {
      nebulox: {
        name: 'Nebulox',
        comps: 'Parsa - Nebulox Komps',
        compsUrl: 'https://www.figma.com/design/Yem9CuV1MAyu1vGjAJd560/Parsa---Nebulox-Comps--Copy-?m=auto&t=xO41HsFWWQirbI2W-6',
        recipes: 'Parsa - Nebulox Rezeptbibliothek',
        recipesUrl: 'https://www.figma.com/design/1g5iQb4FVB1wg0UG1ktMWm/Parsa---Nebulox-Recipes-Library--Copy-?m=auto&t=xO41HsFWWQirbI2W-1',
        brand: 'Parsa - Nebulox Markenrichtlinien',
        brandUrl: 'https://www.figma.com/design/D5S7ozJCiWM1en0WuuLuvy/Parsa---Nebulox-Brand-Guidelines--Copy-?m=auto&t=xO41HsFWWQirbI2W-1',
        inventory: 'TBD (Komponenten-/Token-Anzahl-Screenshot hinzufügen)',
        notes: 'Links bereitgestellt; Zugriffsberechtigungen für Prüfer sicherstellen.'
      },
      nikpardakht: {
        name: 'Nikpardakht',
        comps: 'TBD (Link hinzufügen)',
        recipes: 'TBD',
        brand: 'TBD',
        inventory: 'TBD',
        notes: 'Ein Beispielbildschirm + eine gemeinsame Komponentenseite hinzufügen.'
      },
      hiexchange: {
        name: 'Hi.Exchange',
        comps: 'TBD (Link hinzufügen)',
        recipes: 'TBD',
        brand: 'TBD',
        inventory: 'TBD',
        notes: 'Ein RTL/LTR-Beispiel hinzufügen, falls zutreffend.'
      }
    },
    inventoryProof: {
      title: 'Inventarnachweis',
      components: 'Komponenten: ____ (Screenshot-Link)',
      tokens: 'Tokens/Variablen: ____ (Screenshot-Link)',
      method: 'Messmethode (falls vorhanden): ____ (Tool/Quelle + Zeitrahmen)'
    }
  }
};

export function Appendix({ language }: AppendixProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = translations[language];
  
  return (
    <section className="py-16 border-t border-[#ffabf1]/20 max-w-[1200px]" id="appendix">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-left group mb-12"
      >
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] text-[#ffabf1]">
          {t.title}
        </h2>
        {isExpanded ? (
          <ChevronUp className="text-[#ffabf1] group-hover:translate-y-[-4px] transition-transform" size={32} />
        ) : (
          <ChevronDown className="text-[#ffabf1] group-hover:translate-y-1 transition-transform" size={32} />
        )}
      </button>
      
      {isExpanded && (
        <div className="flex flex-col gap-12">
          {/* Section Subheadings */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl text-[#ffabf1]">{t.figmaHubTitle}</h3>
            <h3 className="text-xl text-[#ffabf1]">{t.inventoryTitle}</h3>
            <h3 className="text-xl text-[#ffabf1]">{t.measurementTitle}</h3>
          </div>
          
          {/* Figma Hub Table */}
          <div className="overflow-x-auto bg-[#2d1b4e]/20 border border-[#ffabf1]/10 rounded-xl">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-[#ffabf1]/20">
                  <th className="text-left py-3 px-4 text-[#ffabf1] text-sm font-semibold">{t.tableHeaders.product}</th>
                  <th className="text-left py-3 px-4 text-[#ffabf1] text-sm font-semibold">{t.tableHeaders.comps}</th>
                  <th className="text-left py-3 px-4 text-[#ffabf1] text-sm font-semibold">{t.tableHeaders.recipes}</th>
                  <th className="text-left py-3 px-4 text-[#ffabf1] text-sm font-semibold">{t.tableHeaders.brand}</th>
                  <th className="text-left py-3 px-4 text-[#ffabf1] text-sm font-semibold">{t.tableHeaders.inventory}</th>
                  <th className="text-left py-3 px-4 text-[#ffabf1] text-sm font-semibold">{t.tableHeaders.notes}</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(t.products).map(([key, product]) => (
                  <tr key={key} className="border-b border-[#ffabf1]/10 last:border-0">
                    <td className="py-4 px-4 text-[#e3e2e6] font-semibold">{product.name}</td>
                    <td className="py-4 px-4">
                      {product.compsUrl ? (
                        <a 
                          href={product.compsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#ffabf1] hover:underline flex items-center gap-2 text-sm"
                        >
                          {product.comps}
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="text-[#e3e2e6] text-sm">{product.comps}</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {product.recipesUrl ? (
                        <a 
                          href={product.recipesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#ffabf1] hover:underline flex items-center gap-2 text-sm"
                        >
                          {product.recipes}
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="text-[#e3e2e6] text-sm">{product.recipes}</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {product.brandUrl ? (
                        <a 
                          href={product.brandUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#ffabf1] hover:underline flex items-center gap-2 text-sm"
                        >
                          {product.brand}
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="text-[#e3e2e6] text-sm">{product.brand}</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-[#e3e2e6] text-sm">{product.inventory}</td>
                    <td className="py-4 px-4 text-[#e3e2e6] text-sm">{product.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Inventory Proof */}
          <div className="bg-[#2d1b4e]/30 rounded-2xl p-6 border border-[#ffabf1]/10">
            <h4 className="text-lg text-[#ffabf1] mb-4">{t.inventoryProof.title}</h4>
            <ul className="flex flex-col gap-2 text-[#e3e2e6] text-sm">
              <li>- {t.inventoryProof.components}</li>
              <li>- {t.inventoryProof.tokens}</li>
              <li>- {t.inventoryProof.method}</li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}