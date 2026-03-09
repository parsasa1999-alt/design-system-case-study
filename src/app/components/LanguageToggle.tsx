import { Language } from '../App';

interface LanguageToggleProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function LanguageToggle({ language, onLanguageChange }: LanguageToggleProps) {
  return (
    <div className="fixed top-8 right-8 z-50">
      <div className="flex items-center gap-2 bg-[#2d1b4e] rounded-full p-1 border border-[#ffabf1]/20">
        <button
          onClick={() => onLanguageChange('en')}
          className={`px-4 py-2 rounded-full transition-all ${
            language === 'en'
              ? 'bg-[#ffabf1] text-[#1a0a2e]'
              : 'text-[#e3e2e6] hover:text-[#ffabf1]'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => onLanguageChange('de')}
          className={`px-4 py-2 rounded-full transition-all ${
            language === 'de'
              ? 'bg-[#ffabf1] text-[#1a0a2e]'
              : 'text-[#e3e2e6] hover:text-[#ffabf1]'
          }`}
        >
          DE
        </button>
      </div>
    </div>
  );
}
