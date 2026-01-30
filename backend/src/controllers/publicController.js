import { Service } from '../models/Service.js';
import { Project } from '../models/Project.js';
import { Post } from '../models/Post.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { Contact } from '../models/Contact.js';
import { Testimonial } from '../models/Testimonial.js';
import { Page } from '../models/Page.js';
import { AnalyticsEvent } from '../models/AnalyticsEvent.js';
import { generateText } from '../utils/aiText.js';
import { generateChatbotResponse } from '../utils/wikipediaFallback.js';
import { sendEmail } from '../utils/email.js';
import { parseResume, calculateScore } from '../utils/parseResume.js';
import fs from 'fs/promises';

// Services
export const getServices = async (req, res, next) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (error) {
    next(error);
  }
};

// Projects
export const getProjects = async (req, res, next) => {
  try {
    const { tag } = req.query;
    const query = tag ? { tags: tag } : {};
    const projects = await Project.find(query).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    next(error);
  }
};

// Posts
export const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().sort({ publishedAt: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    next(error);
  }
};

export const summarizePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const prompt = `Summarize this blog post in 2-3 sentences (TL;DR): ${post.content.substring(0, 500)}...`;
    const summary = await generateText(prompt);

    res.json({ summary });
  } catch (error) {
    next(error);
  }
};

// Jobs
export const getJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ status: 'active' }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    next(error);
  }
};

// Contact
export const createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Name, email, and message are required' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ ok: false, error: 'Invalid email format' });
    }

    // PERSIST-FIRST: Save contact immediately
    const contact = new Contact({
      name,
      email,
      message,
      status: 'new',
      emailSent: false,
    });

    await contact.save();
    console.log('✅ Contact persisted to DB:', contact._id);

    // Track analytics event
    try {
      const analyticsEvent = new AnalyticsEvent({
        type: 'contact',
        path: '/contact',
        payload: { contactId: contact._id },
      });
      await analyticsEvent.save();
      console.log('✅ Analytics event tracked: contact');
    } catch (analyticsError) {
      console.error('❌ Analytics tracking failed:', analyticsError.message);
    }

    // Send auto-reply email using deterministic template (NO AI)
    let emailSent = false;
    let emailPreviewUrl = null;
    let emailError = null;
    
    try {
      // Build email from server-side template
      const { contactTemplate } = await import('../utils/emailTemplates.js');
      const emailContent = contactTemplate({ name, message });
      
      const emailResult = await sendEmail({
        to: email,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      });
      
      if (emailResult.success) {
        emailSent = true;
        emailPreviewUrl = emailResult.previewUrl || null;
        contact.emailSent = true;
        contact.emailTemplateUsed = 'contactTemplate';
        contact.emailPreviewUrl = emailPreviewUrl;
        console.log(`EMAIL: contact id=${contact._id} to=${email} sent=true preview=${emailPreviewUrl || 'N/A'}`);
      } else {
        emailSent = false;
        emailError = emailResult.error;
        contact.emailSent = false;
        contact.emailError = emailError;
        console.error(`EMAIL_ERROR: contact id=${contact._id} to=${email} err=${emailError}`);
      }
    } catch (sendError) {
      emailSent = false;
      emailError = sendError.message;
      contact.emailSent = false;
      contact.emailError = emailError;
      console.error(`EMAIL_ERROR: contact id=${contact._id} to=${email} err=${emailError}`);
    }

    // Update contact with email status
    await contact.save();

    res.status(201).json({ 
      ok: true,
      message: 'Contact received',
      id: contact._id,
      emailSent,
      emailPreviewUrl: emailPreviewUrl || undefined,
      emailError: emailError || undefined,
    });
  } catch (error) {
    console.error('❌ Contact submission error:', error);
    next(error);
  }
};

