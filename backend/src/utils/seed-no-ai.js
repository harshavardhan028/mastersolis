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
import mongoose from 'mongoose';

const seed = async () => {
  try {
    await connectDB();

    console.log('🌱 Seeding database with pre-written content...\n');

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

    // Create services with descriptions
    const services = await Service.insertMany([
      {
        name: 'AI & Machine Learning Solutions',
        description: 'Transform your business with cutting-edge AI and machine learning solutions. We develop custom models for predictive analytics, natural language processing, computer vision, and intelligent automation tailored to your specific needs.',
        tags: ['AI', 'Machine Learning', 'Data Science'],
      },
      {
        name: 'Web Development',
        description: 'Build modern, responsive web applications with the latest technologies. Our team specializes in React, Node.js, and cloud-native architectures to deliver scalable and performant solutions.',
        tags: ['Web', 'React', 'Node.js', 'Cloud'],
      },
      {
        name: 'Mobile App Development',
        description: 'Create stunning native and cross-platform mobile applications for iOS and Android. We deliver seamless user experiences with optimal performance and beautiful designs.',
        tags: ['Mobile', 'iOS', 'Android', 'React Native'],
      },
      {
        name: 'Cloud & DevOps',
        description: 'Accelerate your delivery with cloud infrastructure design, migration services, and DevOps automation. We help reduce operational costs while improving reliability and deployment speed.',
        tags: ['Cloud', 'AWS', 'Azure', 'DevOps', 'Kubernetes'],
      },
      {
        name: 'Data Analytics',
        description: 'Turn your data into actionable insights with advanced analytics, visualization dashboards, and business intelligence solutions. Make data-driven decisions with confidence.',
        tags: ['Analytics', 'BI', 'Visualization', 'Big Data'],
      },
    ]);
    console.log('✅ Services created');

    // Create projects
    const projects = await Project.insertMany([
      {
        title: 'E-Commerce Platform Modernization',
        description: 'Redesigned and migrated a legacy e-commerce platform to a modern microservices architecture, resulting in 3x performance improvement and enhanced user experience.',
        tags: ['E-Commerce', 'Microservices', 'React', 'Node.js'],
        images: [],
      },
      {
        title: 'AI-Powered Customer Support',
        description: 'Developed an intelligent chatbot system using NLP and machine learning to handle customer inquiries automatically, reducing support costs by 40% while improving response times.',
        tags: ['AI', 'NLP', 'Chatbot', 'Python'],
        images: [],
      },
      {
        title: 'Healthcare Data Analytics Dashboard',
        description: 'Built a comprehensive analytics dashboard for a healthcare provider to track patient outcomes, operational efficiency, and key performance indicators in real-time.',
        tags: ['Healthcare', 'Analytics', 'Dashboard', 'Data Visualization'],
        images: [],
      },
      {
        title: 'Mobile Banking Application',
        description: 'Created a secure, user-friendly mobile banking app with biometric authentication, real-time transactions, and comprehensive financial management features.',
        tags: ['Mobile', 'FinTech', 'Security', 'React Native'],
        images: [],
      },
    ]);
    console.log('✅ Projects created');

    // Create blog posts with summaries and SEO
    const posts = await Post.insertMany([
      {
        title: 'The Future of AI in Business Automation',
        content: `Artificial Intelligence is revolutionizing how businesses operate. From automating repetitive tasks to making data-driven decisions, AI is becoming an essential tool for competitive advantage.

In this article, we explore the key trends in AI adoption, including machine learning models that can predict customer behavior, natural language processing for improved customer service, and computer vision for quality control in manufacturing.

Organizations that embrace AI early will find themselves ahead of the curve, able to serve customers better and operate more efficiently. The key is to start small, measure results, and scale what works.`,
        tags: ['AI', 'Automation', 'Business'],
        aiSummary: 'Explore how artificial intelligence is transforming business automation through machine learning, NLP, and computer vision, and learn why early adoption is crucial for competitive advantage.',
        seo: {
          title: 'AI in Business Automation: Future Trends and Benefits',
          description: 'Discover how artificial intelligence is revolutionizing business automation and learn about the key trends shaping the future of work.',
        },
      },
      {
        title: 'Building Scalable Cloud Infrastructure',
        content: `Cloud infrastructure has become the backbone of modern applications. But building for scale from day one requires careful planning and architecture decisions.

Key considerations include choosing the right cloud provider, designing for high availability, implementing auto-scaling, and ensuring security at every layer. Container orchestration with Kubernetes has become a standard for deploying and managing applications at scale.

We recommend a multi-zone deployment strategy, comprehensive monitoring, and infrastructure-as-code practices to ensure your cloud infrastructure can grow with your business.`,
        tags: ['Cloud', 'DevOps', 'Infrastructure', 'Scalability'],
        aiSummary: 'Learn essential strategies for building scalable cloud infrastructure including provider selection, high availability design, auto-scaling implementation, and security best practices.',
        seo: {
          title: 'How to Build Scalable Cloud Infrastructure - Best Practices',
          description: 'Expert guide to designing and implementing scalable cloud infrastructure for modern applications with proven strategies and tools.',
        },
      },
      {
        title: 'UX Design Principles for Modern Web Applications',
        content: `User experience can make or break a web application. In today's competitive landscape, users expect intuitive, fast, and beautiful interfaces.

Core UX principles include consistency in design, clear navigation, responsive layouts, and accessible interfaces. Performance is also a critical UX factor - pages should load in under 3 seconds, and interactions should feel instant.

We emphasize user research, iterative design, and continuous testing to ensure applications meet real user needs. Tools like heatmaps, session recordings, and A/B testing help validate design decisions.`,
        tags: ['UX', 'Design', 'Web Development', 'User Research'],
        aiSummary: 'Master essential UX design principles for web applications including consistency, performance, accessibility, and the importance of user research and continuous testing.',
        seo: {
          title: 'Modern Web App UX Design: Essential Principles and Practices',
          description: 'Learn the core principles of UX design for creating intuitive, engaging, and high-performing web applications.',
        },
      },
    ]);
    console.log('✅ Blog posts created');

    // Create testimonials
    const testimonials = await Testimonial.insertMany([
      {
        name: 'Sarah Johnson',
        role: 'CTO, TechVision Inc',
        text: 'Mastersolis completely transformed our development workflow. Their expertise in cloud architecture and DevOps helped us reduce deployment time by 80%. The team delivered exceptional results and provided invaluable guidance throughout the process.',
        source: 'LinkedIn',
      },
      {
        name: 'Michael Chen',
        role: 'Product Manager, InnovateCorp',
        text: 'Working with Mastersolis was a fantastic experience. They delivered our mobile app ahead of schedule and within budget. Their attention to detail, technical expertise, and commitment to quality exceeded our expectations.',
        source: 'Google Reviews',
      },
      {
        name: 'Emily Rodriguez',
        role: 'CEO, DataFlow Systems',
        text: 'The AI-powered analytics platform that Mastersolis built for us was a complete game-changer. They demonstrated both exceptional technical skills and deep business understanding, resulting in a solution that truly drives value.',
        source: 'Clutch',
      },
    ]);
    console.log('✅ Testimonials created');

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
        dept: 'AI Research',
        location: 'Hybrid',
        type: 'Full-time',
        requirements: [
          '3+ years of ML/AI experience',
          'Strong Python and TensorFlow/PyTorch skills',
          'Experience with NLP or Computer Vision',
          'MS or PhD in Computer Science preferred',
        ],
        skills: ['python', 'tensorflow', 'pytorch', 'ml', 'nlp', 'ai'],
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

    // Create case studies
    const caseStudies = await CaseStudy.insertMany([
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
        aiSummary: 'Successfully migrated Fortune 500 financial services company to AWS cloud infrastructure with zero downtime, achieving 60% cost reduction and 5x faster deployments while maintaining strict security compliance.',
      },
    ]);
    console.log('✅ Case studies created');

    console.log('\n✨ Seeding completed successfully!\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seed();
