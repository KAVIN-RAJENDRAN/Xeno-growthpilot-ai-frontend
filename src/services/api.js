// Centralized API handler. Falls back to localhost:5000, or uses the Vite environment variable if hosted.
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  
  // Set default headers if body is JSON
  if (options.body && !(options.body instanceof FormData)) {
    options.headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    if (typeof options.body === 'object') {
      options.body = JSON.stringify(options.body);
    }
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  // Dashboard
  getDashboard: () => request('/dashboard'),
  
  // Analytics
  getAnalytics: () => request('/analytics'),
  
  // Customers
  getCustomers: (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        searchParams.append(key, val);
      }
    });
    return request(`/customers?${searchParams.toString()}`);
  },
  
  uploadCustomers: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/customers/upload', {
      method: 'POST',
      body: formData,
      // Note: Fetch sets boundary automatically for FormData, do not set Content-Type header
    });
  },

  uploadOrders: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/orders/upload', {
      method: 'POST',
      body: formData,
    });
  },

  // Campaigns
  getCampaigns: () => request('/campaigns'),
  getCampaignDetail: (id, page = 1) => request(`/campaigns/${id}?page=${page}&per_page=30`),
  sendCampaign: (campaignId, customerIds, messageTemplate) => 
    request('/campaign/send', {
      method: 'POST',
      body: { campaign_id: campaignId, customer_ids: customerIds, message_template: messageTemplate }
    }),

  // AI Growth Agent
  generateSegment: (queryText) => 
    request('/segment/generate', {
      method: 'POST',
      body: { query: queryText }
    }),
    
  generateCampaign: (goal, channel, tone) => 
    request('/campaign/generate', {
      method: 'POST',
      body: { goal, channel, tone }
    }),
    
  getRecommendations: () => request('/dashboard/recommendations'),
  
  applyRecommendation: (recommendationId) => 
    request('/recommendation/apply', {
      method: 'POST',
      body: { recommendation_id: recommendationId }
    })
};
export default api;
