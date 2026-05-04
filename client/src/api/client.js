const base =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "";

export function authHeader(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiFetch(path, { token, method = "GET", body } = {}) {
  const opts = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...authHeader(token),
    },
  };
  if (body != null) opts.body = JSON.stringify(body);

  const url = `${base}${path}`;
  const res = await fetch(url, opts);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data.message || res.statusText || "Request failed";
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
}
