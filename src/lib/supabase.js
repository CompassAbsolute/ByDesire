import 'server-only';

// Calls Supabase's REST API with the secret key, which bypasses row level security. Server only.
export async function supabase(path, { headers, ...init } = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL or SUPABASE_SECRET_KEY is not set');

  const res = await fetch(url + path, {
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...headers },
  });
  const text = await res.text();
  if (!res.ok) {
    // Only the message: Postgres "details" can repeat the lead's personal details into the logs
    let message = '';
    try {
      message = JSON.parse(text).message;
    } catch {}
    throw new Error(`Supabase ${res.status} on ${path.split('?')[0]}: ${message}`);
  }
  return text ? JSON.parse(text) : null;
}
