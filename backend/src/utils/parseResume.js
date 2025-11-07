/**
 * Parse resume and extract candidate information
 * Simple regex-based extraction for demo purposes
 */

// Common skills dictionary
const SKILLS_DICTIONARY = [
  // Programming Languages
  'javascript', 'python', 'java', 'c++', 'c#', 'ruby', 'php', 'swift', 'kotlin', 'go', 'rust', 'typescript',
  // Web Technologies
  'react', 'angular', 'vue', 'nodejs', 'express', 'django', 'flask', 'spring', 'asp.net',
  'html', 'css', 'sass', 'tailwind', 'bootstrap',
  // Databases
  'mongodb', 'mysql', 'postgresql', 'redis', 'sql', 'nosql', 'oracle', 'sqlite',
  // Cloud & DevOps
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'ci/cd', 'git', 'github', 'gitlab',
  // Mobile
  'android', 'ios', 'react native', 'flutter',
  // Data & AI
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'data analysis', 'pandas', 'numpy',
  // Other
  'agile', 'scrum', 'rest api', 'graphql', 'microservices', 'testing', 'jest', 'selenium',
];

/**
 * Extract email from text
 */
const extractEmail = (text) => {
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/gi;
  const matches = text.match(emailRegex);
  return matches ? matches[0] : '';
};

/**
 * Extract name from text (simple heuristic)
 */
const extractName = (text) => {
  // Look for name patterns in first few lines
  const lines = text.split('\n').slice(0, 5);
  
  for (const line of lines) {
    const trimmed = line.trim();
    // Skip email lines, very short lines, and lines with numbers/symbols
    if (trimmed.includes('@') || trimmed.length < 3 || /\d/.test(trimmed)) {
      continue;
    }
    // Name is typically 2-4 words, all capitalized or title case
    const words = trimmed.split(/\s+/);
    if (words.length >= 2 && words.length <= 4) {
      const isPotentialName = words.every(w => 
        w.length > 1 && /^[A-Z][a-z]*/.test(w)
      );
      if (isPotentialName) {
        return trimmed;
      }
    }
  }
  
  return 'Unknown';
};

/**
 * Extract years of experience
 */
const extractExperience = (text) => {
  const lowerText = text.toLowerCase();
  
  // Patterns like "5 years", "5+ years", "5-7 years"
  const patterns = [
    /(\d+)\+?\s*years?\s+(?:of\s+)?experience/gi,
    /experience[:\s]+(\d+)\+?\s*years?/gi,
    /(\d+)\s*-\s*\d+\s*years/gi,
  ];
  
  for (const pattern of patterns) {
    const match = lowerText.match(pattern);
    if (match) {
      const nums = match[0].match(/\d+/g);
      if (nums) {
        return parseInt(nums[0]);
      }
    }
  }
  
  return 0;
};

/**
 * Extract skills from text
 */
const extractSkills = (text) => {
  const lowerText = text.toLowerCase();
  const foundSkills = [];
  
  for (const skill of SKILLS_DICTIONARY) {
    // Use word boundaries to match whole words
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    if (regex.test(lowerText)) {
      foundSkills.push(skill);
    }
  }
  
  return [...new Set(foundSkills)]; // Remove duplicates
};

/**
 * Extract education
 */
const extractEducation = (text) => {
  const lowerText = text.toLowerCase();
  
  const degrees = ['phd', 'ph.d', 'doctorate', 'master', 'msc', 'm.sc', 'bachelor', 'bsc', 'b.sc', 'mba', 'btech', 'b.tech', 'mtech', 'm.tech'];
  
  for (const degree of degrees) {
    if (lowerText.includes(degree)) {
      // Return the degree type found
      return degree.toUpperCase().replace('.', '');
    }
  }
  
  return 'Not specified';
};

/**
 * Calculate job fit score
 * @param {Object} extracted - Extracted resume data
 * @param {Object} job - Job posting
 * @returns {number} Score out of 100
 */
export const calculateScore = (extracted, job) => {
  if (!job || !job.skills || job.skills.length === 0) {
    return 50; // Default score if no job skills specified
  }
  
  const candidateSkills = extracted.skills || [];
  const requiredSkills = job.skills.map(s => s.toLowerCase());
  
  // Count matching skills
  const matchedSkills = candidateSkills.filter(skill => 
    requiredSkills.some(req => skill.toLowerCase().includes(req) || req.includes(skill.toLowerCase()))
  );
  
  // Skills score (0-70 points)
  const skillsScore = Math.min((matchedSkills.length / requiredSkills.length) * 70, 70);
  
  // Experience score (0-30 points)
  const expYears = extracted.expYears || 0;
  const experienceScore = Math.min((expYears / 5) * 30, 30);
  
  return Math.round(skillsScore + experienceScore);
};

/**
 * Parse resume text and extract information
 * Never throws - always returns safe defaults on error
 * @param {string} text - Resume text content
 * @returns {Object} Extracted information
 */
export const parseResume = (text) => {
  const defaults = {
    skills: [],
    edu: 'Not specified',
    expYears: 0,
    email: '',
    name: 'Unknown',
    parseError: false,
  };

  if (!text || typeof text !== 'string') {
    return { ...defaults, parseError: true };
  }
  
  try {
    return {
      email: extractEmail(text) || '',
      name: extractName(text) || 'Unknown',
      skills: extractSkills(text) || [],
      edu: extractEducation(text) || 'Not specified',
      expYears: extractExperience(text) || 0,
      parseError: false,
    };
  } catch (error) {
    console.error('[parseResume] Error parsing resume:', error.message);
    return { ...defaults, parseError: true };
  }
};

/**
 * Get matched and missing skills
 */
export const getSkillsAnalysis = (candidateSkills, jobSkills) => {
  const candidate = candidateSkills.map(s => s.toLowerCase());
  const required = jobSkills.map(s => s.toLowerCase());
  
  const matched = required.filter(skill => 
    candidate.some(c => c.includes(skill) || skill.includes(c))
  );
  
  const missing = required.filter(skill => 
    !candidate.some(c => c.includes(skill) || skill.includes(c))
  );
  
  return { matched, missing };
};

/**
 * Generate ATS-friendly resume HTML
 */
export const generateATSResume = (application, extracted) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Resume - ${application.name}</title>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; }
    h1 { font-size: 24px; margin-bottom: 5px; }
    h2 { font-size: 18px; border-bottom: 2px solid #333; margin-top: 20px; margin-bottom: 10px; }
    .contact { margin-bottom: 20px; }
    .section { margin-bottom: 20px; }
    ul { margin: 5px 0; padding-left: 20px; }
    li { margin: 3px 0; }
  </style>
</head>
<body>
  <h1>${application.name}</h1>
  <div class="contact">
    <p>Email: ${application.email}</p>
  </div>
  
  <div class="section">
    <h2>Education</h2>
    <p>${extracted.edu}</p>
  </div>
  
  <div class="section">
    <h2>Experience</h2>
    <p>${extracted.expYears} years of professional experience</p>
  </div>
  
  <div class="section">
    <h2>Skills</h2>
    <ul>
      ${extracted.skills.map(skill => `<li>${skill}</li>`).join('\n      ')}
    </ul>
  </div>
  
  <div class="section">
    <h2>Application Details</h2>
    <p><strong>Score:</strong> ${application.score}/100</p>
    <p><strong>Applied:</strong> ${new Date(application.createdAt).toLocaleDateString()}</p>
  </div>
</body>
</html>
  `.trim();
};
