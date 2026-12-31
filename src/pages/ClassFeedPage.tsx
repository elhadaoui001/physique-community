import React, { useEffect, useState } from 'react';
import { RefreshCw, BookOpen } from 'lucide-react';
import siteConfig, { ClassLevel } from '../config/siteConfig';
import postService, { Post } from '../services/postService';
import PostCard from '../components/PostCard';
import { useLanguage } from '../context/LanguageContext';

interface ClassFeedPageProps {
  classLevel: ClassLevel;
  onNavigate: (path: string) => void;
}

export const ClassFeedPage: React.FC<ClassFeedPageProps> = ({ classLevel, onNavigate }) => {
  const { t } = useLanguage();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const classInfo = siteConfig.classDetails[classLevel];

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

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between">
      <main className="max-w-3xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 w-full">
        {/* Compact Single-Row Class Header Bar */}
        <div className="bg-white rounded-2xl border border-[#E8E5DD] px-3.5 py-2.5 sm:px-4 sm:py-3 mb-4 sm:mb-6 shadow-xs flex items-center justify-between gap-3">
          {/* Badge & French Title Only */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <div
              className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-mono font-extrabold text-sm sm:text-lg shrink-0 shadow-xs ${
                classLevel === '1AC' ? 'bg-[#4A90D9] text-white' : 'bg-[#3FA796] text-white'
              }`}
            >
              {classLevel}
            </div>

            <h1 className="text-sm sm:text-lg font-bold text-slate-900 truncate tracking-tight">
              {classInfo.nameFr}
            </h1>
          </div>

          {/* Refresh Button Only */}
          <button
            type="button"
            onClick={() => loadPosts(true)}
            title={t('refresh')}
            disabled={refreshing}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer flex items-center justify-center shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${refreshing ? 'animate-spin text-[#4A90D9]' : ''}`} />
          </button>
        </div>

        {/* Feed Posts */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((n) => (
              <div key={n} className="bg-white rounded-2xl p-6 border border-[#E8E5DD] animate-pulse">
                <div className="h-4 bg-slate-200 rounded-md w-1/4 mb-4" />
                <div className="h-6 bg-slate-200 rounded-md w-3/4 mb-3" />
                <div className="h-4 bg-slate-100 rounded-md w-full mb-2" />
                <div className="h-4 bg-slate-100 rounded-md w-2/3 mb-4" />
                <div className="h-40 bg-slate-100 rounded-xl w-full" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 sm:p-12 text-center border border-[#E8E5DD]">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 mb-1">{t('noPosts')}</h3>
            <p className="text-xs text-slate-500 mb-4">{t('noPostsDesc')}</p>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-4 py-2 rounded-xl bg-[#4A90D9] text-white text-xs font-bold cursor-pointer"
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

      <footer className="w-full border-t border-[#E8E5DD] bg-white/70 py-4 px-4 mt-6">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">{siteConfig.brandName}</span>
            <span>·</span>
            <span>{classInfo.nameFr}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-[#4A90D9] hover:text-blue-800 font-bold cursor-pointer"
          >
            {t('backToLevelSelect')}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ClassFeedPage;