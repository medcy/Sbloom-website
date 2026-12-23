import { getCurrentRequest } from './requestContext';

export function parseCookieHeader(cookieHeader: string | null): Map<string, string> {
  const map = new Map<string, string>();
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        map.set(key, decodeURIComponent(val));
      } catch {
        map.set(key, val);
      }
    }
  }
  return map;
}

export async function cookies() {
  const req = getCurrentRequest();
  const map = parseCookieHeader(req?.headers.get('cookie') ?? null);
  return {
    get(name: string) {
      const value = map.get(name);
      return value !== undefined ? { name, value } : undefined;
    },
    getAll() {
      return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
    },
    has(name: string) {
      return map.has(name);
    },
  };
}
