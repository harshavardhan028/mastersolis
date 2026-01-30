/**
 * Comprehensive Chatbot Knowledge Base
 * Large dataset of Q&A pairs for 90%+ accuracy without AI
 */

// Company Information
const COMPANY_INFO = {
  name: 'Mastersolis Infotech',
  tagline: 'Transforming Ideas into Digital Excellence',
  founded: '2020',
  location: 'San Francisco, CA 94105, United States',
  email: {
    general: 'info@mastersolis.com',
    support: 'support@mastersolis.com',
    careers: 'careers@mastersolis.com',
    sales: 'sales@mastersolis.com'
  },
  phone: '+1 (555) 123-4567',
  hours: 'Monday - Friday: 9:00 AM - 6:00 PM EST',
  address: '123 Tech Boulevard, San Francisco, CA 94105, United States'
};

// Services Detailed Information
const SERVICES = {
  'ai_ml': {
    name: 'AI & Machine Learning Solutions',
    description: 'We build intelligent systems that learn, adapt, and deliver results. Our AI expertise spans predictive analytics, natural language processing, computer vision, and deep learning.',
    features: ['Predictive Analytics', 'Natural Language Processing', 'Computer Vision', 'Deep Learning Models', 'AI Automation', 'Machine Learning Pipelines'],
    technologies: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'OpenAI', 'Hugging Face'],
    useCases: ['Customer behavior prediction', 'Chatbots and virtual assistants', 'Image recognition', 'Fraud detection', 'Recommendation systems'],
    pricing: 'Custom pricing based on project complexity and scope'
  },
  'web_dev': {
    name: 'Web Development',
    description: 'Modern, scalable web applications built with cutting-edge technologies. We create responsive, high-performance websites and web apps that drive business growth.',
    features: ['Responsive Design', 'Progressive Web Apps', 'E-commerce Platforms', 'Content Management Systems', 'API Development', 'Single Page Applications'],
    technologies: ['React', 'Node.js', 'Next.js', 'Express', 'MongoDB', 'PostgreSQL', 'Tailwind CSS'],
    useCases: ['Corporate websites', 'E-commerce stores', 'SaaS applications', 'Dashboards', 'Customer portals'],
    pricing: 'Starting from $5,000 for basic websites, custom quotes for complex applications'
  },
  'cloud': {
    name: 'Cloud Solutions',
    description: 'Scalable, secure cloud infrastructure and migration services. We help businesses leverage cloud computing for improved efficiency and cost savings.',
    features: ['Cloud Migration', 'Infrastructure as Code', 'DevOps Automation', 'Cloud Security', 'Cost Optimization', 'Serverless Architecture'],
    technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
    useCases: ['Application hosting', 'Data storage', 'Disaster recovery', 'Auto-scaling systems', 'Microservices'],
    pricing: 'Based on cloud resources and management services required'
  },
  'mobile': {
    name: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android. We build engaging, high-performance mobile experiences.',
    features: ['iOS Development', 'Android Development', 'Cross-Platform Apps', 'App Store Optimization', 'Push Notifications', 'Offline Functionality'],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    useCases: ['Business apps', 'E-commerce apps', 'Social networking', 'Productivity tools', 'Entertainment apps'],
    pricing: 'Starting from $10,000 for simple apps'
  },
  'devops': {
    name: 'DevOps & Automation',
    description: 'Streamline your development and deployment processes with CI/CD pipelines, automated testing, and infrastructure automation.',
    features: ['CI/CD Pipelines', 'Automated Testing', 'Infrastructure Automation', 'Monitoring & Logging', 'Security Automation'],
    technologies: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'Docker', 'Kubernetes', 'Ansible'],
    useCases: ['Automated deployments', 'Infrastructure provisioning', 'Testing automation', 'Performance monitoring'],
    pricing: 'Custom pricing based on infrastructure complexity'
  },
  'ui_ux': {
    name: 'UI/UX Design',
    description: 'User-centered design that delights and converts. We create intuitive, beautiful interfaces that enhance user experience and drive engagement.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Usability Testing', 'Design Systems'],
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Framer'],
    useCases: ['Website redesign', 'App interface design', 'Brand identity', 'User journey mapping'],
    pricing: 'Starting from $3,000 for design projects'
  }
};

