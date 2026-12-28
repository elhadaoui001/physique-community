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
