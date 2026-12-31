const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "/api").replace(/\/+$/, "");

export interface ApiHealth {
  status: "ok";
  service: string;
  time: string;
}

export interface DbHealth {
  status: "ok" | "error";
  database: "connected" | "unavailable";
}

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export function fetchApiHealth(signal?: AbortSignal): Promise<ApiHealth> {
  return getJson<ApiHealth>("/health", signal);
}

export function fetchDbHealth(signal?: AbortSignal): Promise<DbHealth> {
  return getJson<DbHealth>("/health/db", signal);
}
