import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language } from '../App';

interface BackToTopProps {
  language: Language;
  style?: 'floating' | 'inline';
}

const translations = {
  en: {
    backToTop: 'Back to top'
  },
  de: {
    backToTop: 'Nach oben'
  }
};

export function BackToTop({ language, style = 'floating' }: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);
  const t = translations[language];

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (style === 'inline') {
    return (
      <button
        onClick={scrollToTop}
        className="flex items-center gap-2 text-[#ffabf1] hover:underline font-semibold"
      >
        <ArrowUp size={20} />
        {t.backToTop}
      </button>
    );
  }

  // Floating style
  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-[#ffabf1] rounded-full flex items-center justify-center shadow-lg hover:bg-[#ff9ee8] transition-all hover:scale-110"
      aria-label={t.backToTop}
    >
      <ArrowUp className="text-[#1a0a2e]" size={24} />
    </button>
  );
}
