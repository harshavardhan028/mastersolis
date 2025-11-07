import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

// Enforce SMTP configuration on module load
if (!config.smtp.host || !config.smtp.port || !config.smtp.user || !config.smtp.pass) {
  throw new Error(
    'SMTP configuration required (SMTP_HOST/PORT/USER/PASS).\n' +
    'Set all SMTP environment variables in your .env file.\n' +
    'For testing, create a free account at https://ethereal.email/'
  );
}

let transporter = null;

/**
 * Initialize email transporter
 * @returns {nodemailer.Transporter} Configured email transporter
 */
export const getTransporter = () => {
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: false,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
  });

  return transporter;
};

/**
 * Send email via SMTP with retry on transient failures
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.text - Plain text content
 * @param {string} options.html - HTML content (optional, defaults to text)
 * @param {number} options.retries - Number of retries (default: 1)
 * @returns {Promise<Object>} { success: true, messageId, previewUrl? } or { success: false, error }
 */
export const sendEmail = async ({ to, subject, text, html, retries = 1 }) => {
  const transport = getTransporter();

  const mailOptions = {
    from: `"Mastersolis Infotech" <${config.smtp.user}>`,
    to,
    subject,
    text,
    html: html || text,
  };

  let lastError;
  const maxAttempts = retries + 1;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const info = await transport.sendMail(mailOptions);
      
      // Get Ethereal preview URL if using ethereal.email
      let previewUrl = null;
      if (config.smtp.host.includes('ethereal.email')) {
        previewUrl = nodemailer.getTestMessageUrl(info);
        if (previewUrl) {
          console.log('📧 Ethereal preview URL:', previewUrl);
        }
      }
      
      console.log('✅ Email sent:', info.messageId, 'to', to);
      return { success: true, messageId: info.messageId, previewUrl };
    } catch (error) {
      lastError = error;
      
      // Check if error is retryable (5xx server errors or rate limiting)
      const isRetryable = 
        error.responseCode >= 500 || 
        error.responseCode === 429 ||
        error.code === 'ETIMEDOUT' ||
        error.code === 'ECONNRESET';
      
      if (isRetryable && attempt < maxAttempts) {
        console.warn(`⚠️  Email send failed (attempt ${attempt}/${maxAttempts}), retrying...`);
        await new Promise(resolve => setTimeout(resolve, 500)); // 500ms backoff
        continue;
      }
      
      // Non-retryable or final attempt
      console.error('❌ Email send error:', error.message);
      return { 
        success: false, 
        error: `Email delivery failed: ${error.message}` 
      };
    }
  }

  // Should not reach here, but just in case
  return { 
    success: false, 
    error: `Email delivery failed after ${maxAttempts} attempts: ${lastError?.message}` 
  };
};

/**
 * Send contact auto-reply
 */
export const sendContactReply = async (contact, aiMessage) => {
  const subject = 'Thank you for contacting Mastersolis Infotech';
  const text = aiMessage || 'Thank you for reaching out. We will get back to you soon.';
  
  return sendEmail({
    to: contact.email,
    subject,
    text,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Thank You for Contacting Us</h2>
        <p>Dear ${contact.name},</p>
        <p>${aiMessage}</p>
        <p>Best regards,<br><strong>Mastersolis Infotech Team</strong></p>
      </div>
    `,
  });
};

/**
 * Send application acknowledgment
 */
export const sendApplicationAcknowledgment = async (application, job, aiMessage) => {
  const subject = `Application Received - ${job.title}`;
  const text = aiMessage || 'Thank you for your application. We will review it and get back to you.';
  
  return sendEmail({
    to: application.email,
    subject,
    text,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Application Received</h2>
        <p>Dear ${application.name},</p>
        <p>${aiMessage}</p>
        <p><strong>Position:</strong> ${job.title}</p>
        <p><strong>Department:</strong> ${job.dept}</p>
        <p>Best regards,<br><strong>Mastersolis Infotech Recruitment Team</strong></p>
      </div>
    `,
  });
};
