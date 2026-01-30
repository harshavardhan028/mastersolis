import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const auth = {
  login: (email, password) => api.post('/auth/login', { email, password }),
};

// Public APIs
export const publicApi = {
  // Services
  getServices: () => api.get('/services'),
  
  // Projects
  getProjects: (tag) => api.get('/projects', { params: { tag } }),
  getProject: (id) => api.get(`/projects/${id}`),
  
  // Posts
  getPosts: () => api.get('/posts'),
  getPost: (id) => api.get(`/posts/${id}`),
  summarizePost: (id) => api.get(`/posts/${id}/summarize`),
  
  // Jobs
  getJobs: () => api.get('/jobs'),
  getJob: (id) => api.get(`/jobs/${id}`),
  
  // Contact
  submitContact: (data) => api.post('/contact', data),
  
  // Applications
  submitApplication: (formData) => api.post('/applications', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  
  // Testimonials
  getTestimonials: () => api.get('/testimonials'),
  
  // Pages
  getPage: (slug) => api.get(`/pages/${slug}`),
  
  // AI Chatbot
  sendChatMessage: (messages) => api.post('/ai/chat', { messages }),
};

// Admin APIs
export const adminApi = {
  // AI
  generateText: (prompt) => api.post('/admin/generateText', { prompt }),
  
  // Pages
  getPages: () => api.get('/admin/pages'),
  getPage: (id) => api.get(`/admin/pages/${id}`),
  createPage: (data) => api.post('/admin/pages', data),
  updatePage: (id, data) => api.put(`/admin/pages/${id}`, data),
  deletePage: (id) => api.delete(`/admin/pages/${id}`),
  
  // Services
  getServices: () => api.get('/admin/services'),
  getService: (id) => api.get(`/admin/services/${id}`),
  createService: (data) => api.post('/admin/services', data),
  updateService: (id, data) => api.put(`/admin/services/${id}`, data),
  deleteService: (id) => api.delete(`/admin/services/${id}`),
  
  // Projects
  getProjects: () => api.get('/admin/projects'),
  getProject: (id) => api.get(`/admin/projects/${id}`),
  createProject: (data) => api.post('/admin/projects', data),
  updateProject: (id, data) => api.put(`/admin/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/admin/projects/${id}`),
  
  // Posts
  getPosts: () => api.get('/admin/posts'),
  getPost: (id) => api.get(`/admin/posts/${id}`),
  createPost: (data) => api.post('/admin/posts', data),
  updatePost: (id, data) => api.put(`/admin/posts/${id}`, data),
  deletePost: (id) => api.delete(`/admin/posts/${id}`),
  
  // Testimonials
  getTestimonials: () => api.get('/admin/testimonials'),
  getTestimonial: (id) => api.get(`/admin/testimonials/${id}`),
  createTestimonial: (data) => api.post('/admin/testimonials', data),
  updateTestimonial: (id, data) => api.put(`/admin/testimonials/${id}`, data),
  deleteTestimonial: (id) => api.delete(`/admin/testimonials/${id}`),
  
  // Case Studies
  getCaseStudies: () => api.get('/admin/caseStudies'),
  getCaseStudy: (id) => api.get(`/admin/caseStudies/${id}`),
  createCaseStudy: (data) => api.post('/admin/caseStudies', data),
  updateCaseStudy: (id, data) => api.put(`/admin/caseStudies/${id}`, data),
  deleteCaseStudy: (id) => api.delete(`/admin/caseStudies/${id}`),
  
  // Jobs
  getJobs: () => api.get('/admin/jobs'),
  getJob: (id) => api.get(`/admin/jobs/${id}`),
  createJob: (data) => api.post('/admin/jobs', data),
  updateJob: (id, data) => api.put(`/admin/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/admin/jobs/${id}`),
  
  // Applications
  getApplications: (params) => api.get('/admin/applications', { params }),
  getApplication: (id) => api.get(`/admin/applications/${id}`),
  updateApplicationStatus: (id, status) => api.patch(`/admin/applications/${id}`, { status }),
  deleteApplication: (id) => api.delete(`/admin/applications/${id}`),
  getApplicationResume: (id) => api.get(`/admin/applications/${id}/resume`),
  sendStatusEmail: (applicationId, status) => api.post('/admin/send-status-email', { applicationId, status }),
  
  // Contacts
  getContacts: () => api.get('/admin/contacts'),
  updateContactStatus: (id, status) => api.patch(`/admin/contacts/${id}`, { status }),
  deleteContact: (id) => api.delete(`/admin/contacts/${id}`),
  
  // Analytics
  getAnalyticsSummary: () => api.get('/admin/analytics/summary'),
};

// Analytics
export const analytics = {
  trackEvent: (type, path, payload) => 
    api.post('/analytics/event', { type, path, payload }),
};

export default api;
