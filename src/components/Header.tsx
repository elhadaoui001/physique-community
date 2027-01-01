import React, { useState } from 'react';
import { Atom, Languages } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import ImageLightbox from './ImageLightbox';
import { Attachment } from '../services/postService';

interface HeaderProps {
  onNavigate: (path: string) => void;
  currentPath?: string;
  isTeacherAuthenticated?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPath = '/' }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'fr' : 'ar');
  };

  // Determine banner based on current route
  const is1AC = currentPath === '/1ac';
  const is2AC = currentPath === '/2ac';
  const hasBanner = is1AC || is2AC;

  const bannerData: Attachment | null = is1AC
    ? {
        id: 'banner-1ac',
        type: 'image',
        name: "Pourquoi un lourd navire en acier flotte-t-il, alors qu'un petit clou coule ?",
        url: '/ship-banner-1ac.webp',
      }
    : is2AC
    ? {
        id: 'banner-2ac',
        type: 'image',
        name: "Histoire de l'atome et des molécules",
        url: '/comic-history-2ac.webp',
      }
    : null;

  // --- Normal plain header for Home (/) and Admin (/admin) ---
  if (!hasBanner || !bannerData) {
    return (
      <header
        dir="ltr"
        className="sticky top-0 z-30 w-full bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E8E5DD]"
      >
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Item 1: Brand Wordmark (Always on the Left) */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2 text-slate-800 hover:text-[#4A90D9] transition-colors cursor-pointer text-start min-h-[44px] shrink-0"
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

          {/* Item 2: Language Switcher (Always on the Right) */}
          <button
            type="button"
            onClick={toggleLanguage}
            title={language === 'ar' ? 'Passer en Français' : 'التحويل إلى العربية'}
            className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#E2DDD3] bg-white hover:bg-amber-50 hover:border-amber-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs shrink-0"
          >
            <Languages className="w-3.5 h-3.5 text-[#4A90D9]" />
            <span className="font-mono text-[11px] sm:text-xs">{language === 'ar' ? 'FR' : 'عربي'}</span>
          </button>
        </div>
      </header>
    );
  }

  // --- Custom banner header for 1AC & 2AC ---
  return (
    <>
      <header
        dir="ltr"
        className="relative w-full overflow-hidden bg-[#FAF9F6] border-b border-[#E8E5DD] shadow-xs"
      >
        {/* Full Banner Image (w-full h-auto ensures zero cropping of dialogue / text on mobile) */}
        <img
          src={bannerData.url}
          alt={bannerData.name}
          onClick={() => setIsLightboxOpen(true)}
          className="w-full h-auto min-h-[140px] sm:min-h-[200px] lg:min-h-[260px] object-cover object-center block cursor-zoom-in transition-transform duration-200 hover:scale-[1.005]"
          loading="eager"
        />

        {/* Floating Top Control Bar */}
        <div className="absolute top-0 inset-x-0 z-10 max-w-4xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-3 pointer-events-none">
          {/* Logo with Soft Frosted Pill (Always on the Left) */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="pointer-events-auto flex items-center gap-2 bg-white/85 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm text-slate-800 hover:text-[#4A90D9] transition-colors cursor-pointer text-start shrink-0"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#4A90D9] text-white flex items-center justify-center shadow-xs shrink-0">
              <Atom className="w-4 h-4 sm:w-4.5 sm:h-4.5 animate-spin-slow" />
            </div>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="font-bold text-xs sm:text-sm tracking-tight font-mono text-slate-900">
                {siteConfig.brandName}
              </span>
              <span className="text-slate-300 hidden xxs:inline">·</span>
              <span className="text-[10px] sm:text-xs font-semibold text-slate-600 hidden xxs:inline">
                {t('subject')}
              </span>
            </div>
          </button>

          {/* Language Switcher Pill (Always on the Right) */}
          <button
            type="button"
            onClick={toggleLanguage}
            title={language === 'ar' ? 'Passer en Français' : 'التحويل إلى العربية'}
            className="pointer-events-auto min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-full border border-[#E2DDD3]/70 bg-white/90 hover:bg-white text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shrink-0"
          >
            <Languages className="w-3.5 h-3.5 text-[#4A90D9]" />
            <span className="font-mono text-[11px] sm:text-xs">{language === 'ar' ? 'FR' : 'عربي'}</span>
          </button>
        </div>
      </header>

      {/* Full-screen lightbox when banner is clicked */}
      <ImageLightbox
        images={[bannerData]}
        currentIndex={0}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onNavigate={() => {}}
      />
    </>
  );
};

export default Header;