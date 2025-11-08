/**
 * Wikipedia Fallback for AI Text Generation
 * Fetches relevant content from Wikipedia when AI service is unavailable
 */

/**
 * Fetch summary from Wikipedia
 * @param {string} searchTerm - Topic to search for
 * @returns {Promise<string>} Summary text from Wikipedia
 */
const fetchWikipediaSummary = async (searchTerm) => {
  try {
    // Use Wikipedia API to search and get summary
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&origin=*`;
    
    const searchResponse = await fetch(searchUrl);
    const searchData = await searchResponse.json();
    
    if (!searchData.query || !searchData.query.search || searchData.query.search.length === 0) {
      throw new Error('No Wikipedia articles found');
    }
    
    // Get the first result's page ID
    const pageTitle = searchData.query.search[0].title;
    
    // Fetch the page extract/summary
    const extractUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro&explaintext&titles=${encodeURIComponent(pageTitle)}&format=json&origin=*`;
    
    const extractResponse = await fetch(extractUrl);
    const extractData = await extractResponse.json();
    
    const pages = extractData.query.pages;
    const pageId = Object.keys(pages)[0];
    const extract = pages[pageId].extract;
    
    if (!extract) {
      throw new Error('No extract available');
    }
    
    // Return first 2-3 sentences (limit to ~300 characters)
    const sentences = extract.split('. ').filter(s => s.trim().length > 0);
    const summary = sentences.slice(0, 2).join('. ') + (sentences.length > 0 ? '.' : '');
    
    return summary.substring(0, 500);
  } catch (error) {
    console.error('[Wikipedia] Fetch error:', error.message);
    throw error;
  }
};

/**
 * Generate text using Wikipedia as fallback
 * @param {string} prompt - The prompt for text generation
 * @param {Object} options - Optional parameters (ignored for Wikipedia)
 * @returns {Promise<string>} Generated text from Wikipedia
 */
export const generateTextFromWikipedia = async (prompt, options = {}) => {
  console.info(`[Wikipedia Fallback] Processing prompt: ${prompt.substring(0, 100)}...`);
  
  try {
    // Extract keywords from prompt for Wikipedia search
    let searchTerm = extractKeywords(prompt);
    
    console.info(`[Wikipedia Fallback] Searching Wikipedia for: "${searchTerm}"`);
    
    const summary = await fetchWikipediaSummary(searchTerm);
    
    console.info(`[Wikipedia Fallback] ✅ Retrieved ${summary.length} chars from Wikipedia`);
    
    return summary;
  } catch (error) {
    console.error('[Wikipedia Fallback] Failed to fetch from Wikipedia:', error.message);
    
    // Return a generic fallback response
    return generateGenericResponse(prompt);
  }
};

/**
 * Extract keywords from AI prompt for Wikipedia search
 * @param {string} prompt - The AI prompt
 * @returns {string} Extracted keywords
 */
function extractKeywords(prompt) {
  // Remove common AI instruction words
  const cleanPrompt = prompt
    .toLowerCase()
    .replace(/write|generate|create|summarize|describe|explain|provide|give me/gi, '')
    .replace(/professional|comprehensive|detailed|brief|short|long/gi, '')
    .replace(/in \d+-?\d* (sentence|word|paragraph)s?/gi, '')
    .trim();
  
  // Extract quoted terms
  const quotedMatch = prompt.match(/"([^"]+)"/);
  if (quotedMatch) {
    return quotedMatch[1];
  }
  
  // Extract terms after "for:" or "about:" or similar
  const aboutMatch = cleanPrompt.match(/(for|about|on|regarding)[:]\s*(.+)/i);
  if (aboutMatch) {
    return aboutMatch[2].trim().substring(0, 100);
  }
  
  // Extract capitalized terms (likely proper nouns/topics)
  const capitalizedWords = prompt.match(/[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*/g);
  if (capitalizedWords && capitalizedWords.length > 0) {
    return capitalizedWords.slice(0, 3).join(' ');
  }
  
  // Return first meaningful phrase
  const words = cleanPrompt.split(/\s+/).filter(w => w.length > 3);
  return words.slice(0, 5).join(' ');
}

/**
 * Generate generic response when Wikipedia fails
 * @param {string} prompt - The original prompt
 * @returns {string} Generic response
 */
