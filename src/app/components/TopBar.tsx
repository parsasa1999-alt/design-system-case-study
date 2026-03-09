import { Language } from '../App';
import img9Ed17A6D5E1D4F4A9F42A810C2B8Ae7C1105C1 from "../../assets/parsa-logo.svg";
import { imgEllipse2 } from "../../imports/svg-eviza";

interface TopBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const translations = {
  en: {
    home: 'Home',
    projects: 'Projects',
    contact: 'Contact',
    cv: 'My CV'
  },
  de: {
    home: 'Home',
    projects: 'Projekte',
    contact: 'Kontakt',
    cv: 'Mein CV'
  }
};

function MaskGroup() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[20px_20px] ml-0 mt-0 relative row-1 size-[20px]" style={{ maskImage: `url('${imgEllipse2}')` }}>
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <circle cx="10" cy="10" fill="#2d1b4e" id="Ellipse 2" r="10" />
        </svg>
      </div>
      <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-1px] mask-size-[20px_20px] ml-0 mt-px relative row-1 size-[19px]" style={{ maskImage: `url('${imgEllipse2}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img9Ed17A6D5E1D4F4A9F42A810C2B8Ae7C1105C1} />
      </div>
    </div>
  );
}

export function TopBar({ language, onLanguageChange }: TopBarProps) {
  const t = translations[language];
  
  return (
    <header className="sticky top-0 z-50 bg-[#1a0a2e]/95 backdrop-blur-sm border-b border-[#ffabf1]/20">
      <div className="flex items-center justify-between px-8 lg:px-[220px] py-[30px] relative">
        {/* Left: Logo + Name */}
        <div className="flex gap-[8px] items-center">
          <MaskGroup />
          <p className="font-['Montserrat',sans-serif] font-medium leading-[22px] text-[15px] text-[#ffabf1]">
            PARSA
          </p>
        </div>
        
        {/* Center: Navigation + CTA */}
        <div className="flex gap-[40px] items-center">
          <a href="#snapshot" className="font-['Montserrat',sans-serif] font-medium text-[15px] text-[#e3e2e6] hover:text-[#ffabf1] transition-colors whitespace-nowrap">
            {t.home}
          </a>
          <a href="#artifacts" className="font-['Montserrat',sans-serif] font-medium text-[15px] text-[#e3e2e6] hover:text-[#ffabf1] transition-colors whitespace-nowrap">
            {t.projects}
          </a>
          <a href="#contact" className="font-['Montserrat',sans-serif] font-medium text-[15px] text-[#e3e2e6] hover:text-[#ffabf1] transition-colors whitespace-nowrap">
            {t.contact}
          </a>
          <a href="#cv" className="bg-[#2d1b4e] hover:bg-[#3d2b5e] transition-colors font-['Montserrat',sans-serif] font-medium text-[15px] text-[#ffabf1] px-[16px] py-[8px] rounded-[10px] whitespace-nowrap">
            {t.cv}
          </a>
        </div>
        
        {/* Right: Language Switcher */}
        <div className="flex items-center gap-1 bg-[#2d1b4e]/30 rounded-full p-1 border border-[#ffabf1]/20">
          <button
            onClick={() => onLanguageChange('en')}
            className={`px-3 py-1 rounded-full text-sm font-semibold transition-colors ${
              language === 'en'
                ? 'bg-[#ffabf1] text-[#1a0a2e]'
                : 'text-[#e3e2e6] hover:text-[#ffabf1]'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => onLanguageChange('de')}
            className={`px-3 py-1 rounded-full text-sm font-semibold transition-colors ${
              language === 'de'
                ? 'bg-[#ffabf1] text-[#1a0a2e]'
                : 'text-[#e3e2e6] hover:text-[#ffabf1]'
            }`}
          >
            DE
          </button>
        </div>
      </div>
    </header>
  );
}