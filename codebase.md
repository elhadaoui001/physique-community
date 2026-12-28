# .gitignore

```
node_modules/
build/
dist/
coverage/
.DS_Store
*.log
.env*
!.env.example

```

# index.html

```html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
    <title>physique-community | فضاء الفيزياء والكيمياء</title>
    <meta name="description" content="فضاء مادة الفيزياء والكيمياء لتلاميذ السنة الأولى والثانية إعدادي - إعلانات، تمارين، ملخصات ومستندات دراسية" />
    
    <!-- Open Graph / Social Sharing -->
    <meta property="og:title" content="physique-community | فضاء الفيزياء والكيمياء" />
    <meta property="og:description" content="فضاء مادة الفيزياء والكيمياء لتلاميذ السنة الأولى والثانية إعدادي - إعلانات، تمارين، ملخصات ومستندات دراسية" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />

    <!-- Google Fonts: Cairo for Arabic & Plus Jakarta Sans for Latin accents -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
    
    <!-- Favicon (Science Flask SVG) -->
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232563eb' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2'/><path d='M8.5 2h7'/><path d='M7 16h10'/></svg>" />
  </head>
  <body class="bg-slate-50 text-slate-900 font-sans antialiased min-h-screen selection:bg-blue-100 selection:text-blue-900">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

# metadata.json

```json
{
  "name": "physique-community",
  "description": "فضاء مادة الفيزياء والكيمياء لتلاميذ السنة الأولى والثانية إعدادي - إعلانات، تمارين، ملخصات ومستندات دراسية",
  "requestFramePermissions": [],
  "majorCapabilities": [
    "MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"
  ]
}

```

# package.json

```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port=3000 --host=0.0.0.0",
    "build": "vite build",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.3.3",
    "@vitejs/plugin-react": "^6.1.1",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0",
    "express": "^4.21.2",
    "dotenv": "^17.2.3"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.21.0",
    "typescript": "^7.0.2",
    "@types/express": "^4.17.21"
  }
}

```

# README.md

```md
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/8eac1045-f8f5-4b4d-96f2-c7ab54cc1ae1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

```

# src\App.tsx

```tsx
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ClassFeedPage from './pages/ClassFeedPage';
import AdminPage from './pages/AdminPage';
import authService from './services/authService';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const path = window.location.pathname.toLowerCase();
    if (path === '/1ac' || path === '/2ac' || path === '/admin') {
      return path;
    }
    return '/';
  });

  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState<boolean>(() =>
    authService.isAuthenticated()
  );

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      if (path === '/1ac' || path === '/2ac' || path === '/admin') {
        setCurrentPath(path);
      } else {
        setCurrentPath('/');
      }
    };

    window.addEventListener('popstate', handlePopState);
    const unsubscribeAuth = authService.onAuthStateChanged((user) => {
      setIsTeacherAuthenticated(!!user);
    });

    return () => {
      window.removeEventListener('popstate', handlePopState);
      unsubscribeAuth();
    };
  }, []);

  const navigateTo = (path: string) => {
    const normalized = path.toLowerCase();
    if (normalized !== window.location.pathname.toLowerCase()) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Top Bar Header */}
      <Header
        currentPath={currentPath}
        onNavigate={navigateTo}
        isTeacherAuthenticated={isTeacherAuthenticated}
      />

      {/* Main Content Routed View */}
      <div className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigateTo} />}
        {currentPath === '/1ac' && <ClassFeedPage classLevel="1AC" onNavigate={navigateTo} />}
        {currentPath === '/2ac' && <ClassFeedPage classLevel="2AC" onNavigate={navigateTo} />}
        {currentPath === '/admin' && <AdminPage onNavigate={navigateTo} />}
      </div>
    </div>
  );
}

```

# src\assets\images\community_science_banner_1798412758001.jpg

This is a binary file of the type: Image

# src\assets\images\lab_experiment_density_1798412757402.jpg

This is a binary file of the type: Image

# src\assets\images\worksheet_air_combustion_1798412758540.jpg

This is a binary file of the type: Image

# src\assets\images\worksheet_water_cycle_1798412756177.jpg

This is a binary file of the type: Image

# src\components\FileCard.tsx

```tsx
import React, { useState } from 'react';
import { FileText, ExternalLink, Download, Eye, Check, Link as LinkIcon } from 'lucide-react';
import { Attachment } from '../services/postService';

interface FileCardProps {
  attachment: Attachment;
}

export const FileCard: React.FC<FileCardProps> = ({ attachment }) => {
  const [copied, setCopied] = useState(false);
  const isPdf = attachment.type === 'pdf' || attachment.name.toLowerCase().endsWith('.pdf');
  const isLink = attachment.type === 'link';

  const handleOpen = () => {
    window.open(attachment.url, '_blank', 'noopener,noreferrer');
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLink) {
      // For links, copy link or open
      navigator.clipboard.writeText(attachment.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return;
    }

    const link = document.createElement('a');
    link.href = attachment.url;
    link.download = attachment.name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 sm:p-4 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200 transition-colors gap-3 group">
      {/* File Info */}
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
            isPdf
              ? 'bg-rose-100 text-rose-600 border border-rose-200/60'
              : 'bg-blue-100 text-blue-600 border border-blue-200/60'
          }`}
        >
          {isPdf ? <FileText className="w-5 h-5" /> : isLink ? <LinkIcon className="w-5 h-5" /> : <ExternalLink className="w-5 h-5" />}
        </div>

        <div className="flex flex-col min-w-0">
          <span
            className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors truncate block"
            title={attachment.name}
          >
            {attachment.name}
          </span>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500">
            <span className="font-medium">
              {isPdf ? 'مستند PDF' : 'رابط دراسي'}
            </span>
            {attachment.size && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono text-slate-500">{attachment.size}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons: فتح and تحميل */}
      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        {/* Button: فتح (Open / Preview) */}
        <button
          type="button"
          onClick={handleOpen}
          className="min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:border-blue-500 hover:text-blue-600 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-95"
        >
          <Eye className="w-4 h-4 text-slate-500" />
          <span>فتح</span>
        </button>

        {/* Button: تحميل (Download or Copy for links) */}
        <button
          type="button"
          onClick={handleDownload}
          className="min-h-[44px] px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-95"
        >
          {isLink ? (
            copied ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>تم النسخ</span>
              </>
            ) : (
              <>
                <ExternalLink className="w-4 h-4 text-white" />
                <span>زيارة</span>
              </>
            )
          ) : (
            <>
              <Download className="w-4 h-4 text-white" />
              <span>تحميل</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default FileCard;

```

# src\components\Header.tsx

```tsx
import React from 'react';
import { Atom, Home, Shield, Sparkles } from 'lucide-react';
import siteConfig from '../config/siteConfig';

interface HeaderProps {
  currentPath: string; // '/', '/1ac', '/2ac', '/admin'
  onNavigate: (path: string) => void;
  isTeacherAuthenticated?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  isTeacherAuthenticated = false,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow">
      <div className="max-w-4xl mx-auto px-4 h-15 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Brand Wordmark (Single clickable element) */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2.5 text-slate-900 hover:text-blue-600 transition-colors cursor-pointer text-right min-h-[44px]"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs shrink-0">
            <Atom className="w-5 h-5 animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base tracking-tight font-mono text-slate-900 leading-none">
              {siteConfig.brandName}
            </span>
            <span className="text-[11px] font-medium text-slate-500 mt-0.5 leading-none">
              {siteConfig.subject}
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Switcher (Jump between Home, 1AC, 2AC) */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {/* Home Link */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/'
                ? 'bg-slate-100 text-blue-700 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">الرئيسية</span>
          </button>

          {/* 1AC Switcher */}
          <button
            type="button"
            onClick={() => onNavigate('/1ac')}
            className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer whitespace-nowrap ${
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
            className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/2ac'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-emerald-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            2AC
          </button>

          {/* Admin shortcut visible only when currently on /admin or teacher is logged in */}
          {(currentPath === '/admin' || isTeacherAuthenticated) && (
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                currentPath === '/admin'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">الإدارة</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

```

# src\components\ImageLightbox.tsx

```tsx
import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Download, Image as ImageIcon } from 'lucide-react';
import { Attachment } from '../services/postService';

interface ImageLightboxProps {
  images: Attachment[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}) => {
  const currentImage = images[currentIndex];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        // In RTL, ArrowRight moves to previous in chronological reading or next
        if (currentIndex > 0) onNavigate(currentIndex - 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex < images.length - 1) onNavigate(currentIndex + 1);
      }
    },
    [isOpen, currentIndex, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !currentImage) return null;

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = currentImage.url;
    link.download = currentImage.name || `image-${currentIndex + 1}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="معاينة الصورة بالحجم الكامل"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md select-none animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Top Bar / Controls */}
      <div
        className="absolute top-0 inset-x-0 h-16 px-4 md:px-6 flex items-center justify-between z-10 bg-gradient-to-b from-black/80 to-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Counter and Image Name */}
        <div className="flex items-center gap-3 text-white">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <ImageIcon className="w-4 h-4 text-white/80" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide text-white truncate max-w-[200px] sm:max-w-md">
              {currentImage.name || 'صورة توضيحية'}
            </span>
            {images.length > 1 && (
              <span className="text-xs text-white/70 font-mono">
                {currentIndex + 1} / {images.length}
              </span>
            )}
          </div>
        </div>

        {/* Actions: Download + Close */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            title="تحميل الصورة"
            className="min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">تحميل</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            title="إغلاق (Esc)"
            className="min-h-[44px] min-w-[44px] p-2 rounded-xl bg-white/10 hover:bg-red-500/80 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Container */}
      <div
        className="relative w-full h-full flex items-center justify-center p-4 md:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentImage.url}
          alt={currentImage.name || `صورة ${currentIndex + 1}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="max-h-[85vh] max-w-[95vw] object-contain rounded-lg shadow-2xl transition-transform duration-200 select-none"
        />

        {/* Previous Button (Moves to previous index, rendered on right side in RTL or intuitive arrows) */}
        {images.length > 1 && currentIndex > 0 && (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex - 1)}
            aria-label="الصورة السابقة"
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Next Button (Moves to next index) */}
        {images.length > 1 && currentIndex < images.length - 1 && (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex + 1)}
            aria-label="الصورة التالية"
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnails Strip for 2+ images */}
      {images.length > 1 && (
        <div
          className="absolute bottom-4 inset-x-0 flex justify-center items-center gap-2 px-4 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 max-w-full overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={img.id || idx}
                type="button"
                onClick={() => onNavigate(idx)}
                className={`relative w-11 h-11 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                  idx === currentIndex
                    ? 'border-blue-500 ring-2 ring-blue-500/50 scale-105'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={`مصغرة ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageLightbox;

```

# src\components\PostCard.tsx

```tsx
import React, { useState } from 'react';
import { Calendar, Pin, Edit3, Trash2, BookOpen, Layers } from 'lucide-react';
import { Post, Attachment } from '../services/postService';
import FileCard from './FileCard';
import ImageLightbox from './ImageLightbox';

interface PostCardProps {
  post: Post;
  showAdminActions?: boolean;
  onEdit?: (post: Post) => void;
  onDelete?: (postId: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  showAdminActions = false,
  onEdit,
  onDelete,
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Separate image attachments from document/link attachments
  const imageAttachments = post.attachments.filter((a) => a.type === 'image');
  const fileAttachments = post.attachments.filter((a) => a.type === 'pdf' || a.type === 'link');

  const openLightboxAt = (index: number) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  // Format date nicely in Arabic
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return new Intl.DateTimeFormat('ar-MA', {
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
        {/* Header: Class Badge, Date, Author, Pinned indicator */}
        <div className="flex items-center justify-between gap-3 mb-3.5 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            {/* Class Badge: 1AC or 2AC */}
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide font-mono ${
                post.classLevel === '1AC'
                  ? 'bg-blue-50 text-blue-700 border border-blue-200/70'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
              }`}
            >
              {post.classLevel}
            </span>

            {/* Author / Subject info */}
            <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <span>{post.author || 'أستاذ المادة'}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {post.pinned && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                <Pin className="w-3 h-3 fill-amber-500 text-amber-500" />
                <span className="hidden sm:inline">مثبت</span>
              </span>
            )}

            {/* Admin Controls */}
            {showAdminActions && (
              <div className="flex items-center gap-1">
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit(post)}
                    title="تعديل المنشور"
                    className="min-h-[36px] min-w-[36px] p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                )}
                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(post.id)}
                    title="حذف المنشور"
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

        {/* Announcement Content (Supports mixed Arabic + Latin with dir="auto") */}
        <div
          dir="auto"
          className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line mb-4 font-normal"
        >
          {post.content}
        </div>

        {/* Attachments Section */}
        {post.attachments && post.attachments.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
            {/* Images Grid */}
            {imageAttachments.length > 0 && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-blue-600" />
                    <span>الصور التوضيحية ({imageAttachments.length})</span>
                  </span>
                  <span className="text-[11px] text-slate-400">انقر على أي صورة لتكبيرها وتحميلها</span>
                </div>

                {/* 1 Image: Full Width */}
                {imageAttachments.length === 1 && (
                  <div
                    onClick={() => openLightboxAt(0)}
                    className="relative rounded-xl overflow-hidden border border-slate-200 cursor-pointer group bg-slate-100 max-h-[460px]"
                  >
                    <img
                      src={imageAttachments[0].url}
                      alt={imageAttachments[0].name || 'صورة المرفق'}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full max-h-[460px] object-cover group-hover:scale-[1.01] transition-transform duration-200"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="bg-black/70 text-white text-xs font-medium px-3 py-1.5 rounded-lg backdrop-blur-xs">
                        تكبير الصورة
                      </span>
                    </div>
                  </div>
                )}

                {/* 2 Images: Side-by-Side */}
                {imageAttachments.length === 2 && (
                  <div className="grid grid-cols-2 gap-2">
                    {imageAttachments.map((img, idx) => (
                      <div
                        key={img.id || idx}
                        onClick={() => openLightboxAt(idx)}
                        className="relative rounded-xl overflow-hidden border border-slate-200 cursor-pointer group aspect-4/3 bg-slate-100"
                      >
                        <img
                          src={img.url}
                          alt={img.name || `صورة ${idx + 1}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                      </div>
                    ))}
                  </div>
                )}

                {/* 3+ Images: 2-column grid layout */}
                {imageAttachments.length >= 3 && (
                  <div className="grid grid-cols-2 gap-2">
                    {imageAttachments.map((img, idx) => {
                      // First image in 3-item grid spans 2 columns for a hero feel
                      const isFirstInOdd = imageAttachments.length % 2 !== 0 && idx === 0;
                      return (
                        <div
                          key={img.id || idx}
                          onClick={() => openLightboxAt(idx)}
                          className={`relative rounded-xl overflow-hidden border border-slate-200 cursor-pointer group bg-slate-100 ${
                            isFirstInOdd ? 'col-span-2 aspect-16/9' : 'col-span-1 aspect-4/3'
                          }`}
                        >
                          <img
                            src={img.url}
                            alt={img.name || `صورة ${idx + 1}`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                          <div className="absolute bottom-2 left-2 right-2 text-right">
                            <span className="inline-block text-[11px] font-medium text-white bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md truncate max-w-full">
                              {img.name || `صورة ${idx + 1}`}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* PDFs and Links */}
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

      {/* Lightbox for gallery images */}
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

```

# src\config\siteConfig.js

```js
export * from './siteConfig.ts';
export { default } from './siteConfig.ts';

```

# src\config\siteConfig.ts

```ts
/**
 * siteConfig.ts
 * Central configuration for physique-community.
 * Easily modifiable for new school years, class levels, or branding.
 */

export interface ClassInfo {
  id: '1AC' | '2AC';
  nameAr: string;
  nameFr: string;
  shortCode: string;
  description: string;
  studentEstimate: string;
  topicsHighlight: string[];
}

export const siteConfig = {
  brandName: 'physique-community',
  brandNameAr: 'مجتمع الفيزياء والكيمياء',
  teacherTitle: 'الأستاذ',
  subject: 'الفيزياء والكيمياء',
  subjectFr: 'Physique - Chimie',
  welcomeLine: 'فضاء مادة الفيزياء والكيمياء لتلاميذ السنة الأولى والثانية إعدادي',
  welcomeSubtitle: 'إعلانات، ملخصات الدروس، سلاسل التمارين والمستندات المخبرية المحينة بانتظام',

  // Supported classes
  classes: ['1AC', '2AC'] as const,

  // Class metadata
  classDetails: {
    '1AC': {
      id: '1AC',
      nameAr: 'السنة الأولى إعدادي',
      nameFr: '1ère Année Collégiale',
      shortCode: '1AC',
      description: 'الماء في بيئتنا، الحالات الفيزيائية، الكتلة الحجمية، الضغط والضغط الجوي، ومفهوم النموذج الدقائقي.',
      studentEstimate: '~120 تلميذ وتلميذة',
      topicsHighlight: ['الماء والبيئة', 'الكتلة الحجمية', 'الضغط الجوي', 'النموذج الدقائقي']
    },
    '2AC': {
      id: '2AC',
      nameAr: 'السنة الثانية إعدادي',
      nameFr: '2ème Année Collégiale',
      shortCode: '2AC',
      description: 'الهواء المحيط بنا، الجزيئات والذرات، الاحتراقات، التفاعل الكيميائي وقوانينه، والضوء والألوان.',
      studentEstimate: '~120 تلميذ وتلميذة',
      topicsHighlight: ['مكونات الهواء', 'الذرات والجزيئات', 'الاحتراقات', 'قوانين التفاعل']
    }
  } as Record<'1AC' | '2AC', ClassInfo>,

  // Visual Palette
  colors: {
    primary: '#2563eb', // Calm blue accent
    primaryHover: '#1d4ed8',
    primaryLight: '#eff6ff',
    background: '#f8fafc', // Soft light gray
    card: '#ffffff',
    textMain: '#0f172a',
    textMuted: '#64748b',
    border: '#e2e8f0',
  },

  // Arabic UI Labels
  labels: {
    home: 'الرئيسية',
    allPosts: 'جميع المنشورات',
    switchLevel: 'تغيير المستوى الدراسي',
    openFile: 'فتح',
    downloadFile: 'تحميل',
    noPosts: 'لا توجد منشورات منشورة بعد لهذا القسم.',
    latestPosts: 'آخر المستجدات والإعلانات',
    adminArea: 'فضاء الأستاذ',
    adminPortal: 'لوحة التحكم بالإعلانات',
    publishNew: 'نشر إعلان جديد',
    editPost: 'تعديل المنشور',
    deletePost: 'حذف',
    confirmDelete: 'هل أنت متأكد من حذف هذا المنشور نهائياً؟',
    cancel: 'إلغاء',
    saveChanges: 'حفظ التغييرات',
    publish: 'نشر الآن',
    attachmentsTitle: 'المرفقات والمستندات',
    imagesCount: 'صور',
    pdfFile: 'ملف PDF',
    driveLink: 'رابط خارجي',
    previewNotAvailable: 'معاينة غير متوفرة',
    copyLinkSuccess: 'تم نسخ الرابط بنجاح!',
  }
};

export type ClassLevel = typeof siteConfig.classes[number];
export default siteConfig;

```

# src\index.css

```css
@import "tailwindcss";

@layer base {
  :root {
    --font-cairo: 'Cairo', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    color-scheme: light;
  }

  html {
    font-family: var(--font-cairo);
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    direction: rtl;
    background-color: #f8fafc;
  }

  body {
    background-color: #f8fafc;
    color: #0f172a;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Handle mixed Arabic and French/Latin text cleanly */
  .latin-text {
    direction: ltr;
    unicode-bidi: isolate;
    font-family: 'Plus Jakarta Sans', 'Cairo', system-ui, sans-serif;
  }
}

/* Custom subtle scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background-color: #94a3b8;
}

```

# src\main.tsx

```tsx
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

```

# src\pages\AdminPage.tsx

```tsx
import React, { useState, useEffect } from 'react';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  CheckCircle2,
  AlertCircle,
  Pin,
  RefreshCcw,
  Sparkles,
  ArrowRight,
  Eye,
  X
} from 'lucide-react';
import siteConfig, { ClassLevel } from '../config/siteConfig';
import postService, { Post, Attachment, AttachmentType } from '../services/postService';
import authService, { DEMO_TEACHER_CREDENTIALS } from '../services/authService';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(authService.isAuthenticated());
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  // Posts state
  const [posts, setPosts] = useState<Post[]>([]);
  const [filterClass, setFilterClass] = useState<'all' | ClassLevel>('all');
  const [isLoadingPosts, setIsLoadingPosts] = useState<boolean>(true);

  // Form state
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postClass, setPostClass] = useState<ClassLevel>('1AC');
  const [postTitle, setPostTitle] = useState<string>('');
  const [postContent, setPostContent] = useState<string>('');
  const [postPinned, setPostPinned] = useState<boolean>(false);
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  // New attachment sub-form
  const [newAttType, setNewAttType] = useState<AttachmentType>('image');
  const [newAttName, setNewAttName] = useState<string>('');
  const [newAttUrl, setNewAttUrl] = useState<string>('');
  const [newAttSize, setNewAttSize] = useState<string>('');
  const [attFormError, setAttFormError] = useState<string>('');

  // Status feedback
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Prevent indexing for /admin route
  useEffect(() => {
    let metaTag = document.querySelector('meta[name="robots"]');
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('name', 'robots');
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', 'noindex, nofollow');

    return () => {
      metaTag?.setAttribute('content', 'index, follow');
    };
  }, []);

  // Listen to auth
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((user) => {
      setIsAuthenticated(!!user);
    });
    return unsubscribe;
  }, []);

  // Fetch posts when authenticated
  const loadPosts = async () => {
    setIsLoadingPosts(true);
    try {
      const data = await postService.getPosts();
      setPosts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingPosts(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadPosts();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await authService.login(passwordInput);
      if (res.success) {
        setIsAuthenticated(true);
        setPasswordInput('');
      } else {
        setLoginError(res.error || 'فشل تسجيل الدخول.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    setIsAuthenticated(false);
  };

  const resetForm = () => {
    setIsEditing(false);
    setEditingPostId(null);
    setPostClass('1AC');
    setPostTitle('');
    setPostContent('');
    setPostPinned(false);
    setAttachments([]);
    setNewAttName('');
    setNewAttUrl('');
    setNewAttSize('');
    setAttFormError('');
  };

  const startEditPost = (post: Post) => {
    setIsEditing(true);
    setEditingPostId(post.id);
    setPostClass(post.classLevel);
    setPostTitle(post.title);
    setPostContent(post.content);
    setPostPinned(!!post.pinned);
    setAttachments([...post.attachments]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddAttachment = () => {
    if (!newAttName.trim() || !newAttUrl.trim()) {
      setAttFormError('يرجى كتابة اسم الملف والرابط.');
      return;
    }

    setAttachments([
      ...attachments,
      {
        id: `att-${Date.now()}`,
        type: newAttType,
        name: newAttName.trim(),
        url: newAttUrl.trim(),
        size: newAttSize.trim() || (newAttType === 'pdf' ? 'PDF' : newAttType === 'image' ? 'صورة' : 'رابط'),
      },
    ]);

    setNewAttName('');
    setNewAttUrl('');
    setNewAttSize('');
    setAttFormError('');
  };

  const handleRemoveAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!postTitle.trim() || !postContent.trim()) {
      setErrorMessage('يرجى ملء عنوان المنشور والنص بالكامل.');
      return;
    }

    try {
      if (isEditing && editingPostId) {
        await postService.updatePost(editingPostId, {
          classLevel: postClass,
          title: postTitle.trim(),
          content: postContent.trim(),
          pinned: postPinned,
          attachments,
        });
        setSuccessMessage('تم تعديل المنشور بنجاح.');
      } else {
        await postService.createPost({
          classLevel: postClass,
          title: postTitle.trim(),
          content: postContent.trim(),
          pinned: postPinned,
          attachments,
        });
        setSuccessMessage('تم نشر الإعلان بنجاح في فضاء التلاميذ.');
      }

      resetForm();
      await loadPosts();

      setTimeout(() => {
        setSuccessMessage('');
      }, 4000);
    } catch (err: any) {
      setErrorMessage(err?.message || 'حدث خطأ أثناء حفظ المنشور.');
    }
  };

  const handleDeletePost = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنشور؟ لا يمكن التراجع عن هذه العملية.')) {
      await postService.deletePost(id);
      await loadPosts();
      setSuccessMessage('تم حذف المنشور بنجاح.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleResetToDefault = async () => {
    if (window.confirm('هل تريد استرجاع المنشورات النموذجية الأصلية؟ ستتم إعادة ضبط البيانات التجريبية.')) {
      await postService.resetToDefault();
      await loadPosts();
      resetForm();
      setSuccessMessage('تم استرجاع المنشورات النموذجية بنجاح.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  // Preset sample attachment quick-filler for teacher convenience
  const fillSampleAttachment = (type: 'worksheet' | 'lab' | 'pdf' | 'drive') => {
    if (type === 'worksheet') {
      setNewAttType('image');
      setNewAttName('ورقة تمارين: دورة الماء ومعدات القياس');
      setNewAttUrl('/src/assets/images/worksheet_water_cycle_1798412756177.jpg');
      setNewAttSize('1.2 MB');
    } else if (type === 'lab') {
      setNewAttType('image');
      setNewAttName('صورة تجربة: قياس حجم وكتلة السوائل');
      setNewAttUrl('/src/assets/images/lab_experiment_density_1798412757402.jpg');
      setNewAttSize('1.4 MB');
    } else if (type === 'pdf') {
      setNewAttType('pdf');
      setNewAttName('ملخص-شامل-فيزياء-كيمياء.pdf');
      setNewAttUrl('https://raw.githubusercontent.com/mozilla/pdf.js/master/web/compressed.tracemonkey-pldi-09.pdf');
      setNewAttSize('1.5 MB');
    } else if (type === 'drive') {
      setNewAttType('link');
      setNewAttName('رابط مجلد Google Drive للوثائق والملفات');
      setNewAttUrl('https://drive.google.com');
      setNewAttSize('Google Drive');
    }
  };

  // Filtered posts
  const filteredPosts = posts.filter((p) => {
    if (filterClass === 'all') return true;
    return p.classLevel === filterClass;
  });

  // If not authenticated, render Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-60px)] flex items-center justify-center p-4 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm text-center">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mx-auto mb-4 shadow-xs">
            <Lock className="w-6 h-6" />
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            فضاء الأستاذ (لوحة التحكم)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            منطقة مخصصة لأستاذ المادة لنشر الإعلانات وتعديل سلاسل التمارين والمستندات.
          </p>

          <form onSubmit={handleLogin} className="space-y-4 text-right">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                كلمة المرور
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="أدخل كلمة المرور..."
                autoFocus
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-slate-900 transition-all outline-none font-mono"
              />
              <p className="text-[11px] text-slate-400 mt-1.5">
                كلمة المرور التجريبية: <span className="font-mono font-bold text-blue-600">admin</span> أو <span className="font-mono font-bold text-blue-600">physique2025</span>
              </p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-xs cursor-pointer active:scale-98 disabled:opacity-50"
            >
              {isLoggingIn ? 'جاري التحقق...' : 'تسجيل الدخول'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              العودة إلى الصفحة الرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Admin Subheader Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
              Prof
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 block leading-tight">
                لوحة تحكم الأستاذ
              </span>
              <span className="text-xs text-slate-500 leading-tight">
                نشر وإدارة إعلانات 1AC و 2AC
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>معاينة كطالب</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Feedback Alerts */}
        {successMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2.5 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium flex items-center gap-2.5 animate-in fade-in">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Create / Edit Post Card */}
        <section className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-xs mb-8">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                {isEditing ? <Edit3 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {isEditing ? 'تعديل المنشور الحالي' : 'إنشاء إعلان أو سلسلة جديدة'}
                </h2>
                <p className="text-xs text-slate-500">
                  {isEditing ? 'قم بتعديل المحتوى ثم اضغط حفظ التغييرات' : 'انشر إعلاناً أو واجباً مرفقاً بصور أو ملفات'}
                </p>
              </div>
            </div>

            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>إلغاء التعديل</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSavePost} className="space-y-5">
            {/* Class Selector & Pin Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  المستوى الدراسي المستهدف:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPostClass('1AC')}
                    className={`h-11 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
                      postClass === '1AC'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    السنة الأولى (1AC)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPostClass('2AC')}
                    className={`h-11 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
                      postClass === '2AC'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    السنة الثانية (2AC)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  خيارات العرض:
                </label>
                <label className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/70 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={postPinned}
                    onChange={(e) => setPostPinned(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded-sm focus:ring-blue-500"
                  />
                  <Pin className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-semibold text-slate-800">
                    تثبيت المنشور في أعلى قائمة القسم
                  </span>
                </label>
              </div>
            </div>

            {/* Post Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                عنوان المنشور أو السلسلة:
              </label>
              <input
                type="text"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="مثال: سلسلة تمارين رقم 2: الكتلة والكتلة الحجمية..."
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-slate-900 transition-all outline-none"
              />
            </div>

            {/* Announcement Text */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                نص الإعلان والتوجيهات:
              </label>
              <textarea
                rows={5}
                dir="auto"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="اكتب التوجيهات، مواعيد التسليم، أو إرشادات حل التمارين للتلاميذ..."
                className="w-full p-3.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-slate-900 transition-all outline-none resize-y leading-relaxed font-sans"
              />
            </div>

            {/* Attachments Section */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-700">
                  المرفقات المتعددة ({attachments.length}):
                </label>
                <span className="text-[11px] text-slate-400">
                  صور تجارب، أوراق تمارين، ملفات PDF أو روابط Google Drive
                </span>
              </div>

              {/* List of currently attached files */}
              {attachments.length > 0 && (
                <div className="space-y-2 mb-4">
                  {attachments.map((att, idx) => (
                    <div
                      key={att.id || idx}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        {att.type === 'image' && <ImageIcon className="w-4 h-4 text-blue-500 shrink-0" />}
                        {att.type === 'pdf' && <FileText className="w-4 h-4 text-rose-500 shrink-0" />}
                        {att.type === 'link' && <LinkIcon className="w-4 h-4 text-emerald-500 shrink-0" />}
                        <span className="font-semibold text-slate-800 truncate">{att.name}</span>
                        <span className="text-slate-400 font-mono">({att.size || att.type})</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveAttachment(idx)}
                        className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 cursor-pointer"
                        title="حذف هذا المرفق"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Sub-form to add an attachment */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    + إضافة مرفق جديد:
                  </span>

                  {/* Preset quick buttons */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-400">عينات سريعة:</span>
                    <button
                      type="button"
                      onClick={() => fillSampleAttachment('worksheet')}
                      className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 hover:text-blue-600 hover:border-blue-400 cursor-pointer"
                    >
                      ورقة تمارين
                    </button>
                    <button
                      type="button"
                      onClick={() => fillSampleAttachment('lab')}
                      className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 hover:text-blue-600 hover:border-blue-400 cursor-pointer"
                    >
                      صورة تجربة
                    </button>
                    <button
                      type="button"
                      onClick={() => fillSampleAttachment('pdf')}
                      className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 hover:text-rose-600 hover:border-rose-400 cursor-pointer"
                    >
                      ملف PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => fillSampleAttachment('drive')}
                      className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 hover:text-emerald-600 hover:border-emerald-400 cursor-pointer"
                    >
                      Google Drive
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {/* Attachment Type */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      نوع المرفق
                    </label>
                    <select
                      value={newAttType}
                      onChange={(e) => setNewAttType(e.target.value as AttachmentType)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 outline-none"
                    >
                      <option value="image">صورة (JPG / PNG)</option>
                      <option value="pdf">مستند PDF</option>
                      <option value="link">رابط خارجي / Google Drive</option>
                    </select>
                  </div>

                  {/* Attachment Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      اسم المرفق الظاهر للتلميذ
                    </label>
                    <input
                      type="text"
                      value={newAttName}
                      onChange={(e) => setNewAttName(e.target.value)}
                      placeholder="مثال: ورقة التجربة رقم 1 أو سلسلة-تمارين.pdf"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  {/* URL */}
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      رابط الملف أو الصورة (URL / Drive / مسار محلي)
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={newAttUrl}
                      onChange={(e) => setNewAttUrl(e.target.value)}
                      placeholder="https://... أو /src/assets/images/..."
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 font-mono outline-none"
                    />
                  </div>

                  {/* Size label */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      الحجم التقديري
                    </label>
                    <input
                      type="text"
                      value={newAttSize}
                      onChange={(e) => setNewAttSize(e.target.value)}
                      placeholder="مثال: 1.2 MB"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 outline-none"
                    />
                  </div>
                </div>

                {attFormError && (
                  <p className="text-xs text-red-600 font-medium">{attFormError}</p>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddAttachment}
                    className="h-9 px-4 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>إدراج المرفق في القائمة</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Form Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="h-11 px-5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                تفريغ الحقول
              </button>

              <button
                type="submit"
                className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center gap-2 shadow-xs cursor-pointer active:scale-98 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isEditing ? 'حفظ تعديلات المنشور' : 'نشر الإعلان الآن'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Existing Posts Management */}
        <section className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                إدارة المنشورات المنشورة ({posts.length})
              </h3>
              <p className="text-xs text-slate-500">
                يمكنك مراجعة المنشورات، تعديلها أو حذفها
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setFilterClass('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filterClass === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                الكل ({posts.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterClass('1AC')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer ${
                  filterClass === '1AC' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                1AC ({posts.filter((p) => p.classLevel === '1AC').length})
              </button>
              <button
                type="button"
                onClick={() => setFilterClass('2AC')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer ${
                  filterClass === '2AC' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                2AC ({posts.filter((p) => p.classLevel === '2AC').length})
              </button>
            </div>
          </div>

          {/* Posts List */}
          {isLoadingPosts ? (
            <div className="p-8 text-center text-xs text-slate-400">جاري تحميل المنشورات...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              لا توجد منشورات مطابقة للتصفية.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold font-mono shrink-0 mt-0.5 ${
                        post.classLevel === '1AC'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {post.classLevel}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-slate-900 truncate">
                          {post.title}
                        </h4>
                        {post.pinned && (
                          <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded-sm">
                            مثبت
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {post.content}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                        <span>{new Date(post.createdAt).toLocaleDateString('ar-MA')}</span>
                        <span>·</span>
                        <span>{post.attachments?.length || 0} مرفقات</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditPost(post)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>تعديل</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeletePost(post.id)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 hover:border-red-400 hover:text-red-600 text-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>حذف</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Reset sample data helper button */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>بيانات مخزنة حالياً في المتصفح وجاهزة للربط مع Neon Postgres</span>
            <button
              type="button"
              onClick={handleResetToDefault}
              className="text-slate-500 hover:text-slate-800 flex items-center gap-1 text-xs cursor-pointer"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              <span>استعادة البيانات النموذجية الأولية</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminPage;

```

# src\pages\ClassFeedPage.tsx

```tsx
import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, RefreshCw, Layers, Sparkles, BookOpen } from 'lucide-react';
import siteConfig, { ClassLevel } from '../config/siteConfig';
import postService, { Post } from '../services/postService';
import PostCard from '../components/PostCard';

interface ClassFeedPageProps {
  classLevel: ClassLevel;
  onNavigate: (path: string) => void;
}

export const ClassFeedPage: React.FC<ClassFeedPageProps> = ({ classLevel, onNavigate }) => {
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

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <main className="max-w-3xl mx-auto px-4 py-5 sm:py-8 w-full">
        {/* Class Banner & Context Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 mb-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-extrabold text-lg shrink-0 shadow-xs ${
                classLevel === '1AC'
                  ? 'bg-blue-600 text-white'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {classLevel}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                  {classInfo.nameAr}
                </h1>
                <span className="text-xs font-mono text-slate-400 font-medium">
                  ({classInfo.nameFr})
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 line-clamp-1">
                {classInfo.description}
              </p>
            </div>
          </div>

          {/* Quick Level Switcher and Refresh */}
          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(`/${otherClass.toLowerCase()}`)}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>الانتقال إلى {otherClass}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => loadPosts(true)}
              title="تحديث المنشورات"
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
            <h3 className="text-base font-bold text-slate-800 mb-1">
              {siteConfig.labels.noPosts}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              سيقوم الأستاذ بنشر الإعلانات والتمارين قريباً.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
            >
              العودة للصفحة الرئيسية
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3 px-1 text-xs text-slate-500 font-medium">
              <span>{posts.length} منشورات متوفرة</span>
              <span>مرتبة من الأحدث إلى الأقدم</span>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Simple Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-5 px-4 mt-8">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">{siteConfig.brandName}</span>
            <span>·</span>
            <span>{classInfo.nameAr}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
          >
            ← العودة لاختيار المستوى
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ClassFeedPage;

```

# src\pages\HomePage.tsx

```tsx
import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Sparkles, FileText, Image as ImageIcon, Users } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import postService, { Post } from '../services/postService';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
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

  return (
    <div className="min-h-[calc(100vh-60px)] flex flex-col justify-between">
      <main className="max-w-4xl mx-auto px-4 py-6 sm:py-10 w-full">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          {/* Science Badge / Brand */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span className="font-mono">{siteConfig.brandName}</span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>{siteConfig.subject}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            {siteConfig.welcomeLine}
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {siteConfig.welcomeSubtitle}
          </p>

          <p className="text-xs sm:text-sm font-medium text-blue-600 mt-2">
            اختر مستواك الدراسي لمتابعة آخر المنشورات والأنشطة:
          </p>
        </div>

        {/* 2 Large Class Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-3xl mx-auto mb-10">
          {/* Card 1: 1AC */}
          <div
            onClick={() => onNavigate('/1ac')}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200/80 hover:border-blue-500 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between active:scale-[0.99]"
          >
            <div>
              {/* Header inside card */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <span className="text-xl font-extrabold font-mono">1AC</span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-mono">
                  {loading ? '...' : `${posts1AC.length} منشورات`}
                </span>
              </div>

              {/* Title & Level */}
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                {siteConfig.classDetails['1AC'].nameAr}
              </h2>
              <div className="text-xs font-medium text-slate-400 font-mono mb-3">
                {siteConfig.classDetails['1AC'].nameFr}
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {siteConfig.classDetails['1AC'].description}
              </p>

              {/* Topics chips */}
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

            {/* CTA Button */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-blue-600 font-bold text-sm">
              <span>الدخول إلى فضاء 1AC</span>
              <div className="w-8 h-8 rounded-full bg-blue-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Card 2: 2AC */}
          <div
            onClick={() => onNavigate('/2ac')}
            className="group relative bg-white rounded-3xl p-6 sm:p-7 border-2 border-slate-200/80 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between active:scale-[0.99]"
          >
            <div>
              {/* Header inside card */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-xs group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <span className="text-xl font-extrabold font-mono">2AC</span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-mono">
                  {loading ? '...' : `${posts2AC.length} منشورات`}
                </span>
              </div>

              {/* Title & Level */}
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-1">
                {siteConfig.classDetails['2AC'].nameAr}
              </h2>
              <div className="text-xs font-medium text-slate-400 font-mono mb-3">
                {siteConfig.classDetails['2AC'].nameFr}
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {siteConfig.classDetails['2AC'].description}
              </p>

              {/* Topics chips */}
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

            {/* CTA Button */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-emerald-600 font-bold text-sm">
              <span>الدخول إلى فضاء 2AC</span>
              <div className="w-8 h-8 rounded-full bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Information banner */}
        <div className="max-w-3xl mx-auto p-4 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-right">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600 shrink-0" />
            <span>مخصص لتلاميذ المؤسسة التعليمية (~240 تلميذ وتلميذة بالسلك الإعدادي)</span>
          </div>
          <span className="text-slate-400">تحديثات فورية دون الحاجة إلى إنشاء حساب تلميذ</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-700">{siteConfig.brandName}</span>
            <span className="mx-2">·</span>
            <span>{siteConfig.subject} - {siteConfig.subjectFr}</span>
          </div>

          {/* Discreet link for the teacher to access /admin */}
          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="text-slate-400 hover:text-slate-700 text-xs underline underline-offset-4 cursor-pointer"
          >
            {siteConfig.labels.adminArea}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;

```

# src\services\authService.js

```js
export * from './authService.ts';
export { default } from './authService.ts';

```

# src\services\authService.ts

```ts
/**
 * authService.ts
 * Dedicated authentication service for the /admin teacher portal.
 * 
 * NEON AUTH READY:
 * Kept strictly modular and decoupled from UI components.
 * When integrating Neon Auth (@neondatabase/auth or managed sessions):
 * 1. Replace the local session validation below with Neon Auth client calls:
 *    e.g., neonAuth.signInWithPassword({ email, password }) or session verification.
 * 2. Do NOT store plaintext or custom hashes in regular Postgres user tables;
 *    Neon Auth manages authentication tokens, cryptographic hashing, and MFA safely.
 * 3. The UI components (AdminPage, login forms) only call `authService.login(...)`
 *    and `authService.isAuthenticated()` and will need zero changes.
 */

export interface TeacherUser {
  id: string;
  name: string;
  role: 'teacher' | 'admin';
  subject: string;
  email: string;
}

const AUTH_STORAGE_KEY = 'physique_community_auth_v1';

// Default teacher credentials for easy evaluation & local testing
export const DEMO_TEACHER_CREDENTIALS = {
  password: 'admin', // Quick teacher access password
  email: 'prof@physique.ma',
};

class AuthService {
  private currentUser: TeacherUser | null = null;
  private listeners: Array<(user: TeacherUser | null) => void> = [];

  constructor() {
    this.restoreSession();
  }

  private restoreSession(): void {
    try {
      const stored = sessionStorage.getItem(AUTH_STORAGE_KEY) || localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        this.currentUser = JSON.parse(stored);
      }
    } catch {
      this.currentUser = null;
    }
  }

  /**
   * Check if a teacher is currently authenticated
   */
  isAuthenticated(): boolean {
    if (this.currentUser) return true;
    this.restoreSession();
    return !!this.currentUser;
  }

  /**
   * Get the current authenticated teacher profile
   */
  getCurrentUser(): TeacherUser | null {
    return this.currentUser;
  }

  /**
   * Simple teacher login method (supports password or email+password)
   */
  async login(password: string, email?: string): Promise<{ success: boolean; error?: string }> {
    // Simulate brief network latency
    await new Promise((resolve) => setTimeout(resolve, 150));

    const trimmedPass = password.trim();
    // Allow either 'admin' or 'physique2025' or '123456'
    if (
      trimmedPass === DEMO_TEACHER_CREDENTIALS.password ||
      trimmedPass === 'physique2025' ||
      trimmedPass === '123456'
    ) {
      const teacherUser: TeacherUser = {
        id: 'prof-elhadaoui',
        name: 'الأستاذ',
        role: 'teacher',
        subject: 'الفيزياء والكيمياء',
        email: email || DEMO_TEACHER_CREDENTIALS.email,
      };

      this.currentUser = teacherUser;
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(teacherUser));
      this.notifyListeners();
      return { success: true };
    }

    return {
      success: false,
      error: 'كلمة المرور غير صحيحة. يرجى التأكد وإعادة المحاولة.',
    };
  }

  /**
   * Logout the teacher
   */
  async logout(): Promise<void> {
    this.currentUser = null;
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this.notifyListeners();
  }

  /**
   * Subscribe to auth changes
   */
  onAuthStateChanged(callback: (user: TeacherUser | null) => void): () => void {
    this.listeners.push(callback);
    callback(this.currentUser);

    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach((callback) => callback(this.currentUser));
  }
}

export const authService = new AuthService();
export default authService;

```

# src\services\postService.js

```js
export * from './postService.ts';
export { default } from './postService.ts';

```

# src\services\postService.ts

```ts
/**
 * postService.ts
 * Data access layer for announcements, posts, and educational attachments.
 * 
 * BACKEND-READY ARCHITECTURE:
 * Currently persists to browser localStorage with realistic sample posts.
 * When switching to a hosted backend (e.g., Neon Postgres + Object Storage):
 * 1. Replace the localStorage operations below with fetch calls to your Express API routes (/api/posts)
 *    or direct server actions using Drizzle / @neondatabase/serverless.
 * 2. Upload file attachments to your S3/R2/Neon Object Storage bucket first,
 *    storing their public URLs in the `attachments` JSONB column.
 * 3. None of the React UI components will need modification, as this service
 *    maintains a clean, promise-based interface.
 */

export type AttachmentType = 'image' | 'pdf' | 'link';

export interface Attachment {
  id?: string;
  type: AttachmentType;
  name: string;
  url: string;
  size?: string;
}

export interface Post {
  id: string;
  classLevel: '1AC' | '2AC';
  title: string;
  content: string;
  createdAt: string; // ISO String
  pinned?: boolean;
  author?: string;
  attachments: Attachment[];
}

const STORAGE_KEY = 'physique_community_posts_v1';

// Initial realistic seed posts for 1AC (3 posts) and 2AC (2 posts)
const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1ac-1',
    classLevel: '1AC',
    title: 'سلسلة تمارين رقم 1: الماء في بيئتنا والكتلة الحجمية (L\'eau dans notre environnement)',
    content: `السلام عليكم أعزائي تلاميذ الأولى إعدادي،
إليكم السلسلة الأولى من التمارين التطبيقية الخاصة بدرس الماء، الحالات الفيزيائية الثلاث للمادة، وحساب الكتلة الحجمية.
المرجو إنجاز التمارين بدقة في دفتر التمارين المنزلي قبل حصة يوم الأربعاء القادم لمناقشة التصحيح الجماعي في القسم.
بالتوفيق للجميع!`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    pinned: true,
    author: 'أستاذ المادة',
    attachments: [
      {
        id: 'att-1',
        type: 'image',
        name: 'تمرين 1: دورة الماء في الطبيعة ومعدات القياس المخبري',
        url: '/src/assets/images/worksheet_water_cycle_1798412756177.jpg',
        size: '1.2 MB'
      },
      {
        id: 'att-2',
        type: 'image',
        name: 'تمرين 2: تجربة قياس حجم السوائل بواسطة المخبار المدرج',
        url: '/src/assets/images/lab_experiment_density_1798412757402.jpg',
        size: '1.4 MB'
      },
      {
        id: 'att-3',
        type: 'image',
        name: 'تمرين 3: مخطط احتراق وتغيرات المادة والتجارب المخبرية',
        url: '/src/assets/images/worksheet_air_combustion_1798412758540.jpg',
        size: '950 KB'
      }
    ]
  },
  {
    id: 'post-1ac-2',
    classLevel: '1AC',
    title: 'ملخص شامل: الحالات الفيزيائية للمادة والضغط والضغط الجوي (PDF)',
    content: `تلاميذ السنة الأولى إعدادي الأعزاء،
تجدون رفقته ملخصاً مركزاً لدروس الدورة الأولى مع الرسوم التوضيحية وتعاريف المفاهيم الأساسية:
- التمييز بين الأجسام الصلبة المتراصة وغير المتراصة
- السوائل والسطح الحر الأفقي والمستوي
- الغازات وخاصية قابلية الانضغاط والتوسع
- أجهزة القياس: المانومتر (لضغط الغاز المحجوز) والبارومتر (للضغط الجوي).
يمكنكم تحميل الملف وطباعته أو مراجعته مباشرة عبر الهاتف.`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(), // 1 day ago
    pinned: false,
    author: 'أستاذ المادة',
    attachments: [
      {
        id: 'att-pdf-1ac',
        type: 'pdf',
        name: 'ملخص-درس-الحالات-الفيزيائية-والضغط-1AC.pdf',
        // Reliable fallback PDF file
        url: 'https://raw.githubusercontent.com/mozilla/pdf.js/master/web/compressed.tracemonkey-pldi-09.pdf',
        size: '1.8 MB'
      },
      {
        id: 'att-drive-1ac',
        type: 'link',
        name: 'مجلد Google Drive: فيديوهات تعليمية ومحاكاة التجارب الفيزيائية',
        url: 'https://drive.google.com',
        size: 'رابط خارجي'
      }
    ]
  },
  {
    id: 'post-1ac-3',
    classLevel: '1AC',
    title: 'تذكير بموعد المراقبة المستمرة الأولى (الفصل الأول)',
    content: `ليكن في علم جميع تلميذات وتلاميذ السنة الأولى إعدادي (الأفواج 1، 2، 3 و4) أن المراقبة المستمرة رقم 1 ستجرى بحول الله الأسبوع القادم حسب جدول الحصص المعتاد.

المحاور المستهدفة في الامتحان:
1. الماء في بيئتنا والخصائص الفيزيائية لحالات المادة الثلاث.
2. قياس الحجم (المخبار المدرج) والكتلة (الميزان الإلكتروني) وحساب الكتلة الحجمية (ρ = m / V).
3. مفهوم الضغط والضغط الجوي والتحويل بين الوحدات (Pa, hPa, bar).

يرجى إحضار الآلة الحاسبة غير القابلة للبرمجة والأدوات الهندسية. حظاً موفقاً للجميع!`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    pinned: false,
    author: 'أستاذ المادة',
    attachments: []
  },
  {
    id: 'post-2ac-1',
    classLevel: '2AC',
    title: 'ملخص وتمارين درس: الهواء المحيط بنا ومفهوم التفاعل الكيميائي',
    content: `مرحباً بتلاميذ السنة الثانية إعدادي،
تجدون رفقته المخطط التجريبي لاحتراق الشمعة في الهواء تحت ناقوس زجاجي وتفسير صعود الماء بسبب استهلاك ثنائي الأوكسيجين.
تذكير مهم:
- الهواء خليط متجانس يتكون أساساً من 78% غاز ثنائي النتروجين و 21% غاز ثنائي الأوكسيجين، و 1% غازات أخرى.
- يرجى مراجعة الجدول التجريبي والتركيز على التمييز بين التحول الفيزيائي (انصهار الشمع) والتحول الكيميائي (احتراق خيط الشمع).`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), // 12 hours ago
    pinned: true,
    author: 'أستاذ المادة',
    attachments: [
      {
        id: 'att-2ac-img1',
        type: 'image',
        name: 'مخطط تجربة احتراق الشمعة في ناقوس زجاجي ونسبة الأوكسجين',
        url: '/src/assets/images/worksheet_air_combustion_1798412758540.jpg',
        size: '1.1 MB'
      },
      {
        id: 'att-2ac-pdf',
        type: 'pdf',
        name: 'سلسلة-تمارين-مكونات-الهواء-والاحتراقات-2AC.pdf',
        url: 'https://raw.githubusercontent.com/mozilla/pdf.js/master/web/compressed.tracemonkey-pldi-09.pdf',
        size: '1.2 MB'
      }
    ]
  },
  {
    id: 'post-2ac-2',
    classLevel: '2AC',
    title: 'توجيهات الحصة التطبيقية: الذرات والجزيئات والصيغ الكيميائية',
    content: `السلام عليكم،
استعداداً لورشة صنع النماذج الجزيئية (الميثان CH₄، ثنائي أكسيد الكربون CO₂، الماء H₂O، ثنائي الأوكسيجين O₂) خلال الحصة المخبرية القادمة، يرجى الاطلاع على الرموز الاصطلاحية لألوان الذرات:
- الكربون (C): اللون الأسود
- الهيدروجين (H): اللون الأبيض
- الأكسجين (O): اللون الأحمر
- الأزوت / النيتروجين (N): اللون الأزرق

أحضروا معكم كرات العجين الملون والأعواد الخشبية الصغيرة للعمل الجماعي.`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    pinned: false,
    author: 'أستاذ المادة',
    attachments: [
      {
        id: 'att-2ac-banner',
        type: 'image',
        name: 'النماذج الجزيئية والتركيب الذري والجسيمي للمادة',
        url: '/src/assets/images/community_science_banner_1798412758001.jpg',
        size: '1.5 MB'
      }
    ]
  }
];

class PostService {
  private getStoredPosts(): Post[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_POSTS));
        return INITIAL_POSTS;
      }
      return JSON.parse(data) as Post[];
    } catch {
      return INITIAL_POSTS;
    }
  }

  private savePosts(posts: Post[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch (e) {
      console.error('Failed to save posts to localStorage', e);
    }
  }

  /**
   * Fetch all posts, optionally filtered by class level ('1AC' or '2AC')
   * Sorted newest first, pinned posts first.
   */
  async getPosts(classLevel?: '1AC' | '2AC'): Promise<Post[]> {
    // Simulate minimal async delay for realism and smooth transitions
    await new Promise((resolve) => setTimeout(resolve, 80));
    const all = this.getStoredPosts();
    let filtered = classLevel ? all.filter((p) => p.classLevel === classLevel) : all;

    return filtered.sort((a, b) => {
      // Pinned posts top
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      // Newest first
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }

  /**
   * Fetch single post by ID
   */
  async getPostById(id: string): Promise<Post | null> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    const all = this.getStoredPosts();
    return all.find((p) => p.id === id) || null;
  }

  /**
   * Create a new announcement post
   */
  async createPost(postData: Omit<Post, 'id' | 'createdAt'>): Promise<Post> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const all = this.getStoredPosts();
    const newPost: Post = {
      ...postData,
      id: `post-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString(),
      author: postData.author || 'أستاذ المادة'
    };

    const updated = [newPost, ...all];
    this.savePosts(updated);
    return newPost;
  }

  /**
   * Update an existing post
   */
  async updatePost(id: string, updates: Partial<Post>): Promise<Post> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const all = this.getStoredPosts();
    const index = all.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error(`Post with id ${id} not found`);
    }

    const updatedPost: Post = {
      ...all[index],
      ...updates,
      id // preserve ID
    };

    all[index] = updatedPost;
    this.savePosts(all);
    return updatedPost;
  }

  /**
   * Delete a post
   */
  async deletePost(id: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const all = this.getStoredPosts();
    const filtered = all.filter((p) => p.id !== id);
    this.savePosts(filtered);
    return true;
  }

  /**
   * Reset posts back to initial educational dataset
   */
  async resetToDefault(): Promise<Post[]> {
    this.savePosts(INITIAL_POSTS);
    return INITIAL_POSTS;
  }
}

export const postService = new PostService();
export default postService;

```

# tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "types": ["vite/client"],
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "exclude": ["dist"]
}

```

# vite.config.ts

```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

```

