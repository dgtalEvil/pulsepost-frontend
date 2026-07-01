const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
const USER_ID = process.env.NEXT_PUBLIC_USER_ID || 'dev-user';

export async function apiFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': USER_ID,
      ...(init?.headers as Record<string, string>),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${text}`);
  }
  return res.json();
}