// Common Questions and Answers
const QA_DATABASE = [
  // Greetings
  { patterns: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'], response: 'Hello! Welcome to Mastersolis Infotech. I\'m here to help you with information about our services, projects, pricing, and more. How can I assist you today?' },
  { patterns: ['how are you', 'how do you do', 'whats up'], response: 'I\'m doing great, thank you for asking! I\'m here to help you learn about Mastersolis Infotech and answer any questions you have. What would you like to know?' },
  
  // About Company
  { patterns: ['who are you', 'what is mastersolis', 'tell me about company', 'tell me about your company', 'about your company', 'company info', 'about mastersolis', 'about the company', 'what does mastersolis do'], response: `Mastersolis Infotech is a leading IT services company founded in 2020. We specialize in AI & Machine Learning, Web Development, Cloud Solutions, Mobile App Development, DevOps, and UI/UX Design. We've successfully delivered 50+ projects across various industries and serve clients globally.` },
  { patterns: ['when was company founded', 'how old', 'company age'], response: 'Mastersolis Infotech was founded in 2020. We\'ve grown rapidly and delivered over 50 successful projects in just a few years.' },
  { patterns: ['where are you located', 'location', 'address', 'office address'], response: `Our headquarters is located at 123 Tech Boulevard, San Francisco, CA 94105, United States. We serve clients globally.` },
  { patterns: ['mission', 'vision', 'values', 'company mission'], response: 'Our mission is to empower businesses with cutting-edge technology solutions that drive innovation and growth. Our vision is to be the most trusted technology partner for digital transformation. We value Excellence, Innovation, Integrity, and Customer Success.' },
  
  // Services
  { patterns: ['what services', 'what do you offer', 'services', 'what do you do', 'capabilities'], response: 'We offer comprehensive technology services including:\n\n1. AI & Machine Learning Solutions\n2. Web Development\n3. Cloud Solutions\n4. Mobile App Development\n5. DevOps & Automation\n6. UI/UX Design\n\nWhich service would you like to know more about?' },
  { patterns: ['ai service', 'machine learning', 'artificial intelligence', 'ml', 'ai solutions'], response: `Our AI & Machine Learning services include:\n- Predictive Analytics\n- Natural Language Processing\n- Computer Vision\n- Deep Learning Models\n- AI Automation\n\nWe use technologies like TensorFlow, PyTorch, and OpenAI to build intelligent systems that learn and adapt. Would you like to discuss a specific AI project?` },
  { patterns: ['web development', 'website', 'web app', 'web design'], response: `We build modern, scalable web applications using React, Node.js, Next.js, and more. Our web development services include:\n- Responsive websites\n- E-commerce platforms\n- Progressive Web Apps\n- SaaS applications\n- Custom web solutions\n\nPricing starts from $5,000. Would you like to discuss your project?` },
  { patterns: ['cloud services', 'cloud migration', 'aws', 'azure', 'google cloud'], response: `Our cloud solutions help businesses leverage AWS, Google Cloud, and Azure for:\n- Cloud migration\n- Infrastructure as Code\n- DevOps automation\n- Cost optimization\n- Serverless architecture\n\nWe can help you migrate, optimize, or build cloud-native applications.` },
  { patterns: ['mobile app', 'ios', 'android', 'app development'], response: `We develop native and cross-platform mobile apps for iOS and Android using:\n- React Native\n- Flutter\n- Swift\n- Kotlin\n\nOur mobile apps include e-commerce, social networking, business tools, and more. Starting from $10,000. Interested?` },
  { patterns: ['devops', 'ci/cd', 'automation', 'deployment'], response: `Our DevOps services streamline your development with:\n- CI/CD Pipelines (Jenkins, GitHub Actions)\n- Automated Testing\n- Infrastructure Automation\n- Docker & Kubernetes\n- Monitoring & Logging\n\nWe can help automate your entire deployment process.` },
  { patterns: ['ui design', 'ux design', 'design services', 'interface design'], response: `Our UI/UX design services create beautiful, user-friendly interfaces:\n- User research & testing\n- Wireframing & prototyping\n- Visual design\n- Design systems\n- Brand identity\n\nWe use Figma, Adobe XD, and modern design tools. Starting from $3,000.` },
  
  // Pricing
  { patterns: ['price', 'cost', 'pricing', 'how much', 'budget', 'rates'], response: 'Our pricing varies by service and project scope:\n\n- Web Development: From $5,000\n- Mobile Apps: From $10,000\n- UI/UX Design: From $3,000\n- AI/Cloud/DevOps: Custom quotes\n\nWe offer flexible engagement models and competitive rates. Would you like a detailed quote for your project?' },
  { patterns: ['payment', 'payment terms', 'how to pay'], response: 'We offer flexible payment terms including:\n- Milestone-based payments\n- Monthly retainers\n- Fixed-price projects\n- Time & materials\n\nWe accept bank transfers, credit cards, and PayPal. Contact us to discuss payment options.' },
  { patterns: ['discount', 'offer', 'deal', 'promotion'], response: 'We provide competitive pricing and occasional promotions for new clients. For startups and non-profits, we offer special rates. Contact our sales team at sales@mastersolis.com for current offers.' },
  
  // Contact
  { patterns: ['contact', 'reach you', 'get in touch', 'email', 'phone'], response: `You can reach us at:\n\n📧 Email:\n- General: info@mastersolis.com\n- Support: support@mastersolis.com\n- Sales: sales@mastersolis.com\n\n📞 Phone: +1 (555) 123-4567\n\n⏰ Hours: Monday - Friday, 9:00 AM - 6:00 PM EST\n\nWould you like to schedule a consultation?` },
  { patterns: ['schedule', 'meeting', 'consultation', 'call', 'demo'], response: 'I\'d be happy to help you schedule a consultation! Please email us at info@mastersolis.com or call +1 (555) 123-4567 during business hours (Mon-Fri, 9 AM - 6 PM EST). Let us know your preferred time and we\'ll arrange a meeting.' },
  { patterns: ['business hours', 'working hours', 'office hours', 'when open'], response: 'Our business hours are:\n\nMonday - Friday: 9:00 AM - 6:00 PM EST\nSaturday: By appointment only\nSunday: Closed\n\nFor urgent matters, email support@mastersolis.com and we\'ll respond as soon as possible.' },
  
  // Projects & Portfolio
  { patterns: ['portfolio', 'projects', 'work', 'case studies', 'examples'], response: 'We\'ve successfully delivered 50+ projects including:\n- Enterprise AI solutions\n- E-commerce platforms\n- SaaS applications\n- Mobile apps\n- Cloud migrations\n\nVisit our Projects page to see detailed case studies and success stories. Which industry are you interested in?' },
  { patterns: ['clients', 'customers', 'who you worked with'], response: 'We\'ve worked with clients across various industries including:\n- Healthcare\n- Finance\n- E-commerce\n- Education\n- Manufacturing\n- Startups\n\nWe\'ve delivered 50+ projects for companies ranging from startups to enterprises.' },
  { patterns: ['testimonials', 'reviews', 'feedback', 'client reviews'], response: 'Our clients consistently praise our technical expertise, professionalism, and results. We have excellent reviews for:\n- Quality of deliverables\n- Communication\n- Meeting deadlines\n- Technical innovation\n\nCheck our Testimonials page for detailed client feedback!' },
  
  // Technical
  { patterns: ['technologies', 'tech stack', 'tools', 'programming languages'], response: 'We work with modern technologies including:\n\n💻 Frontend: React, Next.js, Vue.js, Tailwind CSS\n⚙️ Backend: Node.js, Python, Java, .NET\n📱 Mobile: React Native, Flutter, Swift, Kotlin\n☁️ Cloud: AWS, Google Cloud, Azure\n🤖 AI/ML: TensorFlow, PyTorch, OpenAI\n🗄️ Databases: MongoDB, PostgreSQL, MySQL, Redis\n\nWhat technology are you interested in?' },
  { patterns: ['react', 'javascript', 'frontend'], response: 'Yes, we specialize in React and modern JavaScript frameworks! We build:\n- Single Page Applications (SPAs)\n- Progressive Web Apps (PWAs)\n- Next.js applications\n- React Native mobile apps\n\nOur team has extensive experience with the entire React ecosystem.' },
  { patterns: ['python', 'backend', 'api'], response: 'We have strong Python expertise for:\n- RESTful APIs\n- Machine Learning models\n- Data processing\n- Web scraping\n- Automation scripts\n\nWe also work with Node.js, Java, and other backend technologies.' },
  
  // Process & Timeline
  { patterns: ['process', 'how you work', 'methodology', 'approach'], response: 'Our development process:\n\n1. Discovery & Planning (1-2 weeks)\n2. Design & Architecture (1-2 weeks)\n3. Development & Testing (varies)\n4. Deployment & Launch\n5. Support & Maintenance\n\nWe use Agile methodology with regular updates and client feedback. You\'ll have full visibility throughout the project.' },
  { patterns: ['timeline', 'how long', 'duration', 'delivery time'], response: 'Project timelines vary by scope:\n\n- Simple website: 2-4 weeks\n- Web application: 2-4 months\n- Mobile app: 3-6 months\n- AI project: 3-6 months\n- Enterprise solution: 6-12 months\n\nWe provide detailed timelines during the planning phase. What type of project are you considering?' },
  { patterns: ['agile', 'scrum', 'methodology'], response: 'We follow Agile methodology with:\n- 2-week sprints\n- Daily standups\n- Regular client demos\n- Iterative feedback\n- Continuous deployment\n\nThis ensures flexibility, transparency, and high-quality delivery.' },
  
  // Support & Maintenance
  { patterns: ['support', 'maintenance', 'updates', 'bug fixes'], response: 'We provide comprehensive post-launch support:\n\n- Bug fixes and troubleshooting\n- Performance optimization\n- Security updates\n- Feature enhancements\n- 24/7 monitoring options\n\nWe offer flexible support packages including monthly retainers and on-demand support.' },
  { patterns: ['warranty', 'guarantee', 'after launch'], response: 'All our projects include:\n- 30-day bug-fix warranty\n- Performance guarantee\n- Security compliance\n- Documentation\n\nWe also offer extended support and maintenance packages. Your success is our priority!' },
  
  // Careers
  { patterns: ['career', 'jobs', 'hiring', 'openings', 'work here', 'join team'], response: 'We\'re always looking for talented professionals! Current opportunities include:\n- Full-Stack Developers\n- AI/ML Engineers\n- UI/UX Designers\n- DevOps Engineers\n- Project Managers\n\nSend your resume to careers@mastersolis.com or check our Careers page for current openings.' },
  { patterns: ['internship', 'intern', 'fresher', 'entry level'], response: 'Yes, we offer internship programs for students and fresh graduates! We provide:\n- Hands-on project experience\n- Mentorship from senior developers\n- Learning opportunities\n- Potential for full-time roles\n\nSend your resume to careers@mastersolis.com with "Internship" in the subject line.' },
  
  // Industries
  { patterns: ['industries', 'sectors', 'domains'], response: 'We serve multiple industries:\n\n- Healthcare & Life Sciences\n- Financial Services\n- E-commerce & Retail\n- Education & E-learning\n- Manufacturing & Logistics\n- Real Estate & PropTech\n- Media & Entertainment\n\nWhich industry are you in?' },
  { patterns: ['healthcare', 'medical', 'hospital'], response: 'We have extensive healthcare experience including:\n- Patient management systems\n- Telemedicine platforms\n- Medical AI diagnostics\n- HIPAA-compliant solutions\n- Healthcare analytics\n\nWe understand healthcare regulations and build secure, compliant systems.' },
  { patterns: ['ecommerce', 'online store', 'shop'], response: 'We build powerful e-commerce solutions:\n- Custom online stores\n- Shopify/WooCommerce\n- Payment gateway integration\n- Inventory management\n- Multi-vendor marketplaces\n\nFull-stack e-commerce development with mobile apps and admin panels.' },
  
  // Technology Specific
  { patterns: ['blockchain', 'crypto', 'web3'], response: 'Yes, we work with blockchain technology! Services include:\n- Smart contract development\n- DApp creation\n- NFT platforms\n- Cryptocurrency integration\n- Blockchain consulting\n\nWe have experience with Ethereum, Solidity, and Web3 technologies.' },
  { patterns: ['chatbot', 'conversational ai', 'virtual assistant'], response: 'We build intelligent chatbots using:\n- Natural Language Processing\n- Machine Learning models\n- Multi-channel deployment (web, mobile, Slack, WhatsApp)\n- Integration with existing systems\n\nChatbots can handle customer support, lead generation, and more!' },
  { patterns: ['data science', 'analytics', 'big data'], response: 'Our data science services include:\n- Data analysis & visualization\n- Predictive modeling\n- Business intelligence dashboards\n- Big data processing\n- ETL pipelines\n\nWe help you make data-driven decisions with actionable insights.' },
  
  // Comparisons
  { patterns: ['why choose you', 'why mastersolis', 'what makes you different'], response: 'Why choose Mastersolis:\n\n✅ 50+ successful projects delivered\n✅ Expert team across all technologies\n✅ Agile methodology with transparency\n✅ Competitive pricing\n✅ Post-launch support\n✅ Focus on business outcomes\n✅ Global experience\n\nWe combine technical expertise with business understanding to deliver real value.' },
  
  // Thank you / Goodbye
  { patterns: ['thank', 'thanks', 'appreciate'], response: 'You\'re very welcome! I\'m glad I could help. If you have any more questions about Mastersolis Infotech, our services, or potential projects, feel free to ask anytime. Have a great day!' },
  { patterns: ['bye', 'goodbye', 'see you', 'talk later'], response: 'Goodbye! Thank you for your interest in Mastersolis Infotech. If you need anything, we\'re here to help. You can reach us at info@mastersolis.com or call +1 (555) 123-4567. Have a wonderful day!' },
  
  // Help/Confused
  { patterns: ['help', 'confused', 'dont understand', 'what can you do'], response: 'I can help you with:\n\n📋 Information about our services (AI, Web, Mobile, Cloud, DevOps, Design)\n💰 Pricing and quotes\n📞 Contact information\n💼 Career opportunities\n🎯 Project inquiries\n📊 Portfolio and case studies\n⚙️ Technical questions\n\nWhat would you like to know more about?' }
];

