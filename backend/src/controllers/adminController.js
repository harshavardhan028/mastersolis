import { Page } from '../models/Page.js';
import { Service } from '../models/Service.js';
import { Project } from '../models/Project.js';
import { Post } from '../models/Post.js';
import { Testimonial } from '../models/Testimonial.js';
import { CaseStudy } from '../models/CaseStudy.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { Contact } from '../models/Contact.js';
import { AnalyticsEvent } from '../models/AnalyticsEvent.js';
import { generateText } from '../utils/aiText.js';
import { generateATSResume, getSkillsAnalysis } from '../utils/parseResume.js';

// Generic CRUD helper
const createCRUD = (Model) => ({
  getAll: async (req, res, next) => {
    try {
      const items = await Model.find().sort({ createdAt: -1 });
      res.json(items);
    } catch (error) {
      next(error);
    }
  },
  
  getById: async (req, res, next) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ error: 'Not found' });
      }
      res.json(item);
    } catch (error) {
      next(error);
    }
  },
  
  create: async (req, res, next) => {
    try {
      const item = new Model(req.body);
      await item.save();
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  },
  
  update: async (req, res, next) => {
    try {
      const item = await Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!item) {
        return res.status(404).json({ error: 'Not found' });
      }
      res.json(item);
    } catch (error) {
      next(error);
    }
  },
  
  delete: async (req, res, next) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) {
        return res.status(404).json({ error: 'Not found' });
      }
      res.json({ message: 'Deleted successfully' });
    } catch (error) {
      next(error);
    }
  },
});

// Export CRUD controllers
export const pageController = createCRUD(Page);
export const serviceController = createCRUD(Service);
export const projectController = createCRUD(Project);
export const postController = createCRUD(Post);
export const testimonialController = createCRUD(Testimonial);
export const caseStudyController = createCRUD(CaseStudy);
export const jobController = createCRUD(Job);

// AI Text Generation
export const generateAIText = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ ok: false, error: 'Prompt is required' });
    }
    
    if (prompt.length > 2000) {
      return res.status(400).json({ ok: false, error: 'Prompt too long (max 2000 characters)' });
    }

    console.log('[Admin AI] Generating text for prompt:', prompt.substring(0, 100) + '...');
    const text = await generateText(prompt);
    console.log(`[Admin AI] Generated ${text.length} characters successfully`);
    
    res.json({ ok: true, text });
  } catch (error) {
    console.error('[Admin AI] Generation failed:', error.message);
    res.status(500).json({ 
      ok: false, 
      error: error.message || 'AI text generation failed',
      code: error.code || 'AI_ERROR',
      hint: error.hint || 'Check AI service configuration'
    });
  }
};

// Applications with special handling
export const getApplications = async (req, res, next) => {
  try {
    const { jobId, sortBy = 'createdAt', order = 'desc' } = req.query;
    
    const query = jobId ? { jobId } : {};
    const sortOptions = { [sortBy]: order === 'asc' ? 1 : -1 };
    
    const applications = await Application.find(query)
      .populate('jobId', 'title dept location')
      .sort(sortOptions);
    
    res.json(applications);
  } catch (error) {
    next(error);
  }
};

export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('jobId');
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    // Add skills analysis
    let analysis = null;
    if (application.jobId && application.extracted.skills) {
      analysis = getSkillsAnalysis(
        application.extracted.skills,
        application.jobId.skills
      );
    }
    
    res.json({
      ...application.toObject(),
      skillsAnalysis: analysis,
    });
  } catch (error) {
    next(error);
  }
};

export const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }
    
    // Validate status value
    const validStatuses = ['pending', 'reviewed', 'shortlisted', 'rejected', 'hired'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: 'Invalid status',
        validStatuses 
      });
    }
    
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    res.json(application);
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    // Delete associated resume file if it exists
    if (application.resumePath) {
      try {
        const fs = await import('fs/promises');
        await fs.unlink(application.resumePath);
      } catch (fileError) {
        console.warn('Could not delete resume file:', fileError.message);
      }
    }
    
    res.json({ 
      message: 'Application deleted successfully',
      id: application._id 
    });
  } catch (error) {
    next(error);
  }
};

export const getApplicationResume = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    const html = generateATSResume(application, application.extracted);
    
    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  } catch (error) {
    next(error);
  }
};

// Contacts
export const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

export const updateContactStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    res.json(contact);
  } catch (error) {
    next(error);
  }
};

