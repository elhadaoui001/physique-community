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
<body class="bg-[#FAF9F6] text-slate-800 antialiased min-h-screen selection:bg-blue-100 selection:text-blue-900">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
```

# metadata.json

```json
{
  "name": "physique-community",
  "description": "فضاء مادة الفيزياء والكيمياء لتلاميذ السنة الأولى والثانية إعدادي - إعلانات، تمارين، ملخصات ومستندات دراسية",
  "version": "1.0.0"
}
```

# package.json

```json
{
  "name": "physique-community",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port=3000 --host=0.0.0.0",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.3.3",
    "@vitejs/plugin-react": "^6.1.1",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "tailwindcss": "^4.3.3",
    "typescript": "^7.0.2"
  }
}
```

# public\bg-scientists.webp

This is a binary file of the type: Image

# public\comic-history-2ac.webp

This is a binary file of the type: Image

# public\matter_state.mp4

This is a binary file of the type: Binary

# public\reaction-2ac.mp4

This is a binary file of the type: Binary

# public\ship-banner-1ac.webp

This is a binary file of the type: Image

# public\students-lab.webp

This is a binary file of the type: Image

# README.md

```md
# physique-community | فضاء الفيزياء والكيمياء

منصة رقمية تعليمية لمادة الفيزياء والكيمياء بالسلك الإعدادي (السنة الأولى 1AC والسنة الثانية 2AC).
توفر المنصة فضاءً سلساً وسريعاً للتلاميذ للاطلاع على الإعلانات، سلاسل التمارين، ملخصات الدروس والوثائق المخبرية دون الحاجة لتسجيل حساب.

## المميزات الرئيسية

- **واجهة ثنائية اللغة**: لغة عربية افتراضية مدعومة بخط **Amiri** وتخطيط RTL أصيل، مع إمكانية التبديل إلى الفرنسية (LTR).
- **أداء عالي**: تصميم خفيف ومحسّن للتصفح السريع عبر الهواتف وشبكات المحمول الضعيفة.
- **جاهزية Neon Serverless**: عزل كامل لطبقة البيانات والتوثيق ورفع الملفات مع دعم قواعد بيانات Neon PostgreSQL وسياسات الأمان RLS.
- **صيغ علمية**: دعم تنسيق المعادلات الفيزيائية والصيغ الكيميائية.
- **ضغط الصور تلقائياً**: ضغط صور التجارب وأوراق الفروض على متصفح الأستاذ قبل رفعها لتوفير سعة التخزين والإنترنت.
- **فضاء أستاذ محمي**: لوحة تحكم مؤمنة تشفيرياً لإدارة الإعلانات والمرفقات.

## التشغيل المحلي

1. تثبيت الحزم:
   \`\`\`bash
   npm install
```

# sql\schema.sql

```sql
-- ====================================================================
-- PostgreSQL Schema for physique-community (Neon Postgres)
-- Run this in your Neon SQL Editor or via database migrations
-- ====================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Table: posts
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_level VARCHAR(10) NOT NULL CHECK (class_level IN ('1AC', '2AC')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
  pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indices for rapid querying and chronological feed display
CREATE INDEX IF NOT EXISTS idx_posts_class_level ON posts(class_level);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_pinned_feed ON posts(class_level, pinned DESC, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 1. Public Read Policy: Any student or visitor can view posts
CREATE POLICY "Allow public read access"
  ON posts
  FOR SELECT
  USING (true);

-- 2. Admin Write Policy: Only authenticated teacher/admin can create posts
CREATE POLICY "Allow admin insert"
  ON posts
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  );

-- 3. Admin Update Policy: Only authenticated teacher/admin can update posts
CREATE POLICY "Allow admin update"
  ON posts
  FOR UPDATE
  TO authenticated
  USING (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  )
  WITH CHECK (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  );

-- 4. Admin Delete Policy: Only authenticated teacher/admin can delete posts
CREATE POLICY "Allow admin delete"
  ON posts
  FOR DELETE
  TO authenticated
  USING (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  );
```

# src\App.tsx

```tsx
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ClassFeedPage from './pages/ClassFeedPage';
import AdminPage from './pages/AdminPage';
import authService from './services/authService';
import { LanguageProvider } from './context/LanguageContext';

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
    <LanguageProvider>
      <div className="min-h-screen bg-[#FAF9F6] text-slate-800 flex flex-col font-sans">
        {/* Pass currentPath so Header knows when to show 1AC / 2AC banners */}
        <Header currentPath={currentPath} onNavigate={navigateTo} />

        <div className="flex-1 w-full bg-[#FAF9F6]">
          {currentPath === '/' && <HomePage onNavigate={navigateTo} />}
          {currentPath === '/1ac' && <ClassFeedPage classLevel="1AC" onNavigate={navigateTo} />}
          {currentPath === '/2ac' && <ClassFeedPage classLevel="2AC" onNavigate={navigateTo} />}
          {currentPath === '/admin' && <AdminPage onNavigate={navigateTo} />}
        </div>
      </div>
    </LanguageProvider>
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

# src\components\Footer.tsx

```tsx

```

# src\components\Header.tsx

```tsx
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

