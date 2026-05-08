export const portfolioData = {
  hero: {
    name: "Sonali Suthar",
    role: "React.js Developer | Frontend Engineer",
    tagline: "Building scalable, production-ready SPAs across EdTech, HealthTech, FinTech & SaaS — with clean architecture, reusable components, and performance-first thinking.",
    location: "Dakor, Gujarat, India",
    email: "sonalisuthar83@gmail.com",
    phone: "+91 7575020910",
    linkedin: "https://www.linkedin.com/in/suthar-sonali-73b106151",
    github: "https://github.com/SONALISUTHAR"
  },

  about: {
    summary: "Experienced React.js Developer with 1.5+ years of hands-on expertise building scalable Single Page Applications using React.js, TypeScript, and Redux Toolkit. Delivered production-grade solutions across EdTech, HealthTech, FinTech, and SaaS domains. Strong foundation in component-based architecture, reusable UI libraries, secure multi-role dashboards with RBAC and JWT, and REST API integration. Experienced in Agile/Scrum workflows, CI/CD pipelines using Docker and Jenkins, and Git-based version control.",
    highlights: [
      "1.5+ years building production-grade React applications",
      "Reduced manual data entry by 40% via REST API automation",
      "Architected 80+ reusable modules across multi-panel systems",
      "Optimized performance via lazy loading and memoization",
      "Led end-to-end development from architecture to deployment"
    ]
  },

  skills: {
    "Frontend": ["React.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    "Frameworks & Libraries": ["Material-UI", "Tailwind CSS", "Bootstrap"],
    "State Management": ["Redux", "Redux Toolkit", "Context API"],
    "API & Integration": ["REST APIs", "Axios", "Django Integration", "Razorpay", "SMTP", "WebSocket"],
    "Auth & Architecture": ["JWT", "RBAC", "SPA", "Component-based Design"],
    "DevOps & Tools": ["Git", "GitHub", "Docker", "Jenkins"],
    "Testing": ["Cypress", "Playwright (Basic)"],
    "Design & Methodology": ["Figma", "Agile", "Scrum"]
  },

  experience: [
    {
      title: "Junior React.js Developer",
      company: "Humbango Consultancy Services LLP",
      period: "June 2024 – Present",
      bullets: [
        "Developed scalable React.js dashboards for internal automation systems, improving workflow visibility and operational efficiency",
        "Integrated REST APIs with Django backend, reducing manual data entry by 40% through automated data flow",
        "Built reusable component libraries using React.js and Bootstrap, improving development speed and consistency across projects",
        "Implemented real-time UI updates using efficient state management and React Hooks",
        "Optimized performance using lazy loading, memoization, and code splitting techniques",
        "Participated in Agile ceremonies including sprint planning, code reviews, and daily standups",
        "Supported CI/CD pipelines using Docker and Jenkins for deployment automation",
        "Contributed to a collaborative knowledge-sharing team culture by proactively helping peers, conducting walkthroughs, and documenting reusable solutions"
      ]
    },
    {
      title: "React.js Developer Intern",
      company: "Simbanic Software Services, Ahmedabad",
      period: "Aug 2023 – Feb 2024",
      bullets: [
        "Developed reusable UI components using React.js and Material-UI",
        "Improved application responsiveness across multiple screen sizes and devices",
        "Fixed UI/UX bugs related to rendering, performance, and user interactions",
        "Collaborated with cross-functional teams to deliver features within deadlines"
      ]
    }
  ],

  projects: [
    {
      name: "Education CRM Platform",
      category: "EdTech",
      tech: ["React 18", "TypeScript", "Redux Toolkit", "Tailwind CSS", "REST APIs", "JWT", "RBAC"],
      description: "A scalable multi-panel CRM with 80+ modules covering admin, university, and public portals for end-to-end student lifecycle management.",
      features: [
        "Student inquiry management, OCR processing, AI chatbot integration",
        "Visa tracking, admissions pipeline, invoicing, and real-time workflows",
        "Secure RBAC with JWT authentication across multi-role panels",
        "Multi-panel architecture: Admin, University, and Public Portal"
      ],
      impact: "Streamlined the entire student admission lifecycle — from inquiry to enrollment — for educational institutions at scale."
    },
    {
      name: "Enterprise ERP System",
      category: "FinTech / SaaS",
      tech: ["React.js", "Redux", "REST APIs", "Django", "Razorpay", "SMTP"],
      description: "Comprehensive ERP platform integrating inventory, sales, payroll, subscriptions, financial reporting, and internal communication.",
      features: [
        "Razorpay payment gateway and subscription management",
        "Internal chat/email communication module",
        "Financial reporting and automated payroll workflows",
        "Optimized conditional rendering for complex data-heavy views"
      ],
      impact: "Automated core business operations, reducing manual overhead and improving operational efficiency across departments."
    },
    {
      name: "HealthTech Dashboard",
      category: "HealthTech",
      tech: ["React.js", "Material-UI", "REST APIs", "JWT"],
      description: "Real-time healthcare management system with patient registration, diagnosis tracking, OPD billing, and prescription management.",
      features: [
        "Patient registration and diagnosis tracking",
        "OPD billing, prescription management, and automated payments",
        "Document generation and real-time data visualization",
        "API-driven architecture with optimized conditional rendering"
      ],
      impact: "Digitized patient management workflows, reducing administrative time and improving care delivery efficiency."
    },
    {
      name: "Project Management Platform",
      category: "SaaS",
      tech: ["React.js", "TypeScript", "Material-UI", "RBAC", "JWT"],
      description: "Role-based project management platform with low-code CRUD builder, modular routing, and granular access control.",
      features: [
        "Low-code CRUD builder for rapid feature development",
        "Granular RBAC access control for multi-level user hierarchy",
        "Modular routing architecture for scalable navigation",
        "Role-based dashboards with real-time project tracking"
      ],
      impact: "Enabled teams to manage projects faster with structured role-based workflows and reduced boilerplate development."
    }
  ],

  achievements: [
    {
      icon: "⚡",
      title: "40% Data Entry Reduction",
      description: "Integrated REST APIs with Django backend to automate data flow, cutting manual data entry by 40% in production systems."
    },
    {
      icon: "🏗️",
      title: "80+ Module Architecture",
      description: "Architected and delivered 80+ reusable modules across a multi-panel Education CRM — from scratch to production."
    },
    {
      icon: "🚀",
      title: "Performance Optimization",
      description: "Optimized frontend performance via lazy loading, useMemo, useCallback, and efficient API-driven conditional rendering."
    },
    {
      icon: "🔐",
      title: "Secure Multi-Role Systems",
      description: "Built secure RBAC + JWT authentication systems across multiple production applications with granular access control."
    },
    {
      icon: "📦",
      title: "Reusable Component Libraries",
      description: "Engineered shared component libraries and custom hooks, reducing redundant code and standardizing UI patterns team-wide."
    },
    {
      icon: "👥",
      title: "Technical Mentorship",
      description: "Mentored junior developers through code reviews, React.js patterns, API integration best practices, and clean coding principles."
    }
  ],

  education: {
    degree: "B.Tech – Information Technology",
    institution: "Madhuben & Bhanubhai Patel Institute of Technology, Anand",
    cgpa: "6.52"
  },

  certifications: ["Java Course – Collabera"]
};
