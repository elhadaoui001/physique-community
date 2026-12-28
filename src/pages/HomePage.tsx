import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Users } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import postService, { Post } from '../services/postService';
import { useLanguage } from '../context/LanguageContext';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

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
    <div className="min-h-[calc(100vh-64px)] flex flex-col justify-between">
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 w-full">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span className="font-mono">{siteConfig.brandName}</span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>{t('subject')}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            {t('welcomeLine')}
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {t('welcomeSubtitle')}
          </p>

          <p className="text-xs sm:text-sm font-bold text-blue-600 mt-3">
            {t('chooseLevel')}
          </p>
        </div>

        {/* 2 Main Level Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-3xl mx-auto mb-10">
          {/* Card 1AC */}
          <div
            onClick={() => onNavigate('/1ac')}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200/80 hover:border-blue-500 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between active:scale-[0.99]"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <span className="text-xl font-extrabold font-mono">1AC</span>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-mono">
                  {loading ? '...' : `${posts1AC.length} ${t('postsCount')}`}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                {language === 'ar' ? siteConfig.classDetails['1AC'].nameAr : siteConfig.classDetails['1AC'].nameFr}
              </h2>
              <div className="text-xs font-medium text-slate-400 font-mono mb-3">
                {language === 'ar' ? siteConfig.classDetails['1AC'].nameFr : siteConfig.classDetails['1AC'].nameAr}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {siteConfig.classDetails['1AC'].description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {siteConfig.classDetails['1AC'].topicsHighlight.map((topic, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/60 text-slate-600"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-blue-600 font-bold text-sm">
              <span>{t('enterClass')} 1AC</span>
              <div className="w-8 h-8 rounded-full bg-blue-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowIcon className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Card 2AC */}
          <div
            onClick={() => onNavigate('/2ac')}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200/80 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between active:scale-[0.99]"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-xs group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <span className="text-xl font-extrabold font-mono">2AC</span>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-mono">
                  {loading ? '...' : `${posts2AC.length} ${t('postsCount')}`}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-1">
                {language === 'ar' ? siteConfig.classDetails['2AC'].nameAr : siteConfig.classDetails['2AC'].nameFr}
              </h2>
              <div className="text-xs font-medium text-slate-400 font-mono mb-3">
                {language === 'ar' ? siteConfig.classDetails['2AC'].nameFr : siteConfig.classDetails['2AC'].nameAr}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {siteConfig.classDetails['2AC'].description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {siteConfig.classDetails['2AC'].topicsHighlight.map((topic, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/60 text-slate-600"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-emerald-600 font-bold text-sm">
              <span>{t('enterClass')} 2AC</span>
              <div className="w-8 h-8 rounded-full bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowIcon className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Institution Info */}
        <div className="max-w-3xl mx-auto p-4 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{t('studentNotice')}</span>
          </div>
          <span className="text-slate-400">{t('instantNotice')}</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            <span className="font-bold text-slate-700">{siteConfig.brandName}</span>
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