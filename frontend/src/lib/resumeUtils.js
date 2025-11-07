/**
 * Resume Builder Utilities
 * Helpers for generating HTML from JSON, sanitizing input, exporting PDF
 */

const STORAGE_KEY = 'resumeBuilder_v1';
const AUTOSAVE_INTERVAL = 12000; // 12 seconds

/**
 * Escape HTML to prevent XSS
 */
export const escapeHtml = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

/**
 * Create empty resume data structure
 */
export const createEmptyResume = () => ({
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: '',
  projects: [],
  certifications: [],
});

/**
 * Create new experience entry
 */
export const createExperienceEntry = () => ({
  id: Date.now() + Math.random(),
  title: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
});

/**
 * Create new education entry
 */
export const createEducationEntry = () => ({
  id: Date.now() + Math.random(),
  degree: '',
  institution: '',
  location: '',
  graduationDate: '',
  gpa: '',
});

/**
 * Create new project entry
 */
export const createProjectEntry = () => ({
  id: Date.now() + Math.random(),
  name: '',
  url: '',
  description: '',
  technologies: '',
});

/**
 * Create new certification entry
 */
export const createCertificationEntry = () => ({
  id: Date.now() + Math.random(),
  name: '',
  issuer: '',
  date: '',
  url: '',
});

/**
 * Validate resume data
 */
export const validateResume = (data) => {
  const errors = [];
  
  if (!data.personal.name?.trim()) {
    errors.push('Name is required');
  }
  
  if (!data.personal.email?.trim()) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personal.email)) {
    errors.push('Invalid email format');
  }
  
  // Limit checks
  if (data.experience.length > 10) {
    errors.push('Maximum 10 experience entries allowed');
  }
  
  if (data.education.length > 6) {
    errors.push('Maximum 6 education entries allowed');
  }
  
  if (data.projects.length > 10) {
    errors.push('Maximum 10 projects allowed');
  }
  
  return errors;
};

/**
 * Save resume to localStorage
 */
export const saveToLocalStorage = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
    return false;
  }
};

/**
 * Load resume from localStorage
 */
export const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
};

/**
 * Clear resume from localStorage
 */
export const clearLocalStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
    return false;
  }
};

/**
 * Generate ATS-friendly HTML (Minimal template)
 */
