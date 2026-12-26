
const en = {
  site: {
    title: "Sergey Sidorov | AI Automation Specialist",
    description:
      "AI Automation Specialist combining business operations experience with AI and automation technologies.",
  },

  navigation: {
    home: "Home",
    projects: "Projects",
    whatIDo: "What I Do",
    contact: "Contact",
    ariaLabel: "Main navigation",
    homeAriaLabel: "Home",
  },

  theme: {
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
  },

  footer: {
    copyright: "All rights reserved.",
    telegram: "Telegram",
    email: "Email",
  },

  home: {
    hero: {
      eyebrow: "AI AUTOMATION SPECIALIST",
      title: "Turning Business Processes into Intelligent Automated Systems",
      description:
        "I combine 20+ years of business operations experience with AI and automation technologies to design practical solutions that streamline workflows, reduce manual work, and deliver measurable business value.",
      projectsButton: "Explore Projects",
      contactButton: "Contact Me",
      imageAlt: "Sergey Sidorov — AI Automation Specialist",
    },

    expertise: {
      eyebrow: "WHAT I DO",
      title: "Business Thinking. AI Technology. Practical Results.",
      items: [
        {
          title: "Business Process Automation",
          description:
            "Designing workflows that reduce repetitive tasks and improve operational efficiency.",
        },
        {
          title: "AI Agents & Integrations",
          description:
            "Building AI-powered assistants and connecting business systems through APIs.",
        },
        {
          title: "Process Analysis",
          description:
            "Turning business requirements into clear technical solutions and measurable outcomes.",
        },
      ],
    },

    projects: {
      eyebrow: "SELECTED WORK",
      title: "Featured Projects",
      description:
        "Practical automation solutions focused on real business challenges.",
      items: [
        {
          number: "01",
          title: "AI-powered Call Quality Analysis",
          href: "/projects/call-quality-analysis/",
          category: "AI & Speech Analytics",
          description:
            "An automated call quality monitoring system that transcribes customer conversations, analyzes service interactions using AI, identifies potential service issues and stores structured results for management review.",
          technologies: "n8n · AssemblyAI · OpenRouter · Data Tables",
          status: "In development",
        },
        {
          number: "02",
          title: "Landing Page Lead Capture & CRM Automation",
          href: "/projects/lead-capture-automation/",
          category: "Business Process Automation",
          description:
            "An automated lead management workflow that captures Wix form submissions, validates and normalizes contact data, detects duplicates, synchronizes lead records with Zoho CRM and Google Sheets, sends customer email confirmations and notifies managers via Telegram.",
          technologies: "n8n · Wix · Zoho CRM · Google Sheets · Gmail · Telegram",
          status: "Completed",
        },
        {
          number: "03",
          title: "AI Lead Qualification Bot",
          href: "/projects/ai-lead-qualification/",
          category: "AI Agents",
          description:
            "An AI-powered Telegram bot that collects and structures lead information through guided conversations, analyzes customer requirements, classifies leads by priority and automatically notifies managers about high-potential prospects.",
          technologies: "n8n · Telegram · OpenRouter · Data Tables",
          status: "Prototype",
        },
        {
          number: "04",
          title: "Telegram Content Generator",
          href: "/projects/telegram-content-generator/",
          category: "Generative AI",
          description:
            "An AI-powered Telegram content assistant that generates social media posts and images from user prompts, analyzes uploaded photos, supports iterative content editing and image regeneration, and provides a preview before publication.",
          technologies: "n8n · AI Content Generation · Image Generation · Telegram",
          status: "Functional Prototype",
        },
        {
          number: "05",
          title: "Krok — AI Lead Qualification & Email Segmentation Funnel",
          href: "/projects/krok/",
          category: "AI & Business Process Automation",
          description:
            "An integrated automation system that uses AI to qualify incoming leads, processes customer records in Zoho CRM, synchronizes profiles with Klaviyo, and generates daily manager reports.",
          technologies: "n8n · OpenAI · OpenRouter · Zoho CRM · Klaviyo · Telegram",
          status: "Functional Prototype",
        },
      ],
    },

    background: {
      eyebrow: "PROFESSIONAL BACKGROUND",
      title: "Experience Behind the Technology",
      subtitle: "20+ Years of Business Operations Experience",
      paragraphs: [
        "Before focusing on AI and automation, I spent over two decades working with business operations, process management and operational improvement.",
        "My professional experience includes managing large branch networks in the consumer finance sector, coordinating cross-functional initiatives and translating business objectives into practical operational solutions.",
        "I led the end-to-end development and implementation of a customer loyalty program across the Blago pawnshop network in Ukraine and Russia — from the initial concept and business process design to operational launch.",
        "I also managed a project to establish and coordinate operational cooperation between a pawnshop business and an existing external call center. My role focused on organizing interaction between the two businesses, defining processes and coordinating their implementation.",
        "In addition, my experience includes customer experience improvement, business process documentation and preparing technical requirements for IT teams.",
        "Today, I combine this operational background with AI and automation technologies to build solutions that address real business challenges.",
      ],
      approachLabel: "My approach:",
      approach:
        "Understand the business process first. Identify where value can be created. Then choose the right technology.",
      areasTitle: "Areas of Experience",
      areas: [
        "Business Operations Management",
        "Large-Scale Branch Network Management",
        "Business Process Design & Optimization",
        "Customer Loyalty Programs",
        "External Call Center Integration & Coordination",
        "Customer Experience Improvement",
        "Technical Requirements & IT Coordination",
      ],
    },

    contact: {
      eyebrow: "GET IN TOUCH",
      title: "Let's Connect",
      description:
        "Have a business process you'd like to improve or automate? Let's discuss how AI and automation can help.",
      telegramButton: "Contact via Telegram",
      emailButton: "Send Email",
    },
  },
};

export default en;