// Keyword matching for fuzzy search
const SERVICE_KEYWORDS = {
  ai_ml: ['ai', 'ml', 'machine learning', 'artificial intelligence', 'deep learning', 'neural network', 'predictive', 'nlp', 'computer vision'],
  web_dev: ['web', 'website', 'webapp', 'frontend', 'backend', 'fullstack', 'react', 'node', 'javascript'],
  cloud: ['cloud', 'aws', 'azure', 'gcp', 'google cloud', 'migration', 'infrastructure', 'serverless'],
  mobile: ['mobile', 'app', 'ios', 'android', 'react native', 'flutter', 'smartphone'],
  devops: ['devops', 'cicd', 'ci/cd', 'deployment', 'automation', 'docker', 'kubernetes', 'jenkins'],
  ui_ux: ['ui', 'ux', 'design', 'interface', 'user experience', 'figma', 'wireframe', 'prototype']
};

/**
 * Find best matching response from knowledge base
 * @param {string} userMessage - User's message
 * @returns {string|null} - Matched response or null
 */
export function findBestMatch(userMessage) {
  const normalizedMessage = userMessage.toLowerCase().trim();
  
  // Direct pattern matching (highest priority)
  for (const qa of QA_DATABASE) {
    for (const pattern of qa.patterns) {
      // Use word boundary matching for short patterns to avoid false matches
      // e.g., "hi" shouldn't match "machine" or "this"
      if (pattern.length <= 3) {
        // Short patterns need word boundaries
        const regex = new RegExp(`\\b${pattern}\\b`, 'i');
        if (regex.test(normalizedMessage)) {
          return qa.response;
        }
      } else {
        // Longer patterns can use simple includes
        if (normalizedMessage.includes(pattern)) {
          return qa.response;
        }
      }
    }
  }
  
  // Service-specific queries
  for (const [serviceKey, keywords] of Object.entries(SERVICE_KEYWORDS)) {
    for (const keyword of keywords) {
      if (normalizedMessage.includes(keyword)) {
        const service = SERVICES[serviceKey];
        return `${service.description}\n\nKey features: ${service.features.slice(0, 3).join(', ')}\n\nTechnologies: ${service.technologies.slice(0, 4).join(', ')}\n\n${service.pricing}\n\nWould you like more details or a quote?`;
      }
    }
  }
  
  return null;
}

