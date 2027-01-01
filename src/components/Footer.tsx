import React from 'react';
import { Atom } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();

  return (
    <footer className="w-full bg-slate-50 border-t border-slate-200 mt-12 py-6 px-4 text-slate-600 text-sm">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
        {/* Left: Blue atom icon + brand name + bilingual subtitle */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#4A90D9] text-white flex items-center justify-center shadow-xs shrink-0">
              <Atom className="w-3.5 h-3.5 animate-spin-slow" />
            </div>
            <span className="font-bold text-slate-800 font-mono tracking-tight text-base">
              {siteConfig.brandName}
            </span>
          </div>

          <span className="hidden sm:inline text-slate-300">|</span>

          <span className="text-xs text-slate-500 font-medium">
            {language === 'ar'
              ? 'مجتمع الفيزياء والكيمياء — الأولى والثانية إعدادي'
              : 'Communauté de Physique-Chimie — 1AC & 2AC'}
          </span>
        </div>

        {/* Center: Quick navigation links */}
        <nav className="flex items-center gap-5 sm:gap-6 text-sm font-semibold">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-[#4A90D9] transition-colors cursor-pointer"
          >
            {t('home')}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/1ac')}
            className="hover:text-[#4A90D9] font-mono transition-colors cursor-pointer"
          >
            1AC
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/2ac')}
            className="hover:text-[#3FA796] font-mono transition-colors cursor-pointer"
          >
            2AC
          </button>
        </nav>

        {/* Right: Copyright line (LTR) + subtle clickable dot for Admin */}
        <div dir="ltr" className="flex items-center gap-1 text-xs text-slate-400 font-mono select-none">
          <span>© 2027 physique-community.org</span>
          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            aria-label="Admin"
            title="Admin"
            className="text-slate-300 hover:text-blue-500 transition-colors cursor-pointer text-sm leading-none p-0.5"
          >
            ·
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;