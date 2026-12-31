import React from 'react';
import { Atom, Languages } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isTeacherAuthenticated?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'fr' : 'ar');
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E8E5DD] transition-all">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 h-15 flex items-center justify-between gap-3">
        {/* Item 1: Brand Wordmark (Single clean line on mobile) */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2 sm:gap-2.5 text-slate-800 hover:text-[#4A90D9] transition-colors cursor-pointer text-start min-h-[44px] shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#4A90D9] text-white flex items-center justify-center shadow-xs shrink-0">
            <Atom className="w-4 h-4 sm:w-5 sm:h-5 animate-spin-slow" />
          </div>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-bold text-sm sm:text-base tracking-tight font-mono text-slate-900">
              {siteConfig.brandName}
            </span>
            <span className="text-slate-300 hidden xxs:inline">·</span>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-500 hidden xxs:inline">
              {t('subject')}
            </span>
          </div>
        </button>

        {/* Item 2: Bilingual Switcher (FR / عربي) */}
        <button
          type="button"
          onClick={toggleLanguage}
          title={language === 'ar' ? 'Passer en Français' : 'التحويل إلى العربية'}
          className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#E2DDD3] bg-white hover:bg-amber-50/70 hover:border-amber-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs shrink-0"
        >
          <Languages className="w-3.5 h-3.5 text-[#4A90D9]" />
          <span className="font-mono text-[11px] sm:text-xs">{language === 'ar' ? 'FR' : 'عربي'}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;