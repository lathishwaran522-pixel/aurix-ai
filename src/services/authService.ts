const API_BASE_URL = import.meta.env.VITE_API_URL !== undefined
  ? import.meta.env.VITE_API_URL
  : (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '');

const SESSION_KEY = 'aurix_auth_session';
const USERS_KEY = 'aurix_local_users';

// Salted SHA-256 hash for authorized owner offline verification (never plaintext)
const OWNER_EMAIL = 'lathishwaran522@gmail.com';
const OWNER_SHA256 = '90f54b044fe7881ed4f1713018a27fdb1e5145bc2828270ed115d951a2b6cebd';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'public';
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}

async function sha256Hex(input: string): Promise<string> {
  const enc = new TextEncoder().encode(input);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export class AuthService {
  static getSession(): AuthSession | null {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed?.token && parsed?.user?.email) return parsed;
      return null;
    } catch {
      return null;
    }
  }

  static saveSession(session: AuthSession) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  static logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  static async login(email: string, password: string): Promise<AuthSession> {
    const cleanEmail = email.trim().toLowerCase();

    // 1. Try FastAPI backend /api/auth/login
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password }),
      });

      if (res.ok) {
        const data = await res.json();
        const session: AuthSession = {
          token: data.access_token,
          user: data.user,
        };
        this.saveSession(session);
        return session;
      }

      if (res.status === 401) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || 'Invalid email or password.');
      }
    } catch (err: any) {
      if (err?.message === 'Invalid email or password.') throw err;
      // Backend unreachable -> fall through to SHA-256 verified offline auth
    }

    // 2. Offline / static fallback with salted SHA-256 verification
    const digest = await sha256Hex(`aurix-salt:${password}`);
    if (cleanEmail === OWNER_EMAIL && digest === OWNER_SHA256) {
      const session: AuthSession = {
        token: `aurix-local-${Date.now()}`,
        user: {
          id: 'usr_owner_lathish_001',
          name: 'Lathishwaran',
          email: OWNER_EMAIL,
          role: 'owner',
        },
      };
      this.saveSession(session);
      return session;
    }

    const localUsers: Record<string, { name: string; hash: string; id: string }> = JSON.parse(
      localStorage.getItem(USERS_KEY) || '{}'
    );
    const localUser = localUsers[cleanEmail];
    if (localUser && localUser.hash === digest) {
      const session: AuthSession = {
        token: `aurix-local-${Date.now()}`,
        user: {
          id: localUser.id,
          name: localUser.name,
          email: cleanEmail,
          role: 'public',
        },
      };
      this.saveSession(session);
      return session;
    }

    throw new Error('Invalid email or password.');
  }

  static async register(name: string, email: string, password: string): Promise<AuthSession> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters.');
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: cleanEmail, password }),
      });

      if (res.ok) {
        const data = await res.json();
        const session: AuthSession = {
          token: data.access_token,
          user: data.user,
        };
        this.saveSession(session);
        return session;
      }

      if (res.status === 400 || res.status === 409) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || 'Registration failed.');
      }
    } catch (err: any) {
      if (err?.message && !err.message.includes('Failed to fetch')) throw err;
    }

    const localUsers: Record<string, { name: string; hash: string; id: string }> = JSON.parse(
      localStorage.getItem(USERS_KEY) || '{}'
    );
    if (cleanEmail === OWNER_EMAIL || localUsers[cleanEmail]) {
      throw new Error('An account with this email already exists.');
    }

    const hash = await sha256Hex(`aurix-salt:${password}`);
    const id = `usr_pub_${Date.now()}`;
    localUsers[cleanEmail] = { name: name.trim() || cleanEmail.split('@')[0], hash, id };
    localStorage.setItem(USERS_KEY, JSON.stringify(localUsers));

    const session: AuthSession = {
      token: `aurix-local-${Date.now()}`,
      user: {
        id,
        name: localUsers[cleanEmail].name,
        email: cleanEmail,
        role: 'public',
      },
    };
    this.saveSession(session);
    return session;
  }
}