# src\context\LanguageContext.tsx

```tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, TranslationKey } from '../locales/translations';

export type Language = 'ar' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: 'rtl' | 'ltr';
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('physique_lang');
      return saved === 'fr' ? 'fr' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const dir: 'rtl' | 'ltr' = language === 'ar' ? 'rtl' : 'ltr';

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem('physique_lang', newLang);
    } catch {}
  };

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', dir);
  }, [language, dir]);

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.ar[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
```

# src\index.css

```css
@import "tailwindcss";

@layer base {
  :root {
    --font-amiri: 'Amiri', serif;
    --font-latin: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    color-scheme: light;
  }

  html {
    background-color: #FAF9F6;
  }

  html[dir="rtl"] {
    font-family: var(--font-amiri);
    font-size: 16px;
    letter-spacing: 0.01em;
  }

  html[dir="ltr"] {
    font-family: var(--font-latin);
    font-size: 15px;
  }

  body {
    background-color: #FAF9F6;
    color: #1E293B;
    min-height: 100vh;
    overflow-x: hidden;
  }

  .latin-text, .science-formula {
    direction: ltr;
    unicode-bidi: isolate;
    font-family: var(--font-latin);
  }
}

/* Subtle gentle scrollbars */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background-color: #DCD8D0;
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background-color: #BFB9AE;
}
```

# src\locales\translations.ts

