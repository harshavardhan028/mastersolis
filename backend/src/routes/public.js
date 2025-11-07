import express from 'express';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import {
  getServices,
  getProjects,
  getProjectById,
  getPosts,
  getPostById,
  summarizePost,
  getJobs,
  getJobById,
  createContact,
  createApplication,
  getTestimonials,
  getPageBySlug,
  handleChatbot,
} from '../controllers/publicController.js';

const router = express.Router();

// Rate limiter for chatbot (5 requests per minute)
const chatbotRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  message: { error: 'Too many chat requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  },
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, DOC, DOCX, and TXT files are allowed.'));
    }
  },
});

// Services
router.get('/services', getServices);

// Projects
router.get('/projects', getProjects);
router.get('/projects/:id', getProjectById);

// Posts
router.get('/posts', getPosts);
router.get('/posts/:id', getPostById);
router.get('/posts/:id/summarize', summarizePost);

// Jobs
router.get('/jobs', getJobs);
router.get('/jobs/:id', getJobById);

// Contact
router.post('/contact', createContact);

// Applications
router.post('/applications', upload.single('resume'), createApplication);

// Testimonials
router.get('/testimonials', getTestimonials);

// Pages
router.get('/pages/:slug', getPageBySlug);

// AI Chatbot
router.post('/ai/chat', chatbotRateLimiter, handleChatbot);

export default router;