// Applications
export const createApplication = async (req, res, next) => {
  try {
    const { jobId, name, email } = req.body;

    // Validate required fields
    const errors = [];
    if (!jobId) errors.push('jobId is required');
    if (!name) errors.push('name is required');
    if (!email) errors.push('email is required');

    if (errors.length > 0) {
      return res.status(400).json({ ok: false, errors });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ ok: false, errors: ['Invalid email format'] });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ ok: false, error: 'Job not found' });
    }

    console.log(`[Application] Processing for job: ${job.title}, applicant: ${name}`);

    // PERSIST-FIRST: Create application immediately with minimal data
    const application = new Application({
      jobId,
      name,
      email,
      resumePath: req.file ? req.file.path : '',
      status: 'new', // Use valid enum value
      extracted: { skills: [], edu: 'Not specified', expYears: 0, email, name },
      score: 0,
    });

    await application.save();
    console.log('✅ Application persisted to DB:', application._id);

    // Emit Socket.IO event for real-time admin update
    try {
      const io = req.app.get('io');
      if (io) {
        io.emit('application_submitted', {
          id: application._id,
          name,
          email,
          jobId,
          jobTitle: job.title,
          createdAt: application.createdAt,
        });
        console.log('📡 Socket.IO event emitted: application_submitted');
      }
    } catch (ioError) {
      console.error('⚠️  Socket.IO emit failed:', ioError.message);
    }

    // Now process heavy operations (parsing, scoring) and update
    let extracted = { skills: [], edu: 'Not specified', expYears: 0, email, name };
    let aiError = null;

    // Process resume file if uploaded
    if (req.file) {
      console.log('📄 Processing resume file:', req.file.originalname);
      
      try {
        const resumeBuffer = await fs.readFile(req.file.path);
        const resumeText = resumeBuffer.toString('utf-8');
        
        extracted = parseResume(resumeText);
        
        if (extracted.parseError) {
          console.warn('[Application] Resume parsing had errors, using defaults');
        } else {
          console.log(`[Application] Parsed resume: ${extracted.skills.length} skills, ${extracted.expYears} years exp`);
        }
        
        // Override with form data if not found in resume
        if (!extracted.email) extracted.email = email;
        if (!extracted.name || extracted.name === 'Unknown') extracted.name = name;
      } catch (error) {
        console.error('❌ Resume processing error:', error.message);
        extracted.parseError = true;
        aiError = `Resume processing failed: ${error.message}`;
      }
    }

    // Update application with extracted data and score
    application.extracted = extracted;
    application.score = calculateScore(extracted, job);
    if (aiError) {
      application.aiError = aiError;
    }
    await application.save();
    console.log('✅ Application updated with score:', application.score);

    // Track analytics event immediately after save
    try {
      const analyticsEvent = new AnalyticsEvent({
        type: 'apply',
        path: '/applications',
        payload: { applicationId: application._id, jobId },
      });
      await analyticsEvent.save();
      console.log('✅ Analytics event tracked: apply');
    } catch (analyticsError) {
      console.error('❌ Analytics tracking failed:', analyticsError.message);
    }

    // Send acknowledgment email using deterministic template (NO AI)
    let emailSent = false;
    let emailPreviewUrl = null;
    let emailError = null;
    
    try {
      // Build email from server-side template
      const { applicationTemplate } = await import('../utils/emailTemplates.js');
      const emailContent = applicationTemplate({ name, jobTitle: job.title });
      
      const emailResult = await sendEmail({
        to: email,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      });
      
      if (emailResult.success) {
        emailSent = true;
        emailPreviewUrl = emailResult.previewUrl || null;
        application.emailSent = true;
        application.emailTemplateUsed = 'applicationTemplate';
        application.emailPreviewUrl = emailPreviewUrl;
        await application.save();
        console.log(`EMAIL: application id=${application._id} to=${email} sent=true preview=${emailPreviewUrl || 'N/A'}`);
      } else {
        emailSent = false;
        emailError = emailResult.error;
        application.emailSent = false;
        application.emailError = emailError;
        await application.save();
        console.error(`EMAIL_ERROR: application id=${application._id} to=${email} err=${emailError}`);
      }
    } catch (sendError) {
      emailSent = false;
      emailError = sendError.message;
      application.emailSent = false;
      application.emailError = emailError;
      await application.save();
      console.error(`EMAIL_ERROR: application id=${application._id} to=${email} err=${emailError}`);
    }

    res.status(200).json({
      ok: true,
      message: 'Application submitted successfully',
      id: application._id,
      score: application.score,
      emailSent,
      emailPreviewUrl: emailPreviewUrl || undefined,
      emailError: emailError || undefined,
      aiError: aiError || undefined, // Include if there were resume parsing errors
    });
  } catch (error) {
    console.error('❌ Application submission error:', error);
    next(error);
  }
};

// Testimonials
export const getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    next(error);
  }
};

// Pages
export const getPageBySlug = async (req, res, next) => {
  try {
    const page = await Page.findOne({ slug: req.params.slug });
    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }
    res.json(page);
  } catch (error) {
    next(error);
  }
};

// AI Chatbot
export const handleChatbot = async (req, res, next) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ ok: false, error: 'Messages array is required' });
    }

    // Limit message length to prevent abuse
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || !lastMessage.content) {
      return res.status(400).json({ ok: false, error: 'Invalid message format' });
    }
    
    if (lastMessage.content.length > 500) {
      return res.status(400).json({ ok: false, error: 'Message too long (max 500 characters)' });
    }

    console.log('[Chatbot] Processing message:', lastMessage.content.substring(0, 50) + '...');

    const userMessage = lastMessage.content;

    // PRIORITY 1: Use Knowledge Base First (90%+ accuracy, instant response)
    let reply = await generateChatbotResponse(userMessage);
    
    // If knowledge base didn't provide a good answer, try AI enhancement
    if (!reply || reply.includes('Thank you for reaching out')) {
      console.log('[Chatbot] Knowledge base returned generic response, trying AI enhancement...');
      
      // Load site context (services titles and top posts)
      const [services, posts] = await Promise.all([
        Service.find().select('name').limit(5),
        Post.find().select('title').sort({ publishedAt: -1 }).limit(5),
      ]);

      // Build compact context for AI
      const servicesContext = services.map(s => s.name).join(', ');
      const postsContext = posts.map(p => p.title).join(', ');

      const systemContext = `You are a helpful assistant for Mastersolis Infotech, an IT services company. Services: ${servicesContext}. Recent posts: ${postsContext}. Answer briefly in 2-3 sentences.`;

      // Build prompt with latest user message (avoid "User asks:" pattern)
      const prompt = `${systemContext}\n\nQuestion: ${userMessage}\n\nAnswer:`;

      try {
        // Try generateText (will use Cohere or Wikipedia fallback automatically)
        const aiReply = await generateText(prompt, { max_new_tokens: 150, temperature: 0.8 });
        if (aiReply && aiReply.trim().length > 20) {
          reply = aiReply;
        }
      } catch (error) {
        console.log('[Chatbot] AI enhancement failed, using knowledge base response');
        // Keep the knowledge base response
      }
    }

    console.log('[Chatbot] ✅ Reply generated successfully');

    res.json({
      ok: true,
      reply,
    });
  } catch (error) {
    console.error('❌ Chatbot error:', error.code || error.message);
    
    // Fallback to generic helpful response
    const fallbackReply = 'Thank you for your message. For immediate assistance, please contact us at info@mastersolis.com or call during business hours. Our team is ready to help!';
    
    res.json({
      ok: true,
      reply: fallbackReply,
    });
  }
};
