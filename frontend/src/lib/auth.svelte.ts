import { api } from './api';

export type User = { id: string; email: string; username: string };

class AuthStore {
  user = $state<User | null>(null);
  loaded = $state(false);

  // dipanggil sekali waktu website dibuka: cek cookie session masih valid atau tidak
  async load() {
    try {
      const { user } = await api<{ user: User }>('/auth/me');
      this.user = user;
    } catch {
      this.user = null;
    } finally {
      this.loaded = true;
    }
  }

  async register(email: string, username: string, password: string, remember: boolean) {
    const { user } = await api<{ user: User }>('/auth/register', {
      method: 'POST',
      body: { email, username, password, remember }
    });
    this.user = user;
  }

  async login(email: string, password: string, remember: boolean) {
    const { user } = await api<{ user: User }>('/auth/login', {
      method: 'POST',
      body: { email, password, remember }
    });
    this.user = user;
  }

  async logout() {
    try {
      await api('/auth/logout', { method: 'POST' });
    } finally { 
      // walau sesi di server sudah habis (401), di frontend tetap dianggap logout
      this.user = null;
    }  
  }
}

export const auth = new AuthStore();
