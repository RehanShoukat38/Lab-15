const BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}/api${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });
  } catch (err) {
    if (err.name === 'AbortError') {
      throw err;
    }
    throw new Error('Unable to reach the BugTracker server. Please check your connection.');
  }

  if (res.status === 204) {
    return null;
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const error = new Error(data?.message || `Request failed with status ${res.status}`);
    error.status = res.status;
    error.errors = data?.errors || null;
    throw error;
  }

  return data;
}

export const bugApi = {
  list(params = {}, signal) {
    const search = new URLSearchParams();
    if (params.status) search.set('status', params.status);
    if (params.severity) search.set('severity', params.severity);
    if (params.q) search.set('q', params.q);
    if (params.page) search.set('page', String(params.page));
    if (params.limit) search.set('limit', String(params.limit));
    const qs = search.toString();
    return request(`/bugs${qs ? `?${qs}` : ''}`, { signal });
  },

  get(id, signal) {
    return request(`/bugs/${id}`, { signal });
  },

  create(payload) {
    return request('/bugs', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  update(id, payload) {
    return request(`/bugs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  patch(id, payload) {
    return request(`/bugs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });
  },

  remove(id) {
    return request(`/bugs/${id}`, {
      method: 'DELETE'
    });
  }
};
