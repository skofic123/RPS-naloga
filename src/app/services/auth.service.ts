import { Injectable, computed, signal } from '@angular/core';

/** Podatki o uporabniku. */
export interface User {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  role: 'uporabnik' | 'administrator';
}

/** Uporabnik, kot je shranjen v brskalniku (skupaj z geslom). */
interface StoredUser extends User {
  password: string;
}

const USERS_KEY = 'golzona-users';
const SESSION_KEY = 'golzona-session';

/**
 * Začasna avtentikacija samo na strani brskalnika (localStorage).
 *
 * OPOMBA: to je samo za predstavitev čelnega dela. Gesla so shranjena v brskalniku,
 * kar NI varno. Ko bo dodan Node.js zaledni del, bo registracija in prijava potekala
 * prek REST API-ja (zgoščena gesla v bazi + JWT žeton).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly user = signal<User | null>(this.loadSession());

  /** Trenutno prijavljen uporabnik (ali null). */
  readonly currentUser = this.user.asReadonly();
  readonly isLoggedIn = computed(() => this.user() !== null);

  /** Registrira novega uporabnika in ga takoj prijavi. Vrne besedilo napake ali null. */
  register(data: Omit<User, 'role'> & { password: string }): string | null {
    const users = this.loadUsers();
    const email = data.email.trim().toLowerCase();

    if (users.some((u) => u.email === email)) {
      return 'Uporabnik s tem e-poštnim naslovom že obstaja.';
    }

    const newUser: StoredUser = { ...data, email, role: 'uporabnik' };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    this.startSession(newUser);
    return null;
  }

  /** Prijavi uporabnika. Vrne besedilo napake ali null. */
  login(email: string, password: string): string | null {
    const found = this.loadUsers().find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password,
    );
    if (!found) {
      return 'Napačen e-poštni naslov ali geslo.';
    }
    this.startSession(found);
    return null;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.user.set(null);
  }

  private startSession(stored: StoredUser): void {
    const { password, ...user } = stored;
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    this.user.set(user);
  }

  private loadUsers(): StoredUser[] {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]') as StoredUser[];
    } catch {
      return [];
    }
  }

  private loadSession(): User | null {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as User | null;
    } catch {
      return null;
    }
  }
}