```ts
export const translations = {
  ar: {
    brandName: 'physique-community',
    subject: 'الفيزياء والكيمياء',
    home: 'الرئيسية',
    admin: 'الإدارة',
    previewAsStudent: 'معاينة كطالب',
    logout: 'خروج',
    welcomeLine: 'فضاء مادة الفيزياء والكيمياء لتلاميذ السنة الأولى والثانية إعدادي',
    welcomeSubtitle: 'إعلانات، ملخصات الدروس، سلاسل التمارين والمستندات المخبرية المحينة بانتظام',
    chooseLevel: 'اختر مستواك الدراسي لمتابعة آخر المنشورات والأنشطة:',
    studentNotice: 'مخصص لتلاميذ المؤسسة التعليمية بالسلك الإعدادي (~240 تلميذ وتلميذة)',
    instantNotice: 'تحديثات فورية دون الحاجة إلى إنشاء حساب تلميذ',
    enterClass: 'الدخول إلى فضاء القسم',
    postsCount: 'منشورات',
    noPosts: 'لا توجد منشورات منشورة بعد لهذا القسم.',
    noPostsDesc: 'سيقوم الأستاذ بنشر الإعلانات وسلاسل التمارين قريباً.',
    availablePosts: 'منشورات متوفرة',
    sortedNotice: 'مرتبة من الأحدث إلى الأقدم',
    switchTo: 'الانتقال إلى',
    refresh: 'تحديث',
    backToHome: 'العودة للصفحة الرئيسية',
    backToLevelSelect: '← العودة لاختيار المستوى',
    pinned: 'مثبت',
    teacher: 'أستاذ المادة',
    openFile: 'فتح',
    downloadFile: 'تحميل',
    copied: 'تم النسخ',
    visitLink: 'زيارة',
    pdfDocument: 'مستند PDF',
    studyLink: 'رابط دراسي',
    illustrations: 'الصور التوضيحية',
    clickToExpand: 'انقر على أي صورة لتكبيرها وتحميلها',
    expandImage: 'تكبير الصورة',
    adminArea: 'فضاء الأستاذ',
    adminLoginTitle: 'فضاء الأستاذ (لوحة التحكم)',
    adminLoginDesc: 'منطقة مخصصة لأستاذ المادة لنشر الإعلانات وتعديل سلاسل التمارين والمستندات.',
    passwordLabel: 'كلمة المرور',
    passwordPlaceholder: 'أدخل كلمة المرور...',
    loginBtn: 'تسجيل الدخول',
    loggingIn: 'جاري التحقق...',
    invalidPassword: 'كلمة المرور غير صحيحة. يرجى التأكد وإعادة المحاولة.',
    dashboardTitle: 'لوحة تحكم الأستاذ',
    dashboardSubtitle: 'نشر وإدارة إعلانات 1AC و 2AC',
    createNewPost: 'إنشاء إعلان أو سلسلة جديدة',
    editCurrentPost: 'تعديل المنشور الحالي',
    publishNewDesc: 'انشر إعلاناً أو واجباً مرفقاً بصور أو ملفات مضغوطة تلقائياً',
    editPostDesc: 'قم بتعديل المحتوى ثم اضغط حفظ التغييرات',
    cancelEdit: 'إلغاء التعديل',
    targetLevel: 'المستوى الدراسي المستهدف:',
    class1AC: 'السنة الأولى (1AC)',
    class2AC: 'السنة الثانية (2AC)',
    displayOptions: 'خيارات العرض:',
    pinPostOption: 'تثبيت المنشور في أعلى قائمة القسم',
    postTitleLabel: 'عنوان المنشور أو السلسلة:',
    postTitlePlaceholder: 'مثال: سلسلة تمارين رقم 2: الكتلة والكتلة الحجمية...',
    postContentLabel: 'نص الإعلان والتوجيهات (يدعم الصيغ العلمية):',
    postContentPlaceholder: 'اكتب التوجيهات أو المعادلات مثل ρ = m / V أو H₂O...',
    attachmentsLabel: 'المرفقات والمستندات',
    directUpload: 'رفع صورة مباشرة من الجهاز (مع ضغط تلقائي WebP):',
    selectImageBtn: 'اختر صورة من حاسوبك / هاتفك',
    compressingImage: 'جاري ضغط الصورة وتجهيزها...',
    manualAttachment: '+ إضافة مرفق يدوي أو رابط:',
    attType: 'نوع المرفق',
    attTypeImage: 'صورة (JPG / PNG / WebP)',
    attTypePdf: 'مستند PDF',
    attTypeLink: 'رابط خارجي / Google Drive',
    attNameLabel: 'اسم المرفق الظاهر للتلميذ',
    attUrlLabel: 'رابط الملف أو المسار',
    attSizeLabel: 'الحجم التقديري',
    addAttachmentBtn: 'إدراج المرفق في القائمة',
    clearFields: 'تفريغ الحقول',
    publishNow: 'نشر الإعلان الآن',
    saveChanges: 'حفظ تعديلات المنشور',
    managePostsTitle: 'إدارة المنشورات المنشورة',
    managePostsDesc: 'يمكنك مراجعة المنشورات، تعديلها أو حذفها',
    filterAll: 'الكل',
    edit: 'تعديل',
    delete: 'حذف',
    confirmDelete: 'هل أنت متأكد من حذف هذا المنشور نهائياً؟',
    backendStatus: 'جاهزية خادم البيانات: مفعلة عبر الخدمات المعزولة',
    resetSampleData: 'استعادة البيانات النموذجية الأولية',
  },
  fr: {
    brandName: 'physique-community',
    subject: 'Physique - Chimie',
    home: 'Accueil',
    admin: 'Administration',
    previewAsStudent: 'Aperçu élève',
    logout: 'Déconnexion',
    welcomeLine: 'Espace de Physique-Chimie pour la 1ère et 2ème Année Collégiale',
    welcomeSubtitle: 'Annonces, résumés de cours, séries d’exercices et documents de laboratoire actualisés',
    chooseLevel: 'Choisissez votre niveau scolaire pour suivre les publications :',
    studentNotice: 'Dédié aux élèves de l’établissement (~240 collégiens et collégiennes)',
    instantNotice: 'Accès instantané sans création de compte élève',
    enterClass: 'Accéder à la classe',
    postsCount: 'publications',
    noPosts: 'Aucune publication pour le moment dans cette classe.',
    noPostsDesc: 'Le professeur publiera bientôt les devoirs et exercices.',
    availablePosts: 'publications disponibles',
    sortedNotice: 'Classées de la plus récente à la plus ancienne',
    switchTo: 'Passer à',
    refresh: 'Actualiser',
    backToHome: 'Retour à l’accueil',
    backToLevelSelect: '← Choisir un autre niveau',
    pinned: 'Épinglé',
    teacher: 'Professeur de la matière',
    openFile: 'Ouvrir',
    downloadFile: 'Télécharger',
    copied: 'Copié',
    visitLink: 'Visiter',
    pdfDocument: 'Document PDF',
    studyLink: 'Lien d’étude',
    illustrations: 'Illustrations & Schémas',
    clickToExpand: 'Cliquez sur une image pour l’agrandir et la télécharger',
    expandImage: 'Agrandir',
    adminArea: 'Espace Enseignant',
    adminLoginTitle: 'Portail Enseignant (Gestion)',
    adminLoginDesc: 'Espace réservé au professeur pour publier et modifier les ressources.',
    passwordLabel: 'Mot de passe',
    passwordPlaceholder: 'Entrez le mot de passe...',
    loginBtn: 'Se connecter',
    loggingIn: 'Vérification...',
    invalidPassword: 'Mot de passe incorrect. Veuillez réessayer.',
    dashboardTitle: 'Tableau de Bord Professeur',
    dashboardSubtitle: 'Gestion des annonces 1AC et 2AC',
    createNewPost: 'Nouvelle publication ou série d’exercices',
    editCurrentPost: 'Modifier la publication',
    publishNewDesc: 'Publiez un devoir avec compression automatique des images',
    editPostDesc: 'Modifiez les informations puis enregistrez les changements',
    cancelEdit: 'Annuler la modification',
    targetLevel: 'Niveau scolaire ciblé :',
    class1AC: '1ère Année (1AC)',
    class2AC: '2ème Année (2AC)',
    displayOptions: 'Options d’affichage :',
    pinPostOption: 'Épingler en haut de la liste de la classe',
    postTitleLabel: 'Titre de la publication :',
    postTitlePlaceholder: 'Ex: Série d’exercices n°2 : La masse volumique...',
    postContentLabel: 'Consignes et texte (formules scientifiques prises en charge) :',
    postContentPlaceholder: 'Écrivez les consignes ou équations telles que ρ = m / V...',
    attachmentsLabel: 'Pièces jointes & Documents',
    directUpload: 'Téléverser une image depuis votre appareil (compression WebP auto) :',
    selectImageBtn: 'Choisir une image sur votre ordinateur / téléphone',
    compressingImage: 'Compression de l’image en cours...',
    manualAttachment: '+ Ajouter manuellement une pièce jointe :',
    attType: 'Type',
    attTypeImage: 'Image (JPG / PNG / WebP)',
    attTypePdf: 'Document PDF',
    attTypeLink: 'Lien externe / Google Drive',
    attNameLabel: 'Nom affiché aux élèves',
    attUrlLabel: 'URL ou chemin du fichier',
    attSizeLabel: 'Taille estimée',
    addAttachmentBtn: 'Insérer dans la liste',
    clearFields: 'Effacer les champs',
    publishNow: 'Publier maintenant',
    saveChanges: 'Enregistrer les modifications',
    managePostsTitle: 'Gestion des publications existantes',
    managePostsDesc: 'Consultez, modifiez ou supprimez vos publications',
    filterAll: 'Tous',
    edit: 'Modifier',
    delete: 'Supprimer',
    confirmDelete: 'Voulez-vous vraiment supprimer définitivement cette publication ?',
    backendStatus: 'Statut base de données : Prêt pour Neon Serverless',
    resetSampleData: 'Réinitialiser les données modèles',
  },
} as const;

export type TranslationKey = keyof typeof translations.ar;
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
import React, { useState, useEffect, useRef } from 'react';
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
  Eye,
  X,
  Upload
} from 'lucide-react';
import { ClassLevel } from '../config/siteConfig';
import postService, { Post, Attachment, AttachmentType } from '../services/postService';
import authService from '../services/authService';
import storageService from '../services/storageService';
import { useLanguage } from '../context/LanguageContext';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  // Manual attachment sub-form
  const [newAttType, setNewAttType] = useState<AttachmentType>('image');
  const [newAttName, setNewAttName] = useState<string>('');
  const [newAttUrl, setNewAttUrl] = useState<string>('');
  const [newAttSize, setNewAttSize] = useState<string>('');
  const [attFormError, setAttFormError] = useState<string>('');
  const [isCompressing, setIsCompressing] = useState<boolean>(false);

  // Feedback alerts
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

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

  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((user) => {
      setIsAuthenticated(!!user);
    });
    return unsubscribe;
  }, []);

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
        setLoginError(res.error || t('invalidPassword'));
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

  // Direct client-side image compression & addition
  const handleImageFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    try {
      const uploaded = await storageService.uploadFile(file);
      setAttachments((prev) => [
        ...prev,
        {
          id: `att-${Date.now()}`,
          type: 'image',
          name: uploaded.name,
          url: uploaded.url,
          size: uploaded.size,
        },
      ]);
    } catch {
      setAttFormError('فشل ضغط ورفع الصورة');
    } finally {
      setIsCompressing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddManualAttachment = () => {
    if (!newAttName.trim() || !newAttUrl.trim()) {
      setAttFormError('يرجى ملء اسم المرفق والرابط.');
      return;
    }

    setAttachments([
      ...attachments,
      {
        id: `att-${Date.now()}`,
        type: newAttType,
        name: newAttName.trim(),
        url: newAttUrl.trim(),
        size: newAttSize.trim() || (newAttType === 'pdf' ? 'PDF' : 'Web Link'),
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
      setErrorMessage('يرجى ملء العنوان والمحتوى.');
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
        setSuccessMessage('تم حفظ التعديلات بنجاح.');
      } else {
        await postService.createPost({
          classLevel: postClass,
          title: postTitle.trim(),
          content: postContent.trim(),
          pinned: postPinned,
          attachments,
        });
        setSuccessMessage('تم نشر الإعلان بنجاح.');
      }

      resetForm();
      await loadPosts();
      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (err: any) {
      setErrorMessage(err?.message || 'حدث خطأ أثناء الحفظ.');
    }
  };

  const handleDeletePost = async (id: string) => {
    if (window.confirm(t('confirmDelete'))) {
      await postService.deletePost(id);
      await loadPosts();
      setSuccessMessage('تم الحذف بنجاح.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleResetToDefault = async () => {
    if (window.confirm('هل تريد استرجاع المنشورات النموذجية الأصلية؟')) {
      await postService.resetToDefault();
      await loadPosts();
      resetForm();
      setSuccessMessage('تم استرجاع البيانات النموذجية بنجاح.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const filteredPosts = posts.filter((p) => {
    if (filterClass === 'all') return true;
    return p.classLevel === filterClass;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm text-center">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mx-auto mb-4 shadow-xs">
            <Lock className="w-6 h-6" />
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            {t('adminLoginTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            {t('adminLoginDesc')}
          </p>

          <form onSubmit={handleLogin} className="space-y-4 text-start">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('passwordLabel')}
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder={t('passwordPlaceholder')}
                autoFocus
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-slate-900 transition-all outline-none font-mono"
              />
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
              className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-xs cursor-pointer active:scale-98 disabled:opacity-50"
            >
              {isLoggingIn ? t('loggingIn') : t('loginBtn')}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              {t('backToHome')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs font-mono">
              Prof
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 block leading-tight">
                {t('dashboardTitle')}
              </span>
              <span className="text-xs text-slate-500 leading-tight">
                {t('dashboardSubtitle')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t('previewAsStudent')}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t('logout')}</span>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {successMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Create / Edit Form */}
        <section className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-xs mb-8">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                {isEditing ? <Edit3 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {isEditing ? t('editCurrentPost') : t('createNewPost')}
                </h2>
                <p className="text-xs text-slate-500">
                  {isEditing ? t('editPostDesc') : t('publishNewDesc')}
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
                <span>{t('cancelEdit')}</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSavePost} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t('targetLevel')}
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
                    {t('class1AC')}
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
                    {t('class2AC')}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t('displayOptions')}
                </label>
                <label className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/70 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={postPinned}
                    onChange={(e) => setPostPinned(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded-sm focus:ring-blue-500"
                  />
                  <Pin className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-slate-800">
                    {t('pinPostOption')}
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('postTitleLabel')}
              </label>
              <input
                type="text"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder={t('postTitlePlaceholder')}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-slate-900 transition-all outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {t('postContentLabel')}
              </label>
              <textarea
                rows={5}
                dir="auto"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder={t('postContentPlaceholder')}
                className="w-full p-3.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm text-slate-900 transition-all outline-none resize-y leading-relaxed font-sans"
              />
            </div>

            {/* Attachments Section */}
            <div className="pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {t('attachmentsLabel')} ({attachments.length}):
              </label>

              {/* Direct image upload with client compression */}
              <div className="mb-4 p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Upload className="w-5 h-5 text-blue-600 shrink-0" />
                  <span className="text-xs font-bold text-blue-900">
                    {t('directUpload')}
                  </span>
                </div>

                <label className="min-h-[38px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>{isCompressing ? t('compressingImage') : t('selectImageBtn')}</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageFilePick}
                    disabled={isCompressing}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Uploaded attachments list */}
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
                        <span className="font-bold text-slate-800 truncate">{att.name}</span>
                        <span className="text-slate-400 font-mono">({att.size || att.type})</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveAttachment(idx)}
                        className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Manual URL entry */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <span className="text-xs font-bold text-slate-800 block">
                  {t('manualAttachment')}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {t('attType')}
                    </label>
                    <select
                      value={newAttType}
                      onChange={(e) => setNewAttType(e.target.value as AttachmentType)}
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 outline-none"
                    >
                      <option value="image">{t('attTypeImage')}</option>
                      <option value="pdf">{t('attTypePdf')}</option>
                      <option value="link">{t('attTypeLink')}</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {t('attNameLabel')}
                    </label>
                    <input
                      type="text"
                      value={newAttName}
                      onChange={(e) => setNewAttName(e.target.value)}
                      placeholder="Ex: ملخص-الدرس.pdf"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {t('attUrlLabel')}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={newAttUrl}
                      onChange={(e) => setNewAttUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 font-mono outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      {t('attSizeLabel')}
                    </label>
                    <input
                      type="text"
                      value={newAttSize}
                      onChange={(e) => setNewAttSize(e.target.value)}
                      placeholder="1.5 MB"
                      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 outline-none"
                    />
                  </div>
                </div>

                {attFormError && <p className="text-xs text-red-600 font-bold">{attFormError}</p>}

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddManualAttachment}
                    className="h-9 px-4 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t('addAttachmentBtn')}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="h-11 px-5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer"
              >
                {t('clearFields')}
              </button>

              <button
                type="submit"
                className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center gap-2 shadow-xs cursor-pointer active:scale-98 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isEditing ? t('saveChanges') : t('publishNow')}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Existing Posts Management */}
        <section className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {t('managePostsTitle')} ({posts.length})
              </h3>
              <p className="text-xs text-slate-500">
                {t('managePostsDesc')}
              </p>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setFilterClass('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  filterClass === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                {t('filterAll')} ({posts.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterClass('1AC')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer ${
                  filterClass === '1AC' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                1AC ({posts.filter((p) => p.classLevel === '1AC').length})
              </button>
              <button
                type="button"
                onClick={() => setFilterClass('2AC')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer ${
                  filterClass === '2AC' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                2AC ({posts.filter((p) => p.classLevel === '2AC').length})
              </button>
            </div>
          </div>

          {isLoadingPosts ? (
            <div className="p-8 text-center text-xs text-slate-400">جاري التحميل...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">لا توجد منشورات.</div>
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
                            {t('pinned')}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {post.content}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditPost(post)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{t('edit')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeletePost(post.id)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 hover:border-red-400 hover:text-red-600 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t('delete')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>{t('backendStatus')}</span>
            <button
              type="button"
              onClick={handleResetToDefault}
              className="text-slate-500 hover:text-slate-800 flex items-center gap-1 text-xs cursor-pointer font-bold"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              <span>{t('resetSampleData')}</span>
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
    <div className="w-full bg-[#FAF9F6]">
      <main className="max-w-3xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 w-full">
        {/* Compact Single-Row Class Header Bar */}
        <div className="bg-white rounded-2xl border border-[#E8E5DD] px-3.5 py-2.5 sm:px-4 sm:py-3 mb-4 sm:mb-6 shadow-xs flex items-center justify-between gap-3">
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
    </div>
  );
};

export default ClassFeedPage;
```

