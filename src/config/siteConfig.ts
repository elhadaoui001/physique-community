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
