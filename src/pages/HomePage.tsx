import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Users } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import postService, { Post } from '../services/postService';
import { useLanguage } from '../context/LanguageContext';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const CHAPTERS_1AC = [
  'Les états physiques de la matière',
  "Les changements d'état physique",
  'La masse volumique',
  'La solubilité',
];

const CHAPTERS_2AC = [
  'Les molécules',
  "Structure de l'atome",
  'La transformation chimique',
  'La réaction acido-basique',
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { language, dir, t } = useLanguage();
  const [posts1AC, setPosts1AC] = useState<Post[]>([]);
  const [posts2AC, setPosts2AC] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [p1, p2] = await Promise.all([
          postService.getPosts('1AC'),
          postService.getPosts('2AC'),
        ]);
        setPosts1AC(p1);
        setPosts2AC(p2);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="w-full bg-[#FAF9F6] overflow-x-hidden">
      <main className="max-w-4xl mx-auto px-3.5 sm:px-6 pt-2 sm:pt-4 pb-8 w-full">
        {/* Header Hero Section */}
        <div className="text-center mb-2 sm:mb-3">
          <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t('welcomeLine')}
          </h1>
        </div>

        {/* Welcoming Lab Hero Illustration */}
        <div className="my-1.5 sm:my-3 flex justify-center w-full overflow-hidden">
          <img
            src="/students-lab.webp"
            alt="Laboratoire de physique-chimie"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto object-contain mix-blend-multiply select-none pointer-events-none"
            loading="eager"
          />
        </div>

        <p className="text-center text-xs sm:text-sm font-bold text-slate-700 mb-2.5 sm:mb-4">
          {t('chooseLevel')}
        </p>

        {/* 2-Column Grid: Same Dimensions, Taller matching height, side-by-side */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 items-stretch max-w-3xl mx-auto mb-6 sm:mb-8">
          {/* Card 1: 1AC (Taller matching height with /matter_state.mp4) */}
          <div
            onClick={() => onNavigate('/1ac')}
            className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-[#D5E5F7] hover:border-[#4A90D9] shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col active:scale-[0.99] min-h-[340px] sm:min-h-[420px] h-full"
          >
            {/* Seamless Looping Video Background */}
            <video
              src="/matter_state.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              controls={false}
              className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
            />

            {/* Content wrapper: flex-col justify-between h-full */}
            <div className="relative z-10 bg-white/25 p-3 sm:p-5 flex-1 flex flex-col justify-between h-full transition-colors group-hover:bg-white/15">
              <div>
                <div className="flex items-start justify-between gap-1 mb-2 sm:mb-3">
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/90 border border-[#BEE3F8] flex items-center justify-center text-[#0D3B34] shadow-xs group-hover:bg-[#4A90D9] group-hover:text-white transition-all shrink-0">
                    <span className="text-sm sm:text-lg font-extrabold font-mono">1AC</span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md sm:rounded-lg bg-white/85 text-[#0D3B34] border border-white/60 font-mono text-center shadow-xs">
                    {loading ? '...' : `${posts1AC.length} ${language === 'ar' ? 'منشور' : 'posts'}`}
                  </span>
                </div>

                {/* 1AC Title with text shadow */}
                <h2 className="text-sm sm:text-xl font-bold leading-tight mb-0.5 text-[#0D3B34] [text-shadow:_0_1px_3px_rgba(255,255,255,0.95)]">
                  {language === 'ar' ? siteConfig.classDetails['1AC'].nameAr : siteConfig.classDetails['1AC'].nameFr}
                </h2>

                {/* Subtitle with tracking-normal */}
                <div className="text-[10px] sm:text-xs font-semibold tracking-normal mb-2 sm:mb-3 text-[#0D3B34] [text-shadow:_0_1px_2px_rgba(255,255,255,0.95)]">
                  {language === 'ar' ? siteConfig.classDetails['1AC'].nameFr : siteConfig.classDetails['1AC'].nameAr}
                </div>

                {/* Clean French Chapter Titles with bg-white/80 */}
                <div className="flex flex-col gap-1 sm:gap-1.5 mb-3 sm:mb-4">
                  {CHAPTERS_1AC.map((chap, i) => (
                    <span
                      key={i}
                      className="inline-block text-[10px] sm:text-xs px-2 py-1 rounded-md sm:rounded-lg bg-white/80 text-[#0D3B34] border border-white/90 font-bold leading-tight text-start shadow-xs"
                    >
                      {chap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="pt-2 sm:pt-3 border-t border-[#0D3B34]/20 flex items-center justify-between text-[#0D3B34] font-bold text-xs sm:text-sm [text-shadow:_0_1px_3px_rgba(255,255,255,0.95)]">
                <span className="truncate">{language === 'ar' ? 'الدخول' : 'Accéder'} 1AC</span>
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/85 group-hover:bg-[#4A90D9] group-hover:text-white flex items-center justify-center transition-colors shrink-0 shadow-xs">
                  <ArrowIcon className="w-3.5 h-3.5 text-[#0D3B34] group-hover:text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: 2AC (Taller matching height with /reaction-2ac.mp4) */}
          <div
            onClick={() => onNavigate('/2ac')}
            className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-[#D1EBE5] hover:border-[#3FA796] shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col active:scale-[0.99] min-h-[340px] sm:min-h-[420px] h-full"
          >
            {/* Seamless Looping Video Background */}
            <video
              src="/reaction-2ac.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              controls={false}
              className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
            />

            {/* Content wrapper: flex-col justify-between h-full */}
            <div className="relative z-10 bg-white/25 p-3 sm:p-5 flex-1 flex flex-col justify-between h-full transition-colors group-hover:bg-white/15">
              <div>
                <div className="flex items-start justify-between gap-1 mb-2 sm:mb-3">
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/90 border border-[#B2E5DC] flex items-center justify-center text-[#0D3B34] shadow-xs group-hover:bg-[#3FA796] group-hover:text-white transition-all shrink-0">
                    <span className="text-sm sm:text-lg font-extrabold font-mono">2AC</span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md sm:rounded-lg bg-white/85 text-[#0D3B34] border border-white/60 font-mono text-center shadow-xs">
                    {loading ? '...' : `${posts2AC.length} ${language === 'ar' ? 'منشور' : 'posts'}`}
                  </span>
                </div>

                {/* 2AC Title with text shadow */}
                <h2 className="text-sm sm:text-xl font-bold leading-tight mb-0.5 text-[#0D3B34] [text-shadow:_0_1px_3px_rgba(255,255,255,0.95)]">
                  {language === 'ar' ? siteConfig.classDetails['2AC'].nameAr : siteConfig.classDetails['2AC'].nameFr}
                </h2>

                {/* Subtitle with tracking-normal */}
                <div className="text-[10px] sm:text-xs font-semibold tracking-normal mb-2 sm:mb-3 text-[#0D3B34] [text-shadow:_0_1px_2px_rgba(255,255,255,0.95)]">
                  {language === 'ar' ? siteConfig.classDetails['2AC'].nameFr : siteConfig.classDetails['2AC'].nameAr}
                </div>

                {/* Clean French Chapter Titles with bg-white/80 */}
                <div className="flex flex-col gap-1 sm:gap-1.5 mb-3 sm:mb-4">
                  {CHAPTERS_2AC.map((chap, i) => (
                    <span
                      key={i}
                      className="inline-block text-[10px] sm:text-xs px-2 py-1 rounded-md sm:rounded-lg bg-white/80 text-[#0D3B34] border border-white/90 font-bold leading-tight text-start shadow-xs"
                    >
                      {chap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="pt-2 sm:pt-3 border-t border-[#0D3B34]/20 flex items-center justify-between text-[#0D3B34] font-bold text-xs sm:text-sm [text-shadow:_0_1px_3px_rgba(255,255,255,0.95)]">
                <span className="truncate">{language === 'ar' ? 'الدخول' : 'Accéder'} 2AC</span>
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/85 group-hover:bg-[#3FA796] group-hover:text-white flex items-center justify-center transition-colors shrink-0 shadow-xs">
                  <ArrowIcon className="w-3.5 h-3.5 text-[#0D3B34] group-hover:text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Classroom Notice */}
        <div className="max-w-3xl mx-auto p-3 sm:p-4 rounded-2xl bg-white border border-[#E8E5DD] text-xs sm:text-sm text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-start shadow-xs">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#4A90D9] shrink-0" />
            <span>{t('studentNotice')}</span>
          </div>
          <span className="text-slate-400 text-[11px] sm:text-xs">{t('instantNotice')}</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#E8E5DD] bg-white/70 py-4 px-4 mt-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-500">
          <div>
            <span className="font-bold text-slate-800">{siteConfig.brandName}</span>
            <span className="mx-2">·</span>
            <span>{t('subject')}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="text-slate-400 hover:text-slate-700 text-xs underline underline-offset-4 cursor-pointer"
          >
            {t('adminArea')}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;