// API service using environment-provided base URL.
const BASE = import.meta.env.VITE_API_BASE || "";

async function request(path, options = {}) {
  const url = `${BASE}${path}`;
  const res = await fetch(url, options);
  // assume backend returns JSON for all endpoints
  return res.json();
}

export async function signup(payload) {
  return request(`/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function login(payload) {
  return request(`/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function uploadResumeDetails(payload, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return request(`/api/uploadResumeDetails`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
}

export async function getResumeById(id, token) {
  const headers = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return request(`/api/getResumeById/${encodeURIComponent(id)}`, { headers });
}

export async function getResumeByName(name, token) {
  const headers = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return request(`/api/getResumeByName/${encodeURIComponent(name)}`, {
    headers,
  });
}
