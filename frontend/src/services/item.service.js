export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

export const getItems = (filters = {}) => {
  const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
  return request(`/api/items?${query}`);
};
export const getItem = (id) => request(`/api/items/${id}`);
export const createItem = (item) => request('/api/items', { method: 'POST', body: JSON.stringify(item) });
export const updateItem = (id, changes) =>
  request(`/api/items/${id}`, { method: 'PUT', body: JSON.stringify(changes) });
export const deleteItem = (id) => request(`/api/items/${id}`, { method: 'DELETE' });
