// Small fetch wrapper that attaches the JWT and parses JSON
const BASE = '/api';

export async function api(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

// Format prices in Pakistani Rupees, e.g. Rs 12,500
export const formatPKR = (amount) =>
  'Rs ' + Number(amount || 0).toLocaleString('en-PK');