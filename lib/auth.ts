import type { AuthSession } from "@/lib/types";

const SESSION_KEY = "va_user_session";
const SESSION_EVENT = "va-auth-changed";

const isBrowser = () => typeof window !== "undefined";

const emitSessionChange = () => {
  if (!isBrowser()) return;
  window.dispatchEvent(new CustomEvent(SESSION_EVENT));
};

export function storeUserSession(session: AuthSession) {
  if (!isBrowser()) return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  emitSessionChange();
}

export function readUserSession(): AuthSession | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthSession;
  } catch (error) {
    console.error("Failed to parse stored session", error);
    return null;
  }
}

export function readUserToken() {
  return readUserSession()?.token ?? null;
}

export function clearUserSession() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(SESSION_KEY);
  emitSessionChange();
}

export function subscribeToAuthChanges(callback: () => void) {
  if (!isBrowser()) {
    return () => undefined;
  }

  const handler = () => callback();
  window.addEventListener(SESSION_EVENT, handler);
  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(SESSION_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
