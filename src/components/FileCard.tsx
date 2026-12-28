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
