import { getSession } from "./auth-helper.js";
const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

async function request(path, options, errorMessage) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || errorMessage);
  }

  return result.data;
}

function writeOptions(method, record, requiresAuth) {
  const headers = {};
  const token = requiresAuth ? getSession()?.token : null;

  if (record !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return { method, headers, body: JSON.stringify(record) };
}

export function list(resource, signal) {
  return request(`/api/${resource}`, { signal }, "Could not load records.");
}

export function create(resource, record) {
  const options = writeOptions("POST", record, resource !== "users");
  return request(`/api/${resource}`, options, "Could not save the record.");
}

export function update(resource, id, record) {
  const options = writeOptions("PUT", record, true);
  return request(`/api/${resource}/${id}`, options, "Could not update the record.");
}

export function remove(resource, id) {
  const options = writeOptions("DELETE", undefined, true);
  return request(`/api/${resource}/${id}`, options, "Could not delete the record.");
}

export function signin(credentials) {
  const options = writeOptions("POST", credentials, false);
  return request("/api/auth/signin", options, "Could not sign in.");
}
