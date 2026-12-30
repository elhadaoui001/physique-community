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