export const generateMinimalHTML = (data) => {
  const esc = escapeHtml;
  const { personal, summary, experience, education, skills, projects, certifications } = data;
  
  let html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(personal.name)} - Resume</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; color: #333; }
    h1 { font-size: 28px; margin: 0 0 5px 0; color: #000; }
    h2 { font-size: 18px; margin: 20px 0 10px 0; border-bottom: 2px solid #333; padding-bottom: 5px; color: #000; }
    h3 { font-size: 16px; margin: 10px 0 5px 0; color: #000; }
    .contact { margin-bottom: 20px; font-size: 14px; }
    .contact a { color: #0066cc; text-decoration: none; }
    .entry { margin-bottom: 15px; }
    .entry-header { display: flex; justify-content: space-between; margin-bottom: 5px; }
    .entry-title { font-weight: bold; }
    .entry-subtitle { color: #666; }
    .entry-date { color: #666; font-style: italic; }
    ul { margin: 5px 0; padding-left: 20px; }
    li { margin-bottom: 3px; }
    .skills { margin-top: 5px; }
  </style>
</head>
<body>
  <h1>${esc(personal.name)}</h1>
  <div class="contact">
    ${personal.email ? `${esc(personal.email)}` : ''}
    ${personal.phone ? ` | ${esc(personal.phone)}` : ''}
    ${personal.location ? ` | ${esc(personal.location)}` : ''}
    ${personal.linkedin ? `<br><a href="${esc(personal.linkedin)}">${esc(personal.linkedin)}</a>` : ''}
    ${personal.github ? ` | <a href="${esc(personal.github)}">${esc(personal.github)}</a>` : ''}
    ${personal.website ? ` | <a href="${esc(personal.website)}">${esc(personal.website)}</a>` : ''}
  </div>
`;

  if (summary?.trim()) {
    html += `
  <h2>Summary</h2>
  <p>${esc(summary)}</p>
`;
  }

  if (experience.length > 0) {
    html += `  <h2>Experience</h2>\n`;
    experience.forEach(exp => {
      const endDate = exp.current ? 'Present' : esc(exp.endDate);
      html += `
  <div class="entry">
    <div class="entry-header">
      <div>
        <div class="entry-title">${esc(exp.title)}</div>
        <div class="entry-subtitle">${esc(exp.company)}${exp.location ? `, ${esc(exp.location)}` : ''}</div>
      </div>
      <div class="entry-date">${esc(exp.startDate)}${endDate ? ` - ${endDate}` : ''}</div>
    </div>
    ${exp.description ? `<p>${esc(exp.description).replace(/\n/g, '<br>')}</p>` : ''}
  </div>
`;
    });
  }

  if (education.length > 0) {
    html += `  <h2>Education</h2>\n`;
    education.forEach(edu => {
      html += `
  <div class="entry">
    <div class="entry-header">
      <div>
        <div class="entry-title">${esc(edu.degree)}</div>
        <div class="entry-subtitle">${esc(edu.institution)}${edu.location ? `, ${esc(edu.location)}` : ''}</div>
      </div>
      <div class="entry-date">${esc(edu.graduationDate)}</div>
    </div>
    ${edu.gpa ? `<p>GPA: ${esc(edu.gpa)}</p>` : ''}
  </div>
`;
    });
  }

  if (skills?.trim()) {
    html += `
  <h2>Skills</h2>
  <div class="skills">${esc(skills)}</div>
`;
  }

  if (projects.length > 0) {
    html += `  <h2>Projects</h2>\n`;
    projects.forEach(proj => {
      html += `
  <div class="entry">
    <div class="entry-title">${proj.url ? `<a href="${esc(proj.url)}">${esc(proj.name)}</a>` : esc(proj.name)}</div>
    ${proj.technologies ? `<div class="entry-subtitle">${esc(proj.technologies)}</div>` : ''}
    ${proj.description ? `<p>${esc(proj.description)}</p>` : ''}
  </div>
`;
    });
  }

  if (certifications.length > 0) {
    html += `  <h2>Certifications</h2>\n`;
    certifications.forEach(cert => {
      html += `
  <div class="entry">
    <div class="entry-header">
      <div class="entry-title">${cert.url ? `<a href="${esc(cert.url)}">${esc(cert.name)}</a>` : esc(cert.name)}</div>
      <div class="entry-date">${esc(cert.date)}</div>
    </div>
    ${cert.issuer ? `<div class="entry-subtitle">${esc(cert.issuer)}</div>` : ''}
  </div>
`;
    });
  }

  html += `
</body>
</html>`;

  return html;
};

/**
 * Generate ATS-friendly HTML (Professional template)
 */
export const generateProfessionalHTML = (data) => {
  const esc = escapeHtml;
  const { personal, summary, experience, education, skills, projects, certifications } = data;
  
  let html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(personal.name)} - Resume</title>
  <style>
    body { font-family: 'Georgia', serif; max-width: 800px; margin: 0 auto; padding: 30px; line-height: 1.7; color: #2c3e50; }
    h1 { font-size: 32px; margin: 0 0 10px 0; color: #1a252f; letter-spacing: 1px; }
    h2 { font-size: 20px; margin: 25px 0 12px 0; border-bottom: 3px solid #3498db; padding-bottom: 8px; color: #1a252f; text-transform: uppercase; letter-spacing: 0.5px; }
    h3 { font-size: 17px; margin: 12px 0 6px 0; color: #1a252f; }
    .contact { margin-bottom: 25px; font-size: 15px; color: #555; }
    .contact a { color: #3498db; text-decoration: none; }
    .contact a:hover { text-decoration: underline; }
    .entry { margin-bottom: 18px; page-break-inside: avoid; }
    .entry-header { display: flex; justify-content: space-between; margin-bottom: 6px; }
    .entry-title { font-weight: bold; font-size: 16px; color: #1a252f; }
    .entry-subtitle { color: #555; font-size: 15px; }
    .entry-date { color: #777; font-style: italic; font-size: 14px; }
    ul { margin: 8px 0; padding-left: 22px; }
    li { margin-bottom: 4px; }
    .skills { margin-top: 8px; font-size: 15px; }
    .summary { margin-bottom: 10px; font-size: 15px; color: #444; font-style: italic; }
  </style>
</head>
<body>
  <h1>${esc(personal.name)}</h1>
  <div class="contact">
    ${personal.email ? `✉ ${esc(personal.email)}` : ''}
    ${personal.phone ? ` | ☎ ${esc(personal.phone)}` : ''}
    ${personal.location ? ` | 📍 ${esc(personal.location)}` : ''}
    ${personal.linkedin ? `<br>🔗 <a href="${esc(personal.linkedin)}">LinkedIn</a>` : ''}
    ${personal.github ? ` | 💻 <a href="${esc(personal.github)}">GitHub</a>` : ''}
    ${personal.website ? ` | 🌐 <a href="${esc(personal.website)}">Website</a>` : ''}
  </div>
`;

  if (summary?.trim()) {
    html += `
  <h2>Professional Summary</h2>
  <p class="summary">${esc(summary)}</p>
`;
  }

  if (experience.length > 0) {
    html += `  <h2>Professional Experience</h2>\n`;
    experience.forEach(exp => {
      const endDate = exp.current ? 'Present' : esc(exp.endDate);
      html += `
  <div class="entry">
    <div class="entry-header">
      <div>
        <div class="entry-title">${esc(exp.title)}</div>
        <div class="entry-subtitle">${esc(exp.company)}${exp.location ? `, ${esc(exp.location)}` : ''}</div>
      </div>
      <div class="entry-date">${esc(exp.startDate)}${endDate ? ` - ${endDate}` : ''}</div>
    </div>
    ${exp.description ? `<p>${esc(exp.description).replace(/\n/g, '<br>')}</p>` : ''}
  </div>
`;
    });
  }

  if (education.length > 0) {
    html += `  <h2>Education</h2>\n`;
    education.forEach(edu => {
      html += `
  <div class="entry">
    <div class="entry-header">
      <div>
        <div class="entry-title">${esc(edu.degree)}</div>
        <div class="entry-subtitle">${esc(edu.institution)}${edu.location ? `, ${esc(edu.location)}` : ''}</div>
      </div>
      <div class="entry-date">${esc(edu.graduationDate)}</div>
    </div>
    ${edu.gpa ? `<p>GPA: ${esc(edu.gpa)}</p>` : ''}
  </div>
`;
    });
  }

  if (skills?.trim()) {
    html += `
  <h2>Skills</h2>
  <div class="skills">${esc(skills)}</div>
`;
  }

  if (projects.length > 0) {
    html += `  <h2>Projects</h2>\n`;
    projects.forEach(proj => {
      html += `
  <div class="entry">
    <div class="entry-title">${proj.url ? `<a href="${esc(proj.url)}">${esc(proj.name)}</a>` : esc(proj.name)}</div>
    ${proj.technologies ? `<div class="entry-subtitle">Technologies: ${esc(proj.technologies)}</div>` : ''}
    ${proj.description ? `<p>${esc(proj.description)}</p>` : ''}
  </div>
`;
    });
  }

  if (certifications.length > 0) {
    html += `  <h2>Certifications</h2>\n`;
    certifications.forEach(cert => {
      html += `
  <div class="entry">
    <div class="entry-header">
      <div class="entry-title">${cert.url ? `<a href="${esc(cert.url)}">${esc(cert.name)}</a>` : esc(cert.name)}</div>
      <div class="entry-date">${esc(cert.date)}</div>
    </div>
    ${cert.issuer ? `<div class="entry-subtitle">${esc(cert.issuer)}</div>` : ''}
  </div>
`;
    });
  }

  html += `
</body>
</html>`;

  return html;
};

/**
 * Generate HTML based on template choice
 */
export const generateHTML = (data, template = 'minimal') => {
  if (template === 'professional') {
    return generateProfessionalHTML(data);
  }
  return generateMinimalHTML(data);
};

/**
 * Export resume as PDF (client-side using html2pdf.js)
 */
export const exportToPDF = async (htmlElement, filename = 'resume.pdf') => {
  try {
    const html2pdf = (await import('html2pdf.js')).default;
    
    const options = {
      margin: 0.5,
      filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    await html2pdf().set(options).from(htmlElement).save();
    return { success: true };
  } catch (error) {
    console.error('PDF export failed:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Generate PDF blob without saving (for form attachment)
 */
export const generatePDFBlob = async (htmlElement, filename = 'resume.pdf') => {
  try {
    const html2pdf = (await import('html2pdf.js')).default;
    
    const options = {
      margin: 0.5,
      filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    
    const pdfBlob = await html2pdf().set(options).from(htmlElement).outputPdf('blob');
    return { success: true, blob: pdfBlob };
  } catch (error) {
    console.error('PDF blob generation failed:', error);
    return { success: false, error: error.message };
  }
};

export { AUTOSAVE_INTERVAL, STORAGE_KEY };
