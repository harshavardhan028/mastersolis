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

  const subject = 'We have received your message — Mastersolis Infotech';

  const text = `Hi ${name},

Thank you for contacting Mastersolis Infotech!

✅ We have successfully received your message:

"${messagePreview}"

What happens next?
- Our team will review your message
- You'll receive a response within 2 business days
- Check your email (including spam folder) for our reply

Meanwhile, you can explore our services at: https://mastersolis.example.com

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
    <p style="margin: 10px 0 0 0; opacity: 0.9;">✅ Message Received Successfully</p>
  </div>
  
  <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
    <p style="font-size: 16px; margin-bottom: 20px;">Hi <strong>${safeName}</strong>,</p>
    
    <p>Thank you for contacting Mastersolis Infotech!</p>
    
    <div style="background: #d4edda; border-left: 4px solid #28a745; padding: 15px; margin: 20px 0; border-radius: 4px;">
      <strong style="color: #155724;">✅ We have successfully received your message</strong>
    </div>
    
    <div style="background: white; border-left: 4px solid #667eea; padding: 15px; margin: 20px 0; border-radius: 4px;">
      <em>"${safeMessagePreview}"</em>
    </div>
    
    <div style="background: #e8f4fd; border-radius: 6px; padding: 20px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #667eea;">What happens next?</h3>
      <ul style="margin: 10px 0; padding-left: 20px;">
        <li>Our team will review your message</li>
        <li>You'll receive a response within <strong>2 business days</strong></li>
        <li>Check your email (including spam folder) for our reply</li>
      </ul>
    </div>
    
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

  const subject = `We have received your application — ${jobTitle}`;

  const text = `Hi ${name},

Thank you for applying to Mastersolis Infotech!

✅ We have successfully received your application for the position: ${jobTitle}

Your resume has been received and will be reviewed by our recruitment team.

What happens next?
- Application screening: 3-5 business days
- If shortlisted: Phone screening within 7-10 days
- Technical interviews: Scheduled based on availability
- Final decision: Communicated within 2-3 weeks

Our recruitment team will carefully review all applications. If your profile matches the role requirements, we will contact you via email to schedule the next steps.

💡 Important: Please check your email regularly (including spam folder) for updates from our recruitment team.

For any queries regarding your application, please email: careers@mastersolis.example.com

Thank you for your interest in joining Mastersolis Infotech!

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
    <p style="margin: 10px 0 0 0; opacity: 0.9;">✅ Application Received Successfully</p>
  </div>
  
  <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
    <p style="font-size: 16px; margin-bottom: 20px;">Hi <strong>${safeName}</strong>,</p>
    
    <p>Thank you for applying to Mastersolis Infotech!</p>
    
    <div style="background: #d4edda; border-left: 4px solid #28a745; padding: 15px; margin: 20px 0; border-radius: 4px;">
      <strong style="color: #155724;">✅ We have successfully received your application</strong>
    </div>
    
    <div style="background: white; border-left: 4px solid #667eea; padding: 15px; margin: 20px 0; border-radius: 4px;">
      <strong style="font-size: 18px; color: #667eea;">Position: ${safeJobTitle}</strong><br>
      <span style="color: #666;">at Mastersolis Infotech</span>
    </div>
    
    <p><strong>Your resume has been received</strong> and will be reviewed by our recruitment team.</p>
    
    <div style="background: #e8f4fd; border-radius: 6px; padding: 20px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #667eea;">What happens next?</h3>
      <ul style="margin: 10px 0; padding-left: 20px;">
        <li><strong>Application screening:</strong> 3-5 business days</li>
        <li><strong>If shortlisted:</strong> Phone screening within 7-10 days</li>
        <li><strong>Technical interviews:</strong> Scheduled based on availability</li>
        <li><strong>Final decision:</strong> Communicated within 2-3 weeks</li>
      </ul>
    </div>
    
    <p>Our recruitment team will carefully review all applications. If your profile matches the role requirements, we will contact you via email to schedule the next steps.</p>
    
    <p style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 12px; margin: 20px 0; border-radius: 4px;">
      <strong>💡 Important:</strong> Please check your email regularly (including spam folder) for updates from our recruitment team.
    </p>
    
    <p>For any queries regarding your application, please email:<br>
    <a href="mailto:careers@mastersolis.example.com" style="color: #667eea; text-decoration: none;">careers@mastersolis.example.com</a></p>
    
    <p style="margin-top: 30px;">Thank you for your interest in joining Mastersolis Infotech!</p>
    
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

/**
 * Application rejection email template
 * @param {Object} params - Template parameters
 * @param {string} params.name - Applicant name
 * @param {string} params.jobTitle - Job title applied for
 * @returns {Object} { subject, text, html }
 */
