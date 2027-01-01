import React, { useEffect, useCallback, useState, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Image as ImageIcon, AlertTriangle } from 'lucide-react';
import { Attachment, isPdfAttachment, isExpiredBlobUrl, dataUrlToBlob } from '../services/postService';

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
  const currentItem = images[currentIndex];
  const isPdf = isPdfAttachment(currentItem);
  const isDeadBlob = currentItem ? isExpiredBlobUrl(currentItem.url) : false;

  // Holds the fresh Object URL generated exclusively while modal is open
  const [activeObjectUrl, setActiveObjectUrl] = useState<string | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  // Generate fresh Object URL for base64 PDFs when modal opens / item changes
  useEffect(() => {
    // Revoke previous URL if any when switching items
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
      setActiveObjectUrl(null);
    }

    if (!isOpen || !currentItem || isDeadBlob) return;

    if (isPdf && currentItem.url.startsWith('data:')) {
      const blob = dataUrlToBlob(currentItem.url);
      if (blob) {
        const freshUrl = URL.createObjectURL(blob);
        objectUrlRef.current = freshUrl;
        setActiveObjectUrl(freshUrl);
      }
    } else {
      setActiveObjectUrl(currentItem.url);
    }

    // Cleanup: revoke ONLY when modal actually closes or item navigates
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, [isOpen, currentItem, isPdf, isDeadBlob]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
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

  if (!isOpen || !currentItem) return null;

  const resolvedUrl = activeObjectUrl || currentItem.url;

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDeadBlob) {
      alert(`Le fichier ${currentItem.name} est introuvable car son lien temporaire a expiré.`);
      return;
    }

    const link = document.createElement('a');
    link.href = resolvedUrl;
    link.download = currentItem.name || (isPdf ? 'document.pdf' : `image-${currentIndex + 1}.jpg`);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Aperçu plein écran"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md select-none animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Top Bar / Controls */}
      <div
        className="absolute top-0 inset-x-0 h-16 px-4 md:px-6 flex items-center justify-between z-10 bg-gradient-to-b from-black/80 to-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        {/* File Details */}
        <div className="flex items-center gap-3 text-white min-w-0">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              isDeadBlob
                ? 'bg-amber-500/30 text-amber-300'
                : isPdf
                ? 'bg-rose-500/30 text-rose-300'
                : 'bg-white/10 text-white/80'
            }`}
          >
            {isDeadBlob ? <AlertTriangle className="w-4 h-4" /> : isPdf ? <FileText className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
          </div>
          <div className="flex flex-col min-w-0">
            <span
              className="text-xs sm:text-sm font-semibold tracking-wide text-white truncate max-w-[200px] sm:max-w-md font-mono"
              title={currentItem.name}
            >
              {currentItem.name || (isPdf ? 'Document PDF' : 'Illustration')}
            </span>
            {images.length > 1 && (
              <span className="text-[11px] text-white/70 font-mono">
                {currentIndex + 1} / {images.length}
              </span>
            )}
          </div>
        </div>

        {/* Actions: Open in new tab + Download + Close */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Open in new tab (never called on dead blob) */}
          {isPdf && !isDeadBlob && resolvedUrl && (
            <a
              href={resolvedUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Ouvrir dans un nouvel onglet"
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ouvrir</span>
            </a>
          )}

          {/* Download */}
          {!isDeadBlob && (
            <button
              type="button"
              onClick={handleDownload}
              title="Télécharger"
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Télécharger</span>
            </button>
          )}

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            title="Fermer (Esc)"
            className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-white/10 hover:bg-red-500/80 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Media Container */}
      <div
        className="relative w-full h-full flex items-center justify-center p-3 pt-18 pb-6 sm:p-8 sm:pt-20"
        onClick={(e) => e.stopPropagation()}
      >
        {isDeadBlob ? (
          /* Dead Blob Warning State */
          <div className="w-full max-w-md p-6 sm:p-8 bg-white rounded-2xl shadow-2xl text-center space-y-3 animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Fichier introuvable</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Le fichier <span className="font-mono font-bold text-slate-800">{currentItem.name}</span> utilisait un lien temporaire qui a expiré.
            </p>
            <p className="text-xs text-blue-600 font-semibold bg-blue-50 py-2 px-3 rounded-lg">
              Veuillez re-téléverser ce PDF depuis le panneau d'administration pour qu'il soit sauvegardé de manière permanente.
            </p>
          </div>
        ) : isPdf ? (
          /* Live PDF Viewer inside iframe */
          <div className="w-full max-w-4xl h-[78vh] sm:h-[80vh] flex flex-col bg-white rounded-xl shadow-2xl overflow-hidden border border-white/20">
            {resolvedUrl ? (
              <iframe
                src={resolvedUrl}
                title={currentItem.name || 'Aperçu Document PDF'}
                className="w-full h-full bg-white rounded-xl"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                Chargement du document PDF...
              </div>
            )}
          </div>
        ) : (
          /* Image Viewer */
          <img
            src={currentItem.url}
            alt={currentItem.name || `Image ${currentIndex + 1}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="max-h-[85vh] max-w-[95vw] object-contain rounded-lg shadow-2xl transition-transform duration-200 select-none"
          />
        )}

        {/* Previous Button */}
        {images.length > 1 && currentIndex > 0 && (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex - 1)}
            aria-label="Précédent"
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Next Button */}
        {images.length > 1 && currentIndex < images.length - 1 && (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex + 1)}
            aria-label="Suivant"
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-all cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnails Strip for 2+ items */}
      {images.length > 1 && (
        <div
          className="absolute bottom-3 inset-x-0 flex justify-center items-center gap-2 px-4 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 max-w-full overflow-x-auto">
            {images.map((item, idx) => {
              const itemIsPdf = isPdfAttachment(item);
              return (
                <button
                  key={item.id || idx}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  className={`relative w-11 h-11 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 flex items-center justify-center ${
                    idx === currentIndex
                      ? 'border-blue-500 ring-2 ring-blue-500/50 scale-105 bg-slate-800'
                      : 'border-transparent opacity-60 hover:opacity-100 bg-slate-900'
                  }`}
                >
                  {itemIsPdf ? (
                    <FileText className="w-5 h-5 text-rose-400" />
                  ) : (
                    <img
                      src={item.url}
                      alt={`Miniature ${idx + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageLightbox;