import { getAccessToken, getRefreshToken, setTokens, clearTokens } from './auth';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const buildHeaders = (customHeaders = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...customHeaders,
  };

  const token = getAccessToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const apiRequest = async (path, options = {}) => {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: buildHeaders(options.headers || {}),
  });

  // Try to refresh token for 401s
  if (res.status === 401) {
    const refreshed = await attemptRefresh();
    if (refreshed) {
      return apiRequest(path, options);
    }
  }

  const payload = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message = payload?.message || 'Something went wrong';
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }

  return payload;
};

export const login = async (email, password) => {
  const res = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  setTokens(res.tokens);
  return res;
};

export const register = async (name, email, password) => {
  const res = await apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });

  // Require explicit login after registration in the UI
  return res;
};

export const logout = async () => {
  const token = getRefreshToken();
  clearTokens();

  if (token) {
    try {
      await apiRequest('/api/auth/logout', {
        method: 'POST',
        body: JSON.stringify({ token }),
      });
    } catch {
      // ignore
    }
  }
};

export const deleteAccount = async () => {
  return apiRequest('/api/auth/delete', { method: 'DELETE' });
};

export const getProfile = async () => {
  return apiRequest('/api/auth/me');
};

export const updateProfile = async (data) => {
  return apiRequest('/api/auth/me', {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
};

const attemptRefresh = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  try {
    const res = await fetch(`${API_BASE}/api/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token: refreshToken }),
    });

    if (!res.ok) return false;

    const data = await res.json();
    setTokens({ accessToken: data.accessToken, refreshToken });
    return true;
  } catch {
    clearTokens();
    return false;
  }
};