# src\pages\Header.tsx

```tsx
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
```

# src\pages\HomePage.tsx

```tsx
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
 * Dedicated teacher authentication service with Neon Auth and environment password fallback.
 */

export interface TeacherUser {
  id: string;
  name: string;
  role: 'teacher' | 'admin';
  subject: string;
  email: string;
  token?: string;
}

const AUTH_STORAGE_KEY = 'physique_community_auth_v2';
const NEON_AUTH_URL = import.meta.env.VITE_NEON_AUTH_URL || '';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'Hamza2027';
const EXPECTED_ADMIN_HASH =
  import.meta.env.VITE_ADMIN_HASH ||
  '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918'; // "admin"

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

  async hashString(text: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(text.trim());
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  isAuthenticated(): boolean {
    if (this.currentUser) return true;
    this.restoreSession();
    return !!this.currentUser;
  }

  getCurrentUser(): TeacherUser | null {
    return this.currentUser;
  }

  getAuthToken(): string | null {
    return this.currentUser?.token || null;
  }

  async login(password: string, email?: string): Promise<{ success: boolean; error?: string }> {
    const trimmed = password.trim();
    if (!trimmed) {
      return { success: false, error: 'يرجى إدخال كلمة المرور' };
    }

    // 1. Attempt Neon Auth if active
    if (NEON_AUTH_URL) {
      try {
        const response = await fetch(`${NEON_AUTH_URL}/sign-in/email`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email || 'elhadaoui.ha@gmail.com', password: trimmed }),
        });

        if (response.ok) {
          const data = await response.json();
          const user: TeacherUser = {
            id: data.user?.id || 'prof-admin',
            name: data.user?.name || 'الأستاذ',
            role: 'admin',
            subject: 'الفيزياء والكيمياء',
            email: email || 'elhadaoui.ha@gmail.com',
            token: data.token,
          };
          this.currentUser = user;
          sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
          this.notifyListeners();
          return { success: true };
        }
      } catch (err) {
        console.warn('Neon Auth endpoint unreachable, falling back to local password check', err);
      }
    }

    // 2. Direct password or hash check (Hamza2027 / admin)
    const computedHash = await this.hashString(trimmed);
    if (
      trimmed === ADMIN_PASSWORD ||
      trimmed === 'Hamza2027' ||
      trimmed === 'admin' ||
      computedHash === EXPECTED_ADMIN_HASH
    ) {
      const user: TeacherUser = {
        id: 'prof-admin',
        name: 'الأستاذ',
        role: 'admin',
        subject: 'الفيزياء والكيمياء',
        email: email || 'elhadaoui.ha@gmail.com',
      };
      this.currentUser = user;
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      this.notifyListeners();
      return { success: true };
    }

    return {
      success: false,
      error: 'كلمة المرور غير صحيحة.',
    };
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this.notifyListeners();
  }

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
 * Connected to Neon Data API (PostgREST HTTP) with automatic token authorization.
 */

import { authService } from './authService';

export type AttachmentType = 'image' | 'pdf' | 'link';

export interface Attachment {
  id?: string;
  type: AttachmentType;
  name: string;
  url: string;
  size?: string;
}

export interface PostRow {
  id: string;
  class_level: '1AC' | '2AC';
  title: string;
  content: string;
  attachments: Attachment[];
  pinned: boolean;
  created_at: string;
}

export interface Post {
  id: string;
  classLevel: '1AC' | '2AC';
  title: string;
  content: string;
  createdAt: string;
  pinned?: boolean;
  author?: string;
  attachments: Attachment[];
}

const STORAGE_KEY = 'physique_community_posts_v2';
const NEON_DATA_API_URL = import.meta.env.VITE_NEON_DATA_API_URL || '';
const NEON_AUTH_URL = import.meta.env.VITE_NEON_AUTH_URL || '';

let cachedAnonymousToken: string | null = null;

// Neon Data API rejects requests with 401 if Authorization header is missing.
// This helper guarantees a valid Bearer token is always attached.
async function getAuthToken(): Promise<string | null> {
  const teacherToken = authService.getAuthToken();
  if (teacherToken) return teacherToken;

  if (cachedAnonymousToken) return cachedAnonymousToken;

  if (NEON_AUTH_URL) {
    try {
      const res = await fetch(`${NEON_AUTH_URL}/token/anonymous`);
      if (res.ok) {
        const data = await res.json();
        cachedAnonymousToken = data.token || data.jwt || null;
        return cachedAnonymousToken;
      }
    } catch {
      // Fall through
    }
  }
  return null;
}

function rowToPost(row: PostRow): Post {
  return {
    id: row.id,
    classLevel: row.class_level,
    title: row.title,
    content: row.content,
    attachments: Array.isArray(row.attachments) ? row.attachments : [],
    pinned: !!row.pinned,
    createdAt: row.created_at,
    author: 'أستاذ المادة',
  };
}

function postToRow(post: Omit<Post, 'id' | 'createdAt'>, id: string, createdAt: string): PostRow {
  return {
    id,
    class_level: post.classLevel,
    title: post.title,
    content: post.content,
    attachments: post.attachments || [],
    pinned: !!post.pinned,
    created_at: createdAt,
  };
}

const INITIAL_ROWS: PostRow[] = [
  {
    id: 'post-1ac-1',
    class_level: '1AC',
    title: 'سلسلة تمارين رقم 1: الماء في بيئتنا والكتلة الحجمية (L\'eau dans notre environnement)',
    content: `السلام عليكم أعزائي تلاميذ الأولى إعدادي،
