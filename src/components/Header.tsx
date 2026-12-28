import React from 'react';
import { Atom, Home, Shield, Languages } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isTeacherAuthenticated?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  isTeacherAuthenticated = false,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'fr' : 'ar');
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand Link */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2.5 text-slate-900 hover:text-blue-600 transition-colors cursor-pointer text-start min-h-[44px]"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs shrink-0">
            <Atom className="w-5 h-5 animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base tracking-tight font-mono text-slate-900 leading-none">
              {siteConfig.brandName}
            </span>
            <span className="text-[11px] font-medium text-slate-500 mt-1 leading-none">
              {t('subject')}
            </span>
          </div>
        </button>

        {/* Navigation & Language Toggle */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            title={language === 'ar' ? 'Passer en Français' : 'التحويل إلى العربية'}
            className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-blue-600" />
            <span className="font-mono">{language === 'ar' ? 'FR' : 'عربي'}</span>
          </button>

          {/* Home */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/'
                ? 'bg-slate-100 text-blue-700'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">{t('home')}</span>
          </button>

          {/* 1AC Switcher */}
          <button
            type="button"
            onClick={() => onNavigate('/1ac')}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/1ac'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            1AC
          </button>

          {/* 2AC Switcher */}
          <button
            type="button"
            onClick={() => onNavigate('/2ac')}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/2ac'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-emerald-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            2AC
          </button>

          {/* Admin shortcut */}
          {(currentPath === '/admin' || isTeacherAuthenticated) && (
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                currentPath === '/admin'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('admin')}</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;