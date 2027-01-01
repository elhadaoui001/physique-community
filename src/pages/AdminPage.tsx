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
  Upload,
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
  const { t, language } = useLanguage();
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
  const [isUploading, setIsUploading] = useState<boolean>(false);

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

  // Direct client-side image and PDF upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setAttFormError('');
    try {
      const uploaded = await storageService.uploadFile(file);
      setAttachments((prev) => [
        ...prev,
        {
          id: `att-${Date.now()}`,
          type: uploaded.type, // 'image' or 'pdf'
          name: uploaded.name,
          url: uploaded.url,
          size: uploaded.size,
        },
      ]);
    } catch {
      setAttFormError(
        language === 'ar' ? 'فشل رفع الملف وتجهيزه' : 'Échec du téléversement du fichier'
      );
    } finally {
      setIsUploading(false);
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

  // Login View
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

  // Admin Dashboard View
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

              {/* Direct image & PDF upload button */}
              <div className="mb-4 p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Upload className="w-5 h-5 text-blue-600 shrink-0" />
                  <span className="text-xs font-bold text-blue-900">
                    {language === 'ar'
                      ? 'رفع صورة تجربة أو مستند PDF مباشرة:'
                      : 'Téléverser une image ou un document PDF :'}
                  </span>
                </div>

                <label className="min-h-[38px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>
                    {isUploading
                      ? language === 'ar'
                        ? 'جاري تجهيز الملف...'
                        : 'Téléversement en cours...'
                      : language === 'ar'
                      ? 'اختر صورة أو ملف PDF'
                      : 'Choisir image ou PDF'}
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf,application/pdf"
                    onChange={handleFileUpload}
                    disabled={isUploading}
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

              {/* Manual URL / Link input */}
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
                      placeholder="Ex: P1_Exercices.pdf"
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