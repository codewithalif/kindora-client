import { API } from "./utils";
import { authClient } from "./auth-client";

const TOKEN_KEY = "kindora_token";
let tokenPromise: Promise<string | null> | null = null;

function tokenStillValid(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp !== "number" || payload.exp * 1000 > Date.now() + 30_000;
  } catch {
    return false;
  }
}

async function getToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const cached = localStorage.getItem(TOKEN_KEY);
  if (cached && tokenStillValid(cached)) return cached;
  if (!tokenPromise) {
    tokenPromise = (async () => {
      try {
        const { data, error } = await authClient.token();
        if (!error && data?.token) {
          localStorage.setItem(TOKEN_KEY, data.token);
          return data.token;
        }
        return null;
      } catch {
        return null;
      } finally {
        tokenPromise = null;
      }
    })();
  }
  return tokenPromise;
}

export function clearToken() {
  if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getToken();
  const res = await fetch(`${API}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}),
    },
  });
  const json = await res.json().catch(() => ({ success: false, message: `Request failed (${res.status})` }));
  if (res.status === 401) clearToken();
  if (!res.ok || json.success === false) throw new Error(json.message || `Request failed (${res.status})`);
  return json.data as T;
}

export const apiGet = <T,>(p: string) => apiFetch<T>(p);
export const apiPost = <T,>(p: string, body?: unknown) => apiFetch<T>(p, { method: "POST", body: JSON.stringify(body ?? {}) });
export const apiPatch = <T,>(p: string, body: unknown) => apiFetch<T>(p, { method: "PATCH", body: JSON.stringify(body) });
export const apiDelete = <T,>(p: string) => apiFetch<T>(p, { method: "DELETE" });
