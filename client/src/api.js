const BASE = import.meta.env.VITE_API_URL || "/api";

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export function getAbout() {
  return fetch(`${BASE}/about`).then(handle);
}

export function getCollection(name, query = "") {
  const url = query ? `${BASE}/${name}?q=${encodeURIComponent(query)}` : `${BASE}/${name}`;
  return fetch(url).then(handle);
}

export function globalSearch(query) {
  return fetch(`${BASE}/search?q=${encodeURIComponent(query)}`).then(handle);
}

export function submitComplaint(payload) {
  return fetch(`${BASE}/complaints`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(handle);
}
