import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  pageController,
  serviceController,
  projectController,
  postController,
  testimonialController,
  caseStudyController,
  jobController,
  generateAIText,
  getApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
  getApplicationResume,
  getContacts,
  updateContactStatus,
  deleteContact,
  getAnalyticsSummary,
  resendEmail,
  sendStatusEmail,
} from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Apply auth middleware to all admin routes
router.use(authMiddleware);

// Rate limiter for AI text generation (10 requests per minute)
const aiRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  message: { error: 'Too many AI requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// AI Text Generation with rate limiting
router.post('/generateText', aiRateLimiter, generateAIText);

// Pages
router.get('/pages', pageController.getAll);
router.get('/pages/:id', pageController.getById);
router.post('/pages', pageController.create);
router.put('/pages/:id', pageController.update);
router.delete('/pages/:id', pageController.delete);

// Services
router.get('/services', serviceController.getAll);
router.get('/services/:id', serviceController.getById);
router.post('/services', serviceController.create);
router.put('/services/:id', serviceController.update);
router.delete('/services/:id', serviceController.delete);

// Projects
router.get('/projects', projectController.getAll);
router.get('/projects/:id', projectController.getById);
router.post('/projects', projectController.create);
router.put('/projects/:id', projectController.update);
router.delete('/projects/:id', projectController.delete);

// Posts
router.get('/posts', postController.getAll);
router.get('/posts/:id', postController.getById);
router.post('/posts', postController.create);
router.put('/posts/:id', postController.update);
router.delete('/posts/:id', postController.delete);

// Testimonials
router.get('/testimonials', testimonialController.getAll);
router.get('/testimonials/:id', testimonialController.getById);
router.post('/testimonials', testimonialController.create);
router.put('/testimonials/:id', testimonialController.update);
router.delete('/testimonials/:id', testimonialController.delete);

// Case Studies
router.get('/caseStudies', caseStudyController.getAll);
router.get('/caseStudies/:id', caseStudyController.getById);
router.post('/caseStudies', caseStudyController.create);
router.put('/caseStudies/:id', caseStudyController.update);
router.delete('/caseStudies/:id', caseStudyController.delete);

// Jobs
router.get('/jobs', jobController.getAll);
router.get('/jobs/:id', jobController.getById);
router.post('/jobs', jobController.create);
router.put('/jobs/:id', jobController.update);
router.delete('/jobs/:id', jobController.delete);

// Applications
router.get('/applications', getApplications);
router.get('/applications/:id', getApplicationById);
router.patch('/applications/:id', updateApplicationStatus);
router.delete('/applications/:id', deleteApplication);
router.get('/applications/:id/resume', getApplicationResume);

// Contacts
router.get('/contacts', getContacts);
router.patch('/contacts/:id', updateContactStatus);
router.delete('/contacts/:id', deleteContact);

// Analytics
router.get('/analytics/summary', getAnalyticsSummary);

// Email resend (admin only)
router.post('/resend-email', resendEmail);

// Send status-based email (rejection/hired)
router.post('/send-status-email', sendStatusEmail);

export default router;
