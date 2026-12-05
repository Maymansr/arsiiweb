import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const SESSION_KEY = 'serbiny-session';
const ACCOUNTS_KEY = 'serbiny-accounts';
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

async function hashPassword(password) {
  if (!window.crypto?.subtle) return password;
  const encoded = new TextEncoder().encode(password);
  const digest = await window.crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function readAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY));
      if (session?.expiresAt > Date.now() && ['customer', 'professional', 'admin'].includes(session.user?.role)) {
        return session.user;
      }
      localStorage.removeItem(SESSION_KEY);
    } catch {
      localStorage.removeItem(SESSION_KEY);
    }
    return null;
  });

  useEffect(() => {
    if (!currentUser) return undefined;
    const timer = window.setTimeout(() => {
      setCurrentUser(null);
      localStorage.removeItem(SESSION_KEY);
    }, Math.max(0, Number(JSON.parse(localStorage.getItem(SESSION_KEY))?.expiresAt || 0) - Date.now()));
    return () => window.clearTimeout(timer);
  }, [currentUser]);

  function saveSession(user) {
    const session = {
      token: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
      expiresAt: Date.now() + SESSION_DURATION_MS,
      user,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setCurrentUser(user);
  }

  async function register({ name, email, password, role }) {
    const normalizedEmail = email.trim().toLowerCase();
    if (!['customer', 'professional'].includes(role)) {
      throw new Error('Veuillez choisir un rôle valide.');
    }
    const accounts = readAccounts();
    if (accounts.some((account) => account.email === normalizedEmail)) {
      throw new Error('Un compte existe déjà avec cette adresse e-mail.');
    }
    const account = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      role,
      passwordHash: await hashPassword(password),
    };
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]));
    saveSession({ id: account.id, name: account.name, email: account.email, role: account.role });
    return account.role;
  }

  async function login({ email, password, role }) {
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await hashPassword(password);
    const account = readAccounts().find((item) => item.email === normalizedEmail);

    if (!account) {
      const demoRole = role || 'customer';
      if (password.length < 6) throw new Error('Le mot de passe doit contenir au moins 6 caractères.');
      saveSession({
        id: `demo-${demoRole}`,
        name: demoRole === 'professional' ? 'Professionnel Serbiny' : 'Amira Ben Salem',
        email: normalizedEmail,
        role: demoRole,
      });
      return demoRole;
    }

    if (account.passwordHash !== passwordHash) {
      throw new Error('Adresse e-mail ou mot de passe incorrect.');
    }
    if (role && role !== account.role) {
      throw new Error(`Ce compte est enregistré comme ${account.role === 'customer' ? 'client' : 'professionnel'}.`);
    }
    saveSession({ id: account.id, name: account.name, email: account.email, role: account.role });
    return account.role;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  }

  const value = {
    currentUser,
    isAuthenticated: Boolean(currentUser),
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
