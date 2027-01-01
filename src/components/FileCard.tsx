import React, { useState } from 'react';
import { FileText, Download, Eye, ExternalLink, Check, Link as LinkIcon, AlertTriangle } from 'lucide-react';
import { Attachment, isPdfAttachment, isExpiredBlobUrl, dataUrlToBlob } from '../services/postService';
import { useLanguage } from '../context/LanguageContext';

interface FileCardProps {
  attachment: Attachment;
  onPreview?: () => void;
}

export const FileCard: React.FC<FileCardProps> = ({ attachment, onPreview }) => {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const isPdf = isPdfAttachment(attachment);
  const isLink = attachment.type === 'link';
  const isDeadBlob = isExpiredBlobUrl(attachment.url);

  const notifyExpiredBlob = () => {
    alert(
      language === 'ar'
        ? `ملف PDF (${attachment.name}) غير متوفر لأن الرابط المؤقت السابق منتهي الصلاحية. يرجى إعادة رفع الملف من لوحة التحكم /admin ليتم حفظه بشكل دائم.`
        : `Le fichier PDF (${attachment.name}) est introuvable car son lien temporaire a expiré. Veuillez le re-téléverser depuis la page /admin pour qu'il soit sauvegardé de manière permanente.`
    );
  };

  const handleOpenPreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDeadBlob) {
      notifyExpiredBlob();
      return;
    }

    if (onPreview) {
      onPreview();
      return;
    }

    // If opening without modal
    if (attachment.url.startsWith('data:')) {
      const blob = dataUrlToBlob(attachment.url);
      if (blob) {
        const freshUrl = URL.createObjectURL(blob);
        window.open(freshUrl, '_blank', 'noopener,noreferrer');
        // Do NOT revoke immediately; give 60s delay
        setTimeout(() => URL.revokeObjectURL(freshUrl), 60000);
      }
    } else {
      window.open(attachment.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDeadBlob) {
      notifyExpiredBlob();
      return;
    }

    if (isLink) {
      navigator.clipboard.writeText(attachment.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return;
    }

    // If base64 data URL, convert to Blob first for reliable download
    if (attachment.url.startsWith('data:')) {
      const blob = dataUrlToBlob(attachment.url);
      if (blob) {
        const freshUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = freshUrl;
        link.download = attachment.name || 'document.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        // Do NOT revoke immediately; give generous 60-second delay
        setTimeout(() => URL.revokeObjectURL(freshUrl), 60000);
        return;
      }
    }

    // Regular HTTP/HTTPS URL
    const link = document.createElement('a');
    link.href = attachment.url;
    link.download = attachment.name || 'document.pdf';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-3.5 rounded-xl border transition-all gap-3 group ${
      isDeadBlob ? 'bg-amber-50/70 border-amber-200' : 'bg-slate-50 hover:bg-slate-100/90 border-slate-200/90'
    }`}>
      {/* File Info */}
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${
            isDeadBlob
              ? 'bg-amber-100 text-amber-700 border border-amber-200'
              : isPdf
              ? 'bg-rose-50 text-rose-600 border border-rose-200/70'
              : 'bg-blue-50 text-blue-600 border border-blue-200/70'
          }`}
        >
          {isDeadBlob ? (
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          ) : isPdf ? (
            <FileText className="w-5 h-5" />
          ) : isLink ? (
            <LinkIcon className="w-5 h-5" />
          ) : (
            <ExternalLink className="w-5 h-5" />
          )}
        </div>

        <div className="flex flex-col min-w-0">
          <span
            className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-700 transition-colors truncate block font-mono"
            title={attachment.name}
            dir="auto"
          >
            {attachment.name}
          </span>
          <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500 font-medium">
            <span>
              {isDeadBlob
                ? language === 'ar' ? 'يحتاج إعادة رفع' : 'À re-téléverser'
                : isPdf
                ? language === 'ar' ? 'مستند PDF' : 'Document PDF'
                : language === 'ar' ? 'رابط دراسي' : 'Lien d’étude'}
            </span>
            {attachment.size && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono text-slate-400">{attachment.size}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        <button
          type="button"
          onClick={handleOpenPreview}
          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-blue-500 hover:text-blue-600 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-95"
        >
          <Eye className="w-3.5 h-3.5 text-slate-500" />
          <span>{language === 'ar' ? 'معاينة' : 'Aperçu'}</span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className={`min-h-[38px] px-3 py-1.5 rounded-lg text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-95 ${
            isDeadBlob
              ? 'bg-amber-600 hover:bg-amber-700'
              : isPdf
              ? 'bg-rose-600 hover:bg-rose-700'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLink ? (
            copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-white" />
                <span>{language === 'ar' ? 'تم النسخ' : 'Copié'}</span>
              </>
            ) : (
              <>
                <ExternalLink className="w-3.5 h-3.5 text-white" />
                <span>{language === 'ar' ? 'زيارة' : 'Visiter'}</span>
              </>
            )
          ) : (
            <>
              <Download className="w-3.5 h-3.5 text-white" />
              <span>{language === 'ar' ? 'تحميل' : 'Télécharger'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default FileCard;