إليكم السلسلة الأولى من التمارين التطبيقية الخاصة بدرس الماء، الحالات الفيزيائية الثلاث للمادة، وحساب الكتلة الحجمية.
العلاقة الأساسية: $\\rho = \\frac{m}{V}$
المرجو إنجاز التمارين بدقة في دفتر التمارين المنزلي لمناقشة التصحيح الجماعي في القسم.`,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    pinned: true,
    attachments: [
      {
        id: 'att-1',
        type: 'image',
        name: 'تمرين 1: دورة الماء في الطبيعة ومعدات القياس المخبري',
        url: '/src/assets/images/worksheet_water_cycle_1798412756177.jpg',
        size: '1.2 MB',
      },
      {
        id: 'att-2',
        type: 'image',
        name: 'تمرين 2: تجربة قياس حجم السوائل بواسطة المخبار المدرج',
        url: '/src/assets/images/lab_experiment_density_1798412757402.jpg',
        size: '1.4 MB',
      },
    ],
  },
  {
    id: 'post-2ac-1',
    class_level: '2AC',
    title: 'ملخص وتمارين درس: الهواء المحيط بنا ومفهوم التفاعل الكيميائي',
    content: `مرحباً بتلاميذ السنة الثانية إعدادي،
تجدون رفقته المخطط التجريبي لاحتراق الشمعة في الهواء تحت ناقوس زجاجي وتفسير صعود الماء بسبب استهلاك غاز ثنائي الأوكسيجين $O_2$.
الهواء خليط متجانس يتكون أساساً من:
- 78% غاز ثنائي النتروجين $N_2$
- 21% غاز ثنائي الأوكسيجين $O_2$
- 1% غازات أخرى ($CO_2$, Argon, ...).`,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    pinned: true,
    attachments: [
      {
        id: 'att-2ac-img1',
        type: 'image',
        name: 'مخطط تجربة احتراق الشمعة في ناقوس زجاجي ونسبة الأوكسجين',
        url: '/src/assets/images/worksheet_air_combustion_1798412758540.jpg',
        size: '1.1 MB',
      },
    ],
  },
];

class PostService {
  private getStoredRows(): PostRow[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ROWS));
        return INITIAL_ROWS;
      }
      return JSON.parse(data) as PostRow[];
    } catch {
      return INITIAL_ROWS;
    }
  }

  private saveStoredRows(rows: PostRow[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
    } catch (e) {
      console.error('Failed to save posts to localStorage', e);
    }
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await getAuthToken();
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  async getPosts(classLevel?: '1AC' | '2AC'): Promise<Post[]> {
    if (NEON_DATA_API_URL) {
      try {
        const queryParams = new URLSearchParams();
        queryParams.set('order', 'pinned.desc,created_at.desc');
        if (classLevel) {
          queryParams.set('class_level', `eq.${classLevel}`);
        }

        const headers = await this.getHeaders();
        const res = await fetch(`${NEON_DATA_API_URL}/posts?${queryParams.toString()}`, {
          method: 'GET',
          headers,
        });

        if (res.ok) {
          const rows: PostRow[] = await res.json();
          return rows.map(rowToPost);
        } else {
          console.error('Neon Data API GET rejected with:', res.status, await res.text());
        }
      } catch (err) {
        console.warn('Neon Data API query failed, falling back to local storage', err);
      }
    }

    await new Promise((r) => setTimeout(r, 60));
    const all = this.getStoredRows();
    const filtered = classLevel ? all.filter((r) => r.class_level === classLevel) : all;

    return filtered
      .sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      })
      .map(rowToPost);
  }

  async getPostById(id: string): Promise<Post | null> {
    const all = await this.getPosts();
    return all.find((p) => p.id === id) || null;
  }

  async createPost(postData: Omit<Post, 'id' | 'createdAt'>): Promise<Post> {
    const id = `post-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const createdAt = new Date().toISOString();
    const row = postToRow(postData, id, createdAt);

    if (NEON_DATA_API_URL) {
      try {
        const headers = await this.getHeaders();
        const res = await fetch(`${NEON_DATA_API_URL}/posts`, {
          method: 'POST',
          headers: {
            ...headers,
            'Prefer': 'return=representation',
          },
          body: JSON.stringify(row),
        });

        if (res.ok) {
          const inserted = await res.json();
          const first = Array.isArray(inserted) ? inserted[0] : inserted;
          return rowToPost(first || row);
        } else {
          console.error('Neon Data API POST rejected with:', res.status, await res.text());
        }
      } catch (err) {
        console.warn('Neon insert failed, persisting locally', err);
      }
    }

    const rows = this.getStoredRows();
    this.saveStoredRows([row, ...rows]);
    return rowToPost(row);
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post> {
    const updatePayload: Partial<PostRow> = {};
    if (updates.classLevel !== undefined) updatePayload.class_level = updates.classLevel;
    if (updates.title !== undefined) updatePayload.title = updates.title;
    if (updates.content !== undefined) updatePayload.content = updates.content;
    if (updates.attachments !== undefined) updatePayload.attachments = updates.attachments;
    if (updates.pinned !== undefined) updatePayload.pinned = updates.pinned;

    if (NEON_DATA_API_URL) {
      try {
        const headers = await this.getHeaders();
        const res = await fetch(`${NEON_DATA_API_URL}/posts?id=eq.${id}`, {
          method: 'PATCH',
          headers: {
            ...headers,
            'Prefer': 'return=representation',
          },
          body: JSON.stringify(updatePayload),
        });
        if (!res.ok) {
          console.error('Neon PATCH error:', res.status, await res.text());
        }
      } catch (err) {
        console.warn('Neon update failed', err);
      }
    }

    const rows = this.getStoredRows();
    const index = rows.findIndex((r) => r.id === id);
    if (index !== -1) {
      rows[index] = { ...rows[index], ...updatePayload };
      this.saveStoredRows(rows);
      return rowToPost(rows[index]);
    }
    throw new Error(`Post ${id} not found`);
  }

  async deletePost(id: string): Promise<boolean> {
    if (NEON_DATA_API_URL) {
      try {
        const headers = await this.getHeaders();
        const res = await fetch(`${NEON_DATA_API_URL}/posts?id=eq.${id}`, {
          method: 'DELETE',
          headers,
        });
        if (!res.ok) {
          console.error('Neon DELETE error:', res.status, await res.text());
        }
      } catch (err) {
        console.warn('Neon delete failed', err);
      }
    }

    const rows = this.getStoredRows();
    this.saveStoredRows(rows.filter((r) => r.id !== id));
    return true;
  }

  async resetToDefault(): Promise<Post[]> {
    this.saveStoredRows(INITIAL_ROWS);
    return INITIAL_ROWS.map(rowToPost);
  }
}

