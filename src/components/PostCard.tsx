import React, { useState } from 'react';
import { Calendar, Pin, Edit3, Trash2, Layers } from 'lucide-react';
import { Post } from '../services/postService';
import FileCard from './FileCard';
import ImageLightbox from './ImageLightbox';
import { useLanguage } from '../context/LanguageContext';

interface PostCardProps {
  post: Post;
  showAdminActions?: boolean;
  onEdit?: (post: Post) => void;
  onDelete?: (postId: string) => void;
}

const ScienceContent: React.FC<{ content: string }> = ({ content }) => {
  const renderFormatted = (text: string) => {
    const katex = (window as any).katex;
    if (!katex) {
      return text;
    }

    const parts = text.split(/(\$[^$]+\$)/g);
    return parts.map((part, index) => {
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        const mathExpr = part.slice(1, -1);
        try {
          const html = katex.renderToString(mathExpr, {
            throwOnError: false,
            displayMode: false,
          });
          return (
            <span
              key={index}
              className="science-formula inline-block mx-1 font-mono text-blue-900"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return part;
        }
      }
      return part;
    });
  };

  return (
    <div
      dir="auto"
      className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line mb-4 font-normal"
    >
      {renderFormatted(content)}
    </div>
  );
};

export const PostCard: React.FC<PostCardProps> = ({
  post,
  showAdminActions = false,
  onEdit,
  onDelete,
}) => {
  const { language, t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const imageAttachments = post.attachments.filter((a) => a.type === 'image');
  const fileAttachments = post.attachments.filter((a) => a.type === 'pdf' || a.type === 'link');

  const openLightboxAt = (index: number) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return new Intl.DateTimeFormat(language === 'ar' ? 'ar-MA' : 'fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(date);
    } catch {
      return isoString;
    }
  };

  return (
    <>
      <article className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition-all p-4 sm:p-6 mb-4 sm:mb-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-3.5 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold font-mono ${
                post.classLevel === '1AC'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200/70'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
              }`}
            >
              {post.classLevel}
            </span>

            <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <span>{t('teacher')}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {post.pinned && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                <Pin className="w-3 h-3 fill-amber-500 text-amber-500" />
                <span>{t('pinned')}</span>
              </span>
            )}

            {showAdminActions && (
              <div className="flex items-center gap-1">
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit(post)}
                    title={t('edit')}
                    className="min-h-[36px] min-w-[36px] p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                )}
                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(post.id)}
                    title={t('delete')}
                    className="min-h-[36px] min-w-[36px] p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Post Title */}
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2.5 leading-snug tracking-tight">
          {post.title}
        </h2>

        {/* Content with formula parsing */}
        <ScienceContent content={post.content} />

        {/* Attachments Section */}
        {post.attachments && post.attachments.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
            {imageAttachments.length > 0 && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t('illustrations')} ({imageAttachments.length})</span>
                  </span>
                  <span className="text-[11px] text-slate-400">{t('clickToExpand')}</span>
                </div>

                <div className={`grid gap-2 ${imageAttachments.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  {imageAttachments.map((img, idx) => (
                    <div
                      key={img.id || idx}
                      onClick={() => openLightboxAt(idx)}
                      className="relative rounded-xl overflow-hidden border border-slate-200 cursor-pointer group aspect-4/3 bg-slate-100"
                    >
                      <img
                        src={img.url}
                        alt={img.name || `image-${idx + 1}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {fileAttachments.length > 0 && (
              <div className="flex flex-col gap-2 mt-1">
                {fileAttachments.map((file, idx) => (
                  <FileCard key={file.id || idx} attachment={file} />
                ))}
              </div>
            )}
          </div>
        )}
      </article>

      {imageAttachments.length > 0 && (
        <ImageLightbox
          images={imageAttachments}
          currentIndex={activeImageIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNavigate={(newIndex) => setActiveImageIndex(newIndex)}
        />
      )}
    </>
  );
};

export default PostCard;