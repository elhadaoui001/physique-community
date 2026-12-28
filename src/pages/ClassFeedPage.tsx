import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, RefreshCw, BookOpen } from 'lucide-react';
import siteConfig, { ClassLevel } from '../config/siteConfig';
import postService, { Post } from '../services/postService';
import PostCard from '../components/PostCard';
import { useLanguage } from '../context/LanguageContext';

interface ClassFeedPageProps {
  classLevel: ClassLevel;
  onNavigate: (path: string) => void;
}

export const ClassFeedPage: React.FC<ClassFeedPageProps> = ({ classLevel, onNavigate }) => {
  const { language, dir, t } = useLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const classInfo = siteConfig.classDetails[classLevel];
  const otherClass: ClassLevel = classLevel === '1AC' ? '2AC' : '1AC';

  const loadPosts = async (showSpinner = false) => {
    if (showSpinner) setRefreshing(true);
    try {
      const data = await postService.getPosts(classLevel);
      setPosts(data);
    } catch (err) {
      console.error('Failed to load posts', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadPosts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [classLevel]);

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <main className="max-w-3xl mx-auto px-4 py-5 sm:py-8 w-full">
        {/* Class Banner */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 mb-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-extrabold text-lg shrink-0 shadow-xs ${
                classLevel === '1AC' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
              }`}
            >
              {classLevel}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                  {language === 'ar' ? classInfo.nameAr : classInfo.nameFr}
                </h1>
                <span className="text-xs font-mono text-slate-400 font-medium">
                  ({language === 'ar' ? classInfo.nameFr : classInfo.nameAr})
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 line-clamp-1">
                {classInfo.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(`/${otherClass.toLowerCase()}`)}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{t('switchTo')} {otherClass}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => loadPosts(true)}
              title={t('refresh')}
              disabled={refreshing}
              className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer flex items-center justify-center"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-blue-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Feed Posts */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((n) => (
              <div key={n} className="bg-white rounded-2xl p-6 border border-slate-200 animate-pulse">
                <div className="h-4 bg-slate-200 rounded-md w-1/4 mb-4" />
                <div className="h-6 bg-slate-200 rounded-md w-3/4 mb-3" />
                <div className="h-4 bg-slate-100 rounded-md w-full mb-2" />
                <div className="h-4 bg-slate-100 rounded-md w-2/3 mb-4" />
                <div className="h-40 bg-slate-100 rounded-xl w-full" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 sm:p-12 text-center border border-slate-200">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 mb-1">{t('noPosts')}</h3>
            <p className="text-xs text-slate-500 mb-4">{t('noPostsDesc')}</p>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
            >
              {t('backToHome')}
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3 px-1 text-xs text-slate-500 font-medium">
              <span>{posts.length} {t('availablePosts')}</span>
              <span>{t('sortedNotice')}</span>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="w-full border-t border-slate-200 bg-white py-5 px-4 mt-8">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">{siteConfig.brandName}</span>
            <span>·</span>
            <span>{language === 'ar' ? classInfo.nameAr : classInfo.nameFr}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-blue-600 hover:text-blue-800 font-bold cursor-pointer"
          >
            {t('backToLevelSelect')}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ClassFeedPage;