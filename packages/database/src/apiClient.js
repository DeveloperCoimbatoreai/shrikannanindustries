const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

export const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  (isLocalhost ? 'http://localhost:4000' : '');

const TOKEN_KEY = 'kannan_admin_token';

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token) {
  if (typeof window === 'undefined') return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const apiClient = {
  // Auth
  login: (payload) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/api/auth/me'),
  logout: () => request('/api/auth/logout', { method: 'POST' }),

  // Categories
  getCategories: () => request('/api/categories'),
  createCategory: (payload) =>
    request('/api/categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateCategory: (id, payload) =>
    request(`/api/categories/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  reorderCategories: (orderedIds) =>
    request('/api/categories/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteCategory: (id) => request(`/api/categories/${id}`, { method: 'DELETE' }),

  // Commercial Items
  getCommercialItems: () => request('/api/commercial-items'),
  createCommercialItem: (payload) =>
    request('/api/commercial-items', { method: 'POST', body: JSON.stringify(payload) }),
  updateCommercialItem: (id, payload) =>
    request(`/api/commercial-items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteCommercialItem: (id) =>
    request(`/api/commercial-items/${id}`, { method: 'DELETE' }),

  // Home Interiors CRUD
  getHomeInteriors: () => request('/api/home-interiors'),
  createHomeInterior: (payload) =>
    request('/api/home-interiors', { method: 'POST', body: JSON.stringify(payload) }),
  updateHomeInterior: (id, payload) =>
    request(`/api/home-interiors/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  reorderHomeInteriors: (orderedIds) =>
    request('/api/home-interiors/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteHomeInterior: (id) =>
    request(`/api/home-interiors/${id}`, { method: 'DELETE' }),

  // Home Interior Categories CRUD
  getHomeInteriorCategories: () => request('/api/home-interior-categories'),
  createHomeInteriorCategory: (payload) =>
    request('/api/home-interior-categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateHomeInteriorCategory: (id, payload) =>
    request(`/api/home-interior-categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  reorderHomeInteriorCategories: (orderedIds) =>
    request('/api/home-interior-categories/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteHomeInteriorCategory: (id) =>
    request(`/api/home-interior-categories/${id}`, { method: 'DELETE' }),

  // Contact Settings
  getContact: () => request('/api/contact'),
  updateContact: (payload) =>
    request('/api/contact', { method: 'PUT', body: JSON.stringify(payload) }),

  // Hero Slides CRUD
  getHeroSlides: () => request('/api/hero-slides'),
  createHeroSlide: (payload) =>
    request('/api/hero-slides', { method: 'POST', body: JSON.stringify(payload) }),
  updateHeroSlide: (id, payload) =>
    request(`/api/hero-slides/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  reorderHeroSlides: (orderedIds) =>
    request('/api/hero-slides/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteHeroSlide: (id) =>
    request(`/api/hero-slides/${id}`, { method: 'DELETE' }),

  // Why Choose Us & Pillars CRUD
  getWhyChooseUs: () => request('/api/why-choose-us'),
  updateWhyChooseUs: (payload) =>
    request('/api/why-choose-us', { method: 'PUT', body: JSON.stringify(payload) }),
  createPillar: (payload) =>
    request('/api/pillars', { method: 'POST', body: JSON.stringify(payload) }),
  updatePillar: (id, payload) =>
    request(`/api/pillars/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  reorderPillars: (orderedIds) =>
    request('/api/pillars/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deletePillar: (id) =>
    request(`/api/pillars/${id}`, { method: 'DELETE' }),

  // Footer Settings
  getFooter: () => request('/api/footer'),
  updateFooter: (payload) =>
    request('/api/footer', { method: 'PUT', body: JSON.stringify(payload) }),

  // About Page Settings
  getAbout: () => request('/api/about'),
  updateAbout: (payload) =>
    request('/api/about', { method: 'PUT', body: JSON.stringify(payload) }),

  // Contact Enquiry Email
  submitEnquiry: (payload) =>
    request('/api/enquiries', { method: 'POST', body: JSON.stringify(payload) }),

  // Customer Feedbacks
  getFeedbacks: () => request('/api/feedback'),
  submitFeedback: (payload) =>
    request('/api/feedback', { method: 'POST', body: JSON.stringify(payload) }),
  reorderFeedbacks: (orderedIds) =>
    request('/api/feedback/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteFeedback: (id) =>
    request(`/api/feedback/${id}`, { method: 'DELETE' }),

  // Home Space Collections ("What We Make")
  getHomeCollections: () => request('/api/home-collections'),
  createHomeCollection: (payload) =>
    request('/api/home-collections', { method: 'POST', body: JSON.stringify(payload) }),
  updateHomeCollection: (id, payload) =>
    request(`/api/home-collections/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  reorderHomeCollections: (orderedIds) =>
    request('/api/home-collections/reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteHomeCollection: (id) =>
    request(`/api/home-collections/${id}`, { method: 'DELETE' }),

  // Upload
  uploadImage: async (file) => {
    const fd = new FormData();
    fd.append('image', file);
    return request('/api/upload', { method: 'POST', body: fd });
  },
};

export function resolveImageUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/uploads/')) return `${API_BASE_URL}${url}`;
  return url;
}
