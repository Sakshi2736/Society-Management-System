const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  // Authentication endpoints
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials)
    });
    return response;
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    return response;
  },

  // Admin endpoints
  adminLogin: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials)
    });
    return response;
  },

  getAdminComplaints: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/admin/complaints`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response;
  },

  // Complaint endpoints
  submitComplaint: async (complaintData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/complaint`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(complaintData)
    });
    return response;
  },

  getUserComplaints: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/complaint/my`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response;
  },

  updateComplaint: async (id, complaintData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/complaint/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(complaintData)
    });
    return response;
  },

  deleteComplaint: async (id) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/complaint/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response;
  },

  // Utility function for authenticated requests
  authenticatedRequest: async (endpoint, options = {}) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers,
      },
    });
    return response;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token;
  },

  // Get current user
  getCurrentUser: () => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  },

  // User endpoints
  getUsers: async () => {
    const response = await fetch(`${API_BASE_URL}/user`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  },

  // Maintenance payment endpoints
  createMaintenancePayment: async (data) => {
    const response = await fetch(`${API_BASE_URL}/maintenancepayment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create maintenance payment');
    return response.json();
  },

  getMaintenancePayments: async () => {
    const response = await fetch(`${API_BASE_URL}/maintenancepayment`);
    if (!response.ok) throw new Error('Failed to fetch payments');
    return response.json();
  }
};

// Notices API
export const getNotices = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}/Notice`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    },
  });
  if (!response.ok) throw new Error('Failed to fetch notices');
  return response.json();
};

export const createNotice = async (data) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}/Notice`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create notice');
  return response.json();
}; 