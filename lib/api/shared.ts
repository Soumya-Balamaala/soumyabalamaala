export const ACCODE = 'SOU';

// No server-side proxy — always call the backend directly at its absolute
// URL. Client-side calls will fail with CORS errors until the backend sends
// Access-Control-Allow-Origin headers for this app's origin.
export function resolveUrl(path: string): string {
  return `${process.env.NEXT_PUBLIC_API_URL || 'https://console.devmarvibe.com'}${path}`;
}

/** A request that reached the server and got a non-2xx answer. `status` drives the retry policy. */
export class HttpError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'HttpError';
  }
}

export async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(resolveUrl(path), { cache: 'no-store' });
  if (!response.ok) {
    throw new HttpError(`Request failed: ${path} (${response.status})`, response.status);
  }
  return response.json();
}

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(resolveUrl(path), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = result?.respdesc || result?.message || `Request failed: ${path} (${response.status})`;
    throw new HttpError(message, response.status);
  }
  return result as T;
}