export const rejectionTemplate = ({ name, jobTitle }) => {
  const safeName = escapeHtml(name);
  const safeJobTitle = escapeHtml(jobTitle);

  const subject = `Update on your application — ${jobTitle}`;

  const text = `Hi ${name},

Thank you for your interest in the ${jobTitle} position at Mastersolis Infotech and for taking the time to apply.

After careful consideration of your application and qualifications, we have decided to move forward with other candidates whose experience more closely aligns with our current requirements.

We genuinely appreciate the time and effort you invested in the application process. Your skills and background are impressive, and we encourage you to apply for future opportunities that match your qualifications.

We wish you all the best in your job search and future career endeavors.

Best regards,
Recruitment Team
Mastersolis Infotech`;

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
    <p style="margin: 10px 0 0 0; opacity: 0.9;">Application Update</p>
  </div>
  
  <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
    <p style="font-size: 16px; margin-bottom: 20px;">Hi <strong>${safeName}</strong>,</p>
    
    <p>Thank you for your interest in the <strong>${safeJobTitle}</strong> position at Mastersolis Infotech and for taking the time to apply.</p>
    
    <p>After careful consideration of your application and qualifications, we have decided to move forward with other candidates whose experience more closely aligns with our current requirements.</p>
    
    <p>We genuinely appreciate the time and effort you invested in the application process. Your skills and background are impressive, and we encourage you to apply for future opportunities that match your qualifications.</p>
    
    <div style="background: #e8f4fd; border-radius: 6px; padding: 20px; margin: 20px 0;">
      <p style="margin: 0;"><strong>💡 Stay Connected:</strong></p>
      <p style="margin: 5px 0 0 0;">Keep an eye on our careers page for future openings that match your expertise.</p>
    </div>
    
    <p style="margin-top: 30px;">We wish you all the best in your job search and future career endeavors.</p>
    
    <p>Best regards,<br>
    <strong>Recruitment Team</strong><br>
    Mastersolis Infotech</p>
  </div>
  
  <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
    <p>&copy; ${new Date().getFullYear()} Mastersolis Infotech. All rights reserved.</p>
  </div>
</body>
</html>`;

  return { subject, text, html };
};

/**
 * Congratulations/Hired email template
 * @param {Object} params - Template parameters
 * @param {string} params.name - Applicant name
 * @param {string} params.jobTitle - Job title
 * @returns {Object} { subject, text, html }
 */
export const hiredTemplate = ({ name, jobTitle }) => {
  const safeName = escapeHtml(name);
  const safeJobTitle = escapeHtml(jobTitle);

  const subject = `Congratulations! Job Offer — ${jobTitle} at Mastersolis Infotech`;

  const text = `Hi ${name},

Congratulations! We are delighted to offer you the position of ${jobTitle} at Mastersolis Infotech!

After reviewing your application, qualifications, and interview performance, we are confident that you will be an excellent addition to our team.

Next Steps:
1. Our HR team will contact you within 2 business days with formal offer details
2. You'll receive employment contract and onboarding information
3. We'll schedule your start date and orientation
4. Complete necessary paperwork and background verification

We are excited to have you join the Mastersolis team and look forward to working with you!

If you have any questions, please reach out to our HR team at careers@mastersolis.example.com

Welcome aboard!

Best regards,
Recruitment Team
Mastersolis Infotech`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 28px;">🎉 Congratulations!</h1>
    <p style="margin: 10px 0 0 0; font-size: 18px; opacity: 0.9;">You've been selected!</p>
  </div>
  
  <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
    <p style="font-size: 16px; margin-bottom: 20px;">Hi <strong>${safeName}</strong>,</p>
    
    <div style="background: #d1fae5; border-left: 4px solid #10b981; padding: 15px; margin: 20px 0; border-radius: 4px;">
      <strong style="color: #065f46; font-size: 18px;">🎊 Congratulations! We are delighted to offer you the position of ${safeJobTitle} at Mastersolis Infotech!</strong>
    </div>
    
    <p>After reviewing your application, qualifications, and interview performance, we are confident that you will be an excellent addition to our team.</p>
    
    <div style="background: #e8f4fd; border-radius: 6px; padding: 20px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #667eea;">Next Steps:</h3>
      <ol style="margin: 10px 0; padding-left: 20px;">
        <li><strong>HR Contact:</strong> Our HR team will contact you within 2 business days with formal offer details</li>
        <li><strong>Documentation:</strong> You'll receive employment contract and onboarding information</li>
        <li><strong>Start Date:</strong> We'll schedule your start date and orientation</li>
        <li><strong>Verification:</strong> Complete necessary paperwork and background verification</li>
      </ol>
    </div>
    
    <p>We are excited to have you join the Mastersolis team and look forward to working with you!</p>
    
    <p style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 12px; margin: 20px 0; border-radius: 4px;">
      <strong>📧 Questions?</strong> Reach out to our HR team at <a href="mailto:careers@mastersolis.example.com" style="color: #667eea; text-decoration: none;">careers@mastersolis.example.com</a>
    </p>
    
    <p style="margin-top: 30px; font-size: 18px; color: #10b981;"><strong>Welcome aboard! 🚀</strong></p>
    
    <p>Best regards,<br>
    <strong>Recruitment Team</strong><br>
    Mastersolis Infotech</p>
  </div>
  
  <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
    <p>&copy; ${new Date().getFullYear()} Mastersolis Infotech. All rights reserved.</p>
  </div>
</body>
</html>`;

  return { subject, text, html };
};