/**
 * Generate intelligent response
 * @param {string} userMessage - User's message
 * @param {string} context - Optional context
 * @returns {string} - Response message
 */
export function generateKnowledgeBasedResponse(userMessage, context = '') {
  // Try exact/fuzzy match first
  const directMatch = findBestMatch(userMessage);
  if (directMatch) {
    return directMatch;
  }
  
  // Contextual fallback responses
  const message = userMessage.toLowerCase();
  
  // Question words - provide help
  if (message.match(/^(what|how|why|when|where|who|can|do|does|is|are)/)) {
    return 'Great question! I\'m here to help with information about Mastersolis Infotech. We specialize in:\n\n- AI & Machine Learning\n- Web Development\n- Cloud Solutions\n- Mobile Apps\n- DevOps\n- UI/UX Design\n\nCould you be more specific about what you\'d like to know? Or contact us directly at info@mastersolis.com for detailed answers.';
  }
  
  // Project/hire related
  if (message.match(/project|hire|need|want|looking for|build|develop|create/)) {
    return 'Excellent! We\'d love to discuss your project. We offer:\n\n✅ Free consultation\n✅ Detailed project proposal\n✅ Transparent pricing\n✅ Experienced team\n\nPlease share more details about your project by emailing info@mastersolis.com or calling +1 (555) 123-4567. What type of solution are you looking for?';
  }
  
  // Generic helpful response
  return 'Thank you for reaching out! For specific inquiries about our services, pricing, or projects, please:\n\n📧 Email: info@mastersolis.com\n📞 Call: +1 (555) 123-4567\n⏰ Hours: Mon-Fri, 9 AM - 6 PM EST\n\nOr feel free to ask me about our services, portfolio, technologies, or anything else. How can I help you?';
}

export default {
  COMPANY_INFO,
  SERVICES,
  QA_DATABASE,
  findBestMatch,
  generateKnowledgeBasedResponse
};
