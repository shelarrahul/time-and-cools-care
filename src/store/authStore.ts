import { DB, genId, subscribeDB } from './database';

export type Role = 'admin' | 'user' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  avatar?: string;
  address?: string;
  city?: string;
  pincode?: string;
  joinedDate?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  role: Role;
}

let authState: AuthState = (() => {
  try {
    const saved = localStorage.getItem('tcc_auth');
    if (saved) return JSON.parse(saved) as AuthState;
  } catch {}
  return { user: null, isAuthenticated: false, role: null };
})();

const listeners: Array<() => void> = [];

// Keep auth in sync when DB changes
subscribeDB(() => listeners.forEach(l => l()));

export function getAuth(): AuthState { return authState; }

function persistAuth(state: AuthState) {
  authState = state;
  localStorage.setItem('tcc_auth', JSON.stringify(state));
  listeners.forEach(l => l());
}

export function login(email: string, password: string): { success: boolean; message: string } {
  const found = DB.users.where(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)[0];
  if (!found) return { success: false, message: 'Invalid email or password.' };
  if (!found.isActive) return { success: false, message: 'Account is deactivated. Contact support.' };
  const user: User = {
    id: found.id, name: found.name, email: found.email, phone: found.phone,
    role: found.role, avatar: found.avatar, address: found.address,
    city: found.city, pincode: found.pincode, joinedDate: found.joinedDate,
  };
  persistAuth({ user, isAuthenticated: true, role: found.role });
  return { success: true, message: 'Login successful!' };
}

export function logout() {
  persistAuth({ user: null, isAuthenticated: false, role: null });
}

export function register(
  name: string, email: string, phone: string, password: string
): { success: boolean; message: string } {
  const exists = DB.users.where(u => u.email.toLowerCase() === email.toLowerCase())[0];
  if (exists) return { success: false, message: 'Email already registered. Please login.' };
  const id = genId('user');
  const avatar = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const referralCode = name.replace(/\s/g, '').toUpperCase().slice(0, 6) + Math.floor(Math.random() * 9000 + 1000);
  const newUser = {
    id, name, email, phone, password, role: 'user' as const,
    avatar, address: '', city: '', pincode: '',
    joinedDate: new Date().toISOString().split('T')[0],
    isActive: true, referralCode,
  };
  DB.users.insert(newUser);
  const user: User = { id, name, email, phone, role: 'user', avatar, joinedDate: newUser.joinedDate };
  persistAuth({ user, isAuthenticated: true, role: 'user' });
  return { success: true, message: 'Registration successful! Welcome to Time and Cools Care.' };
}

export function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    const idx = listeners.indexOf(listener);
    if (idx > -1) listeners.splice(idx, 1);
  };
}
