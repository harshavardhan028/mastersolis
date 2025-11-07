import bcrypt from 'bcrypt';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Service } from '../models/Service.js';
import { Project } from '../models/Project.js';
import { Post } from '../models/Post.js';
import { Testimonial } from '../models/Testimonial.js';
import { Job } from '../models/Job.js';
import { Page } from '../models/Page.js';
import { CaseStudy } from '../models/CaseStudy.js';
import { generateText } from './aiText.js';
import mongoose from 'mongoose';

const seed = async () => {
  try {
    await connectDB();

    console.log('🌱 Seeding database with AI-generated content...\n');
    console.log('⚠️  This requires a valid AI_API_KEY and may take 1-2 minutes.\n');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Service.deleteMany({}),
      Project.deleteMany({}),
      Post.deleteMany({}),
      Testimonial.deleteMany({}),
      Job.deleteMany({}),
      Page.deleteMany({}),
      CaseStudy.deleteMany({}),
    ]);

    // Create admin user
    const passwordHash = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      email: 'admin@mastersolis.com',
      passwordHash,
      name: 'Admin User',
      role: 'admin',
    });
    console.log('✅ Admin user created');
    console.log('   Email: admin@mastersolis.com');
    console.log('   Password: admin123\n');

    // Create services with AI-generated descriptions
    console.log('Generating service descriptions via AI...');
    const serviceData = [
      { name: 'AI & Machine Learning Solutions', tags: ['AI', 'Machine Learning', 'Data Science'] },
      { name: 'Web Development', tags: ['Web', 'React', 'Node.js', 'Cloud'] },
      { name: 'Mobile App Development', tags: ['Mobile', 'iOS', 'Android', 'React Native'] },
      { name: 'Cloud & DevOps', tags: ['Cloud', 'AWS', 'Azure', 'DevOps', 'Kubernetes'] },
      { name: 'Data Analytics', tags: ['Analytics', 'BI', 'Visualization', 'Big Data'] },
    ];
    
    const services = [];
    for (const svc of serviceData) {
      const description = await generateText(
        `Write a professional 2-sentence service description for: ${svc.name}`
      );
      services.push(await Service.create({ ...svc, description }));
    }
    console.log('✅ Services created with AI descriptions');

    // Create projects
    const projects = await Project.insertMany([
      {
        title: 'E-Commerce Platform Modernization',
        description: 'Redesigned and migrated a legacy e-commerce platform to a modern microservices architecture, resulting in 3x performance improvement.',
        tags: ['E-Commerce', 'Microservices', 'React', 'Node.js'],
        images: [],
      },
      {
        title: 'AI-Powered Customer Support',
        description: 'Developed an intelligent chatbot system using NLP and machine learning to handle customer inquiries, reducing support costs by 40%.',
        tags: ['AI', 'NLP', 'Chatbot', 'Python'],
        images: [],
      },
      {
        title: 'Healthcare Data Analytics Dashboard',
        description: 'Built a comprehensive analytics dashboard for a healthcare provider to track patient outcomes and operational efficiency.',
        tags: ['Healthcare', 'Analytics', 'Dashboard', 'Data Visualization'],
        images: [],
      },
      {
        title: 'Mobile Banking Application',
        description: 'Created a secure, user-friendly mobile banking app with biometric authentication and real-time transaction capabilities.',
        tags: ['Mobile', 'FinTech', 'Security', 'React Native'],
        images: [],
      },
    ]);
    console.log('✅ Projects created');

    // Create blog posts with AI-generated summaries and SEO
    console.log('Generating blog post summaries and SEO via AI...');
    const postData = [
      {
        title: 'The Future of AI in Business Automation',
        content: `Artificial Intelligence is revolutionizing how businesses operate. From automating repetitive tasks to making data-driven decisions, AI is becoming an essential tool for competitive advantage.

In this article, we explore the key trends in AI adoption, including machine learning models that can predict customer behavior, natural language processing for improved customer service, and computer vision for quality control in manufacturing.

Organizations that embrace AI early will find themselves ahead of the curve, able to serve customers better and operate more efficiently. The key is to start small, measure results, and scale what works.`,
        tags: ['AI', 'Automation', 'Business'],
      },
      {
        title: 'Building Scalable Cloud Infrastructure',
        content: `Cloud infrastructure has become the backbone of modern applications. But building for scale from day one requires careful planning and architecture decisions.

Key considerations include choosing the right cloud provider, designing for high availability, implementing auto-scaling, and ensuring security at every layer. Container orchestration with Kubernetes has become a standard for deploying and managing applications at scale.

We recommend a multi-zone deployment strategy, comprehensive monitoring, and infrastructure-as-code practices to ensure your cloud infrastructure can grow with your business.`,
        tags: ['Cloud', 'DevOps', 'Infrastructure', 'Scalability'],
      },
      {
        title: 'UX Design Principles for Modern Web Applications',
        content: `User experience can make or break a web application. In today's competitive landscape, users expect intuitive, fast, and beautiful interfaces.

Core UX principles include consistency in design, clear navigation, responsive layouts, and accessible interfaces. Performance is also a critical UX factor - pages should load in under 3 seconds, and interactions should feel instant.

We emphasize user research, iterative design, and continuous testing to ensure applications meet real user needs. Tools like heatmaps, session recordings, and A/B testing help validate design decisions.`,
        tags: ['UX', 'Design', 'Web Development', 'User Research'],
      },
    ];
    
    const posts = [];
    for (const post of postData) {
      const aiSummary = await generateText(
        `Summarize this blog post in 1-2 sentences: ${post.content.substring(0, 300)}`
      );
      const seoDescription = await generateText(
        `Generate a meta description for blog post titled "${post.title}"`
      );
      
      posts.push(await Post.create({
        ...post,
        aiSummary,
        seo: {
          title: post.title,
          description: seoDescription,
        },
      }));
    }
    console.log('✅ Blog posts created with AI summaries and SEO');

    // Create testimonials with AI rephrasing
    console.log('Generating testimonials via AI...');
    const testimonialData = [
      {
        name: 'Sarah Johnson',
        role: 'CTO, TechVision Inc',
        rawText: 'transformed our dev process, cloud expertise, 80% faster deploys',
        source: 'LinkedIn',
      },
      {
        name: 'Michael Chen',
        role: 'Product Manager, InnovateCorp',
        rawText: 'delivered mobile app early, on budget, great attention to detail',
        source: 'Google Reviews',
      },
      {
        name: 'Emily Rodriguez',
        role: 'CEO, DataFlow Systems',
        rawText: 'AI analytics platform game-changer, technical excellence and business insight',
        source: 'Clutch',
      },
    ];
    
    const testimonials = [];
    for (const t of testimonialData) {
      const text = await generateText(
        `Rephrase this testimonial professionally: "${t.rawText}" - Make it sound authentic and positive.`
      );
      testimonials.push(await Testimonial.create({ ...t, text, rawText: undefined }));
    }
    console.log('✅ Testimonials created with AI rephrasing');

    // Create jobs
    const jobs = await Job.insertMany([
      {
        title: 'Senior Full-Stack Developer',
        dept: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        requirements: [
          '5+ years of professional software development experience',
          'Strong proficiency in React and Node.js',
          'Experience with cloud platforms (AWS/Azure/GCP)',
          'Excellent problem-solving and communication skills',
        ],
        skills: ['javascript', 'react', 'nodejs', 'aws', 'mongodb', 'docker'],
        status: 'active',
      },
      {
        title: 'Machine Learning Engineer',
        dept: 'AI & Data Science',
        location: 'Hybrid',
        type: 'Full-time',
        requirements: [
          '3+ years of experience in ML/AI development',
          'Strong Python skills and experience with TensorFlow or PyTorch',
          'Understanding of ML algorithms and statistical methods',
          'Experience deploying ML models to production',
        ],
        skills: ['python', 'machine learning', 'tensorflow', 'pytorch', 'data analysis'],
        status: 'active',
      },
      {
        title: 'UI/UX Designer',
        dept: 'Design',
        location: 'Remote',
        type: 'Full-time',
        requirements: [
          '3+ years of UI/UX design experience',
          'Proficiency in Figma and design systems',
          'Portfolio demonstrating modern web/mobile designs',
          'Understanding of accessibility and responsive design',
        ],
        skills: ['figma', 'ui design', 'ux design', 'prototyping', 'user research'],
        status: 'active',
      },
      {
        title: 'DevOps Engineer Intern',
        dept: 'Operations',
        location: 'Remote',
        type: 'Intern',
        requirements: [
          'Currently pursuing degree in Computer Science or related field',
          'Basic understanding of Linux and cloud platforms',
          'Familiarity with Docker and CI/CD concepts',
          'Eager to learn and contribute to team projects',
        ],
        skills: ['linux', 'docker', 'git', 'aws'],
        status: 'active',
      },
    ]);
    console.log('✅ Jobs created');

    // Create pages
    const pages = await Page.insertMany([
      {
        slug: 'about',
        title: 'About Us',
        blocks: [
          {
            type: 'hero',
            content: {
              title: 'About Mastersolis Infotech',
              subtitle: 'Transforming Ideas into Digital Excellence',
            },
            order: 1,
          },
          {
            type: 'text',
            content: {
              heading: 'Our Mission',
              body: 'To empower businesses with cutting-edge technology solutions that drive innovation and growth.',
            },
            order: 2,
          },
          {
            type: 'text',
            content: {
              heading: 'Our Vision',
              body: 'To be the most trusted technology partner for companies looking to transform their digital presence.',
            },
            order: 3,
          },
          {
            type: 'text',
            content: {
              heading: 'Our Values',
              body: 'Excellence, Innovation, Integrity, and Customer Success guide everything we do.',
            },
            order: 4,
          },
        ],
      },
    ]);
    console.log('✅ Pages created');

    // Create case studies with AI-generated summaries
    console.log('Generating case study summaries via AI...');
    const caseStudyData = [
      {
        title: 'Enterprise Cloud Migration Success',
        body: `Our client, a Fortune 500 financial services company, needed to migrate their legacy on-premise infrastructure to the cloud while maintaining security compliance and zero downtime.

**Challenge**: 15+ years of legacy systems, strict regulatory requirements, complex data dependencies.

**Solution**: We designed a phased migration approach using AWS, implemented Infrastructure-as-Code with Terraform, and created automated deployment pipelines.

**Results**:
- Zero downtime migration
- 60% reduction in infrastructure costs
- 5x faster deployment cycles
- Enhanced security and compliance posture

The project was completed 2 weeks ahead of schedule and within budget.`,
        assets: [],
      },
    ];
    
    const caseStudies = [];
    for (const cs of caseStudyData) {
      const aiSummary = await generateText(
        `Generate a brief executive summary for this case study: ${cs.body.substring(0, 400)}`
      );
      caseStudies.push(await CaseStudy.create({ ...cs, aiSummary }));
    }
    console.log('✅ Case studies created with AI summaries');

    console.log('\n✨ Seeding completed successfully!\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seed();