export const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    console.log(`[Admin] Contact ${req.params.id} deleted by admin`);
    
    res.json({ 
      ok: true, 
      message: 'Contact deleted successfully',
      id: contact._id 
    });
  } catch (error) {
    console.error('[Admin] Delete contact error:', error);
    next(error);
  }
};

// Analytics
export const getAnalyticsSummary = async (req, res, next) => {
  try {
    const [
      totalViews,
      totalApplications,
      totalContacts,
      recentApplications,
      recentContacts,
    ] = await Promise.all([
      AnalyticsEvent.countDocuments({ type: 'page_view' }),
      AnalyticsEvent.countDocuments({ type: 'apply' }),
      AnalyticsEvent.countDocuments({ type: 'contact' }),
      Application.countDocuments(),
      Contact.countDocuments(),
    ]);

    // Generate AI summary (with fallback)
    let aiNarrative = '';
    try {
      const prompt = `Generate a one-paragraph analytics summary for a company website with ${totalViews} page views, ${totalApplications} job applications, and ${totalContacts} contact submissions.`;
      aiNarrative = await generateText(prompt);
    } catch (aiError) {
      console.error('[Analytics] AI narrative generation failed:', aiError.message);
      aiNarrative = `Analytics Summary: Your website has recorded ${totalViews} page views, ${recentApplications} job applications, and ${recentContacts} contact submissions.`;
    }

    res.json({
      counts: {
        pageViews: totalViews,
        applications: recentApplications,
        contacts: recentContacts,
        applicationEvents: totalApplications,
        contactEvents: totalContacts,
      },
      narrative: aiNarrative,
    });
  } catch (error) {
    next(error);
  }
};

// Resend email for Contact or Application
export const resendEmail = async (req, res, next) => {
  try {
    const { type, id, force } = req.body;

    if (!type || !id) {
      return res.status(400).json({ ok: false, error: 'type and id are required' });
    }

    if (type !== 'contact' && type !== 'application') {
      return res.status(400).json({ ok: false, error: 'type must be "contact" or "application"' });
    }

    let record;
    let emailContent;

    // Load record based on type
    if (type === 'contact') {
      record = await Contact.findById(id);
      if (!record) {
        return res.status(404).json({ ok: false, error: 'Contact not found' });
      }

      // Check if already sent
      if (record.emailSent && !force) {
        return res.status(400).json({ 
          ok: false, 
          message: 'Email already sent. Use force:true to resend.' 
        });
      }

      // Build email from template
      const { contactTemplate } = await import('../utils/emailTemplates.js');
      emailContent = contactTemplate({ 
        name: record.name, 
        message: record.message 
      });

    } else if (type === 'application') {
      record = await Application.findById(id).populate('jobId');
      if (!record) {
        return res.status(404).json({ ok: false, error: 'Application not found' });
      }

      if (!record.jobId) {
        return res.status(400).json({ ok: false, error: 'Associated job not found' });
      }

      // Check if already sent
      if (record.emailSent && !force) {
        return res.status(400).json({ 
          ok: false, 
          message: 'Email already sent. Use force:true to resend.' 
        });
      }

      // Build email from template
      const { applicationTemplate } = await import('../utils/emailTemplates.js');
      emailContent = applicationTemplate({ 
        name: record.name, 
        jobTitle: record.jobId.title 
      });
    }

    // Import sendEmail
    const { sendEmail } = await import('../utils/email.js');

    // Send email
    const emailResult = await sendEmail({
      to: record.email,
      subject: emailContent.subject,
      text: emailContent.text,
      html: emailContent.html,
    });

    // Update record
    if (emailResult.success) {
      record.emailSent = true;
      record.emailTemplateUsed = type === 'contact' ? 'contactTemplate' : 'applicationTemplate';
      record.emailPreviewUrl = emailResult.previewUrl || null;
      record.emailError = null;
      await record.save();

      console.log(`EMAIL_RESEND: ${type} id=${id} to=${record.email} sent=true`);

      res.json({ 
        ok: true, 
        message: 'Email sent successfully',
        emailPreviewUrl: emailResult.previewUrl || undefined
      });
    } else {
      record.emailSent = false;
      record.emailError = emailResult.error;
      await record.save();

      console.error(`EMAIL_RESEND_ERROR: ${type} id=${id} to=${record.email} err=${emailResult.error}`);

      res.status(500).json({ 
        ok: false, 
        error: emailResult.error 
      });
    }

  } catch (error) {
    console.error('[Admin] Resend email error:', error);
    next(error);
  }
};