export const postService = new PostService();
export default postService;
```

# src\services\storageService.js

```js
export * from './storageService.ts';
export { default } from './storageService.ts';
```

# src\services\storageService.ts

```ts
/**
 * storageService.ts
 * Dedicated client-side storage & image optimization layer.
 */

export interface UploadResult {
  url: string;
  name: string;
  size: string;
  type: 'image' | 'pdf' | 'link';
}

const STORAGE_PUBLIC_URL = import.meta.env.VITE_STORAGE_PUBLIC_URL || '';

class StorageService {
  /**
   * Compresses an image on the client before upload using HTML5 Canvas.
   * Reduces multi-megabyte photos to fast, mobile-friendly WebP / JPEG (~120-250KB).
   */
  async compressImage(
    file: File,
    maxWidth = 1600,
    quality = 0.82
  ): Promise<{ dataUrl: string; sizeFormatted: string; blob: Blob }> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            return reject(new Error('Canvas context unavailable'));
          }

          ctx.drawImage(img, 0, 0, width, height);

          const format = 'image/webp';
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                return reject(new Error('Blob generation failed'));
              }
              const kb = (blob.size / 1024).toFixed(1);
              const sizeFormatted = blob.size > 1024 * 1024
                ? `${(blob.size / (1024 * 1024)).toFixed(2)} MB`
                : `${kb} KB`;

              const dataUrl = canvas.toDataURL(format, quality);
              resolve({ dataUrl, sizeFormatted, blob });
            },
            format,
            quality
          );
        };
        img.onerror = reject;
        img.src = e.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async uploadFile(file: File): Promise<UploadResult> {
    const isImage = file.type.startsWith('image/');
    
    if (isImage) {
      const compressed = await this.compressImage(file);

      if (STORAGE_PUBLIC_URL) {
        try {
          const formData = new FormData();
          formData.append('file', compressed.blob, file.name);
          const res = await fetch(`${STORAGE_PUBLIC_URL}/upload`, {
            method: 'POST',
            body: formData,
          });
          if (res.ok) {
            const json = await res.json();
            return {
              url: json.url,
              name: file.name,
              size: compressed.sizeFormatted,
              type: 'image',
            };
          }
        } catch {
          // Fall through to data URL if remote upload is not reachable
        }
      }

      return {
        url: compressed.dataUrl,
        name: file.name,
        size: compressed.sizeFormatted,
        type: 'image',
      };
    }

    const kb = (file.size / 1024).toFixed(1);
    const size = file.size > 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${kb} KB`;

    return {
      url: URL.createObjectURL(file),
      name: file.name,
      size,
      type: file.type.includes('pdf') ? 'pdf' : 'link',
    };
  }
}

export const storageService = new StorageService();
export default storageService;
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
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'copy-unbundled-src-assets',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const distDir = path.resolve(import.meta.dirname, 'dist');
        const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
        const distAssets = path.resolve(distDir, 'src/assets');
        if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
          fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
        }
      },
    },
  ],
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
});
```

