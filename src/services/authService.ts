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