function generateGenericResponse(prompt) {
  const prompty = prompt.toLowerCase();
  
  // Service descriptions
  if (prompty.includes('service') || prompty.includes('solution')) {
    return 'We provide cutting-edge technology solutions designed to drive innovation and business growth. Our expert team delivers scalable, enterprise-grade services tailored to your unique requirements.';
  }
  
  // Blog summaries
  if (prompty.includes('blog') || prompty.includes('article') || prompty.includes('post')) {
    return 'This article explores key insights and practical applications in modern technology. It provides valuable perspectives on current trends and best practices in the industry.';
  }
  
  // Testimonials
  if (prompty.includes('testimonial') || prompty.includes('review') || prompty.includes('feedback')) {
    return 'Working with this team has been an exceptional experience. Their professional approach, technical expertise, and commitment to delivering results exceeded our expectations. Highly recommended.';
  }
  
  // Case studies
  if (prompty.includes('case study') || prompty.includes('project') || prompty.includes('implementation')) {
    return 'This project successfully delivered measurable business value through innovative technology solutions. The implementation achieved improved efficiency, reduced costs, and enhanced user experience.';
  }
  
  // Chatbot responses
  if (prompty.includes('user asks') || prompty.includes('assistant')) {
    return 'Thank you for your inquiry. Our team of experts is ready to assist you with comprehensive technology solutions tailored to your needs. Please contact us to discuss your specific requirements in detail.';
  }
  
  // SEO descriptions
  if (prompty.includes('meta description') || prompty.includes('seo')) {
    return 'Discover expert insights, innovative solutions, and industry best practices. Learn how modern technology can transform your business and drive sustainable growth.';
  }
  
  // Default response
  return 'Our team delivers professional technology solutions with expertise, innovation, and commitment to excellence. We focus on providing value through scalable, high-quality services.';
}

/**
 * Chatbot response handler with Wikipedia integration
 * @param {string} userMessage - User's chat message
 * @param {string} context - System context
 * @returns {Promise<string>} Chatbot response
 */
export const generateChatbotResponse = async (userMessage, context = '') => {
  console.info(`[Chatbot Fallback] Processing message: ${userMessage}`);
  
  const messageLower = userMessage.toLowerCase();
  
  // Handle common inquiries with predefined responses
  if (messageLower.includes('hello') || messageLower.includes('hi ') || messageLower === 'hi') {
    return 'Hello! Welcome to Mastersolis Infotech. How can I assist you today? I can help you with information about our services, projects, or answer any questions you may have.';
  }
  
  if (messageLower.includes('service') || messageLower.includes('what do you do')) {
    return 'Mastersolis Infotech offers comprehensive technology solutions including AI & Machine Learning, Web Development, Cloud Solutions, Mobile App Development, DevOps & Automation, and UI/UX Design. Which service would you like to know more about?';
  }
  
  if (messageLower.includes('contact') || messageLower.includes('reach') || messageLower.includes('email')) {
    return 'You can reach us at info@mastersolis.com or support@mastersolis.com. Our team is available Monday to Friday, 9:00 AM - 6:00 PM EST. Would you like to schedule a consultation?';
  }
  
  if (messageLower.includes('price') || messageLower.includes('cost') || messageLower.includes('pricing')) {
    return 'Our pricing is customized based on project scope and requirements. We offer competitive rates and flexible engagement models. Please contact our team for a detailed quote tailored to your needs.';
  }
  
  if (messageLower.includes('portfolio') || messageLower.includes('project') || messageLower.includes('work')) {
    return 'We\'ve successfully delivered 50+ projects across various industries including enterprise solutions, e-commerce platforms, and AI-powered applications. Visit our Projects page to explore our portfolio and case studies.';
  }
  
  if (messageLower.includes('ai') || messageLower.includes('machine learning') || messageLower.includes('ml')) {
    return 'Our AI & Machine Learning services include predictive analytics, natural language processing, computer vision, and intelligent automation. We help businesses leverage AI to optimize operations and gain competitive advantages.';
  }
  
  if (messageLower.includes('career') || messageLower.includes('job') || messageLower.includes('hiring')) {
    return 'We\'re always looking for talented professionals to join our team! Check our Careers page for current openings or send your resume to careers@mastersolis.com. We value innovation, collaboration, and continuous learning.';
  }
  
  // Try Wikipedia for specific technical questions
  if (messageLower.length > 20) {
    try {
      const wikiResponse = await generateTextFromWikipedia(`Explain: ${userMessage}`);
      return `Based on available information: ${wikiResponse}\n\nWould you like to know more about our related services?`;
    } catch (error) {
      // Fall through to generic response
    }
  }
  
  // Generic helpful response
  return 'Thank you for your question. I\'d be happy to help! For specific inquiries, please contact our team at info@mastersolis.com or call us during business hours. Our experts can provide detailed information tailored to your needs.';
};

export default {
  generateTextFromWikipedia,
  generateChatbotResponse,
};
