/**
 * Server-side email templates for Contact and Application acknowledgements
 * No AI generation - deterministic templates only
 */

/**
 * HTML-escape string to prevent injection
 */
const escapeHtml = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

/**
 * Contact form acknowledgement template
 * @param {Object} params - Template parameters
 * @param {string} params.name - Contact name
 * @param {string} params.message - Contact message
 * @returns {Object} { subject, text, html }
 */
export const contactTemplate = ({ name, message }) => {
  const safeName = escapeHtml(name);
  const safeMessage = escapeHtml(message);
  
  // Truncate message in email if too long
  const messagePreview = message.length > 200 
    ? message.substring(0, 200) + '...' 
    : message;
  const safeMessagePreview = escapeHtml(messagePreview);

  const subject = 'Thanks for contacting Mastersolis Infotech — we received your message';

  const text = `Hi ${name},

Thank you for contacting Mastersolis Infotech. We have received your message:

"${messagePreview}"

Our team will review this and respond within 2 business days. Meanwhile, you can check our FAQ and services at: https://mastersolis.example.com

Best regards,
Mastersolis Infotech Support Team

---
This is an automated acknowledgement. Please do not reply to this email.`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 24px;">Mastersolis Infotech</h1>
    <p style="margin: 10px 0 0 0; opacity: 0.9;">Message Received</p>
  </div>
  
  <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
    <p style="font-size: 16px; margin-bottom: 20px;">Hi <strong>${safeName}</strong>,</p>
    
    <p>Thank you for contacting Mastersolis Infotech. We have received your message:</p>
    
    <div style="background: white; border-left: 4px solid #667eea; padding: 15px; margin: 20px 0; border-radius: 4px;">
      <em>"${safeMessagePreview}"</em>
    </div>
    
    <p>Our team will review this and respond within <strong>2 business days</strong>.</p>
    
    <p>Meanwhile, you can explore:</p>
    <ul style="margin: 15px 0;">
      <li>Our <a href="https://mastersolis.example.com/services" style="color: #667eea; text-decoration: none;">Services</a></li>
      <li>Latest <a href="https://mastersolis.example.com/blog" style="color: #667eea; text-decoration: none;">Blog Posts</a></li>
      <li><a href="https://mastersolis.example.com/faq" style="color: #667eea; text-decoration: none;">FAQ</a></li>
    </ul>
    
    <p style="margin-top: 30px;">Best regards,<br>
    <strong>Mastersolis Infotech Support Team</strong></p>
  </div>
  
  <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
    <p>This is an automated acknowledgement. Please do not reply to this email.</p>
    <p>&copy; ${new Date().getFullYear()} Mastersolis Infotech. All rights reserved.</p>
  </div>
</body>
</html>`;

  return { subject, text, html };
};

/**
 * Job application acknowledgement template
 * @param {Object} params - Template parameters
 * @param {string} params.name - Applicant name
 * @param {string} params.jobTitle - Job title applied for
 * @returns {Object} { subject, text, html }
 */
export const applicationTemplate = ({ name, jobTitle }) => {
  const safeName = escapeHtml(name);
  const safeJobTitle = escapeHtml(jobTitle);

  const subject = `Application received — ${jobTitle} at Mastersolis Infotech`;

  const text = `Hi ${name},

Thank you for applying for the position: ${jobTitle} at Mastersolis Infotech.

We have received your application and resume.

Our recruitment team will review all applications over the next 7 business days. If your profile matches the role requirements, we will contact you to schedule the next steps (phone screen/technical interview).

What happens next?
- Application screening: 3-5 business days
- If shortlisted: Phone screening within 7-10 days
- Technical interviews: Scheduled based on availability

For any queries regarding your application, please email: careers@mastersolis.example.com

Thank you for your interest in joining Mastersolis Infotech.

Best regards,
Recruitment Team
Mastersolis Infotech

---
This is an automated acknowledgement. Please do not reply to this email.`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 24px;">Mastersolis Infotech</h1>
    <p style="margin: 10px 0 0 0; opacity: 0.9;">Application Received</p>
  </div>
  
  <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
    <p style="font-size: 16px; margin-bottom: 20px;">Hi <strong>${safeName}</strong>,</p>
    
    <p>Thank you for applying for the position:</p>
    
    <div style="background: white; border-left: 4px solid #667eea; padding: 15px; margin: 20px 0; border-radius: 4px;">
      <strong style="font-size: 18px; color: #667eea;">${safeJobTitle}</strong><br>
      <span style="color: #666;">at Mastersolis Infotech</span>
    </div>
    
    <p>We have received your application and resume.</p>
    
    <div style="background: #e8f4fd; border-radius: 6px; padding: 20px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #667eea;">What happens next?</h3>
      <ul style="margin: 10px 0; padding-left: 20px;">
        <li><strong>Application screening:</strong> 3-5 business days</li>
        <li><strong>If shortlisted:</strong> Phone screening within 7-10 days</li>
        <li><strong>Technical interviews:</strong> Scheduled based on availability</li>
      </ul>
    </div>
    
    <p>Our recruitment team will review all applications carefully. If your profile matches the role requirements, we will contact you to schedule the next steps.</p>
    
    <p style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 12px; margin: 20px 0; border-radius: 4px;">
      <strong>💡 Tip:</strong> Keep an eye on your email (including spam folder) for updates from our team.
    </p>
    
    <p>For any queries regarding your application, please email:<br>
    <a href="mailto:careers@mastersolis.example.com" style="color: #667eea; text-decoration: none;">careers@mastersolis.example.com</a></p>
    
    <p style="margin-top: 30px;">Thank you for your interest in joining Mastersolis Infotech.</p>
    
    <p>Best regards,<br>
    <strong>Recruitment Team</strong><br>
    Mastersolis Infotech</p>
  </div>
  
  <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
    <p>This is an automated acknowledgement. Please do not reply to this email.</p>
    <p>&copy; ${new Date().getFullYear()} Mastersolis Infotech. All rights reserved.</p>
  </div>
</body>
</html>`;

  return { subject, text, html };
};
