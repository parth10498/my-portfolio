export const portfolioData = {
  personal: {
    name: "Parth Chaudhari",
    role: "Laravel Backend Developer",
    subtitle: "REST API Architect & SaaS Systems Engineer",
    experienceYears: "3+",
    email: "chaudhariparth9@gmail.com",
    phone: "9712165616",
    phoneDisplay: "+91 9712165616",
    location: "Bajipura, Gujarat, India",
    workingLocations: "Vadodara & Surat, Gujarat",
    avatar: "/parth_avatar.jpg",
    bio: "Laravel Backend Developer with 3+ years of experience building REST APIs, SaaS platforms, and admin systems using Laravel, PHP, and MySQL. Skilled in role-based access control, payment gateway integration, and query optimization. Leverage AI-assisted development tools (Claude, Google Antigravity) to deliver robust backend features faster.",
    status: "Available for high-impact backend & SaaS engineering opportunities",
    social: {
      linkedin: "https://www.linkedin.com/in/parth-chaudhari-88968a193/",
      instagram: "https://www.instagram.com/jony_chaudhari10/",
      github: "https://github.com/parth-chaudhari" // editable fallback
    }
  },

  stats: [
    { label: "Years Experience", value: "3+", detail: "Backend & REST APIs" },
    { label: "Core Framework", value: "Laravel", detail: "PHP, Livewire & Filament" },
    { label: "Database Tuning", value: "MySQL", detail: "Schema & Query Optimization" },
    { label: "Award Won", value: "2023", detail: "Employee of the Year" }
  ],

  workExperience: [
    {
      id: "kode-creators",
      company: "Kode Creators",
      role: "Laravel Developer",
      location: "Vadodara, Gujarat",
      period: "04/2026 – Present",
      isCurrent: true,
      description: "Spearheading backend architecture for enterprise and healthcare applications with high availability and security requirements.",
      achievements: [
        "Maintained Laravel-based backend applications for healthcare-related projects, focusing on functionality, performance, and reliability.",
        "Used AI-assisted development tools (Claude, Google Antigravity) to accelerate Laravel development, debugging, code optimization, and feature delivery.",
        "Developed and integrated REST APIs and third-party APIs to support application functionality and backend services.",
        "Optimized and refactored Laravel backend code, database queries, and application logic to improve performance, scalability, and maintainability.",
        "Used AI-assisted development and prototyping across multiple programming languages to accelerate feature development, validation, and project delivery."
      ],
      technologies: ["Laravel", "PHP", "REST APIs", "MySQL", "Claude AI", "Google Antigravity", "Healthcare Systems"]
    },
    {
      id: "netizens",
      company: "Netizens Technologies",
      role: "Software Engineer",
      location: "Surat, Gujarat",
      period: "01/2024 – 02/2026",
      isCurrent: false,
      description: "Architected scalable web applications and SaaS backends, designing robust relational databases and integrating diverse payment systems.",
      achievements: [
        "Developed and maintained Laravel-based web applications with high performance standards.",
        "Designed normalized database schemas and aggressively optimized SQL queries for high-throughput traffic.",
        "Integrated third-party APIs and payment gateways with secure transaction workflows.",
        "Contributed to scalable SaaS application development and multi-tenant architectures.",
        "Collaborated seamlessly with frontend teams for contract-first REST API integration."
      ],
      technologies: ["Laravel", "PHP", "MySQL", "Payment Gateways", "SaaS Architecture", "RESTful APIs", "Git"]
    },
    {
      id: "codeverse",
      company: "Codeverse Weenggs Solutions LLP",
      role: "PHP | Laravel Developer",
      location: "Surat, Gujarat",
      period: "05/2022 – 01/2024",
      isCurrent: false,
      description: "Engineered web applications and robust business logic, earning the prestigious Holy Heart Employee of the Year award in 2023.",
      achievements: [
        "Built and maintained mission-critical web applications using Laravel and MySQL.",
        "Ensured high performance, security compliance, and minimal application downtime.",
        "Received the prestigious 'Holy Heart Employee of the Year (2023)' award for exceptional technical contribution and reliability."
      ],
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "MVC Architecture", "Postman"]
    },
    {
      id: "trainee",
      company: "Trainee - PHP & Laravel",
      role: "PHP & Laravel Trainee",
      location: "Surat, Gujarat",
      period: "01/2022 – 05/2022",
      isCurrent: false,
      description: "Foundational immersion into MVC software design patterns, enterprise backend practices, and automated testing.",
      achievements: [
        "Mastered MVC architecture principles and separation of concerns in web application engineering.",
        "Implemented full-stack CRUD applications with clean database normalization and validation rules.",
        "Conducted unit testing, API verification with Postman, and debug workflows."
      ],
      technologies: ["PHP", "Laravel", "MVC", "MySQL", "HTML/CSS", "Testing"]
    }
  ],

  projects: [
    {
      id: "cms-system",
      title: "CMS (Content Management System)",
      category: "Enterprise System",
      shortDescription: "Enterprise internal portal managing employee attendance, optimized database queries, and salary calculation modules.",
      image: "/project_cms.jpg",
      tags: ["Laravel", "MySQL", "Query Optimization", "HR & Payroll", "REST APIs"],
      problem: "Handling large datasets of daily employee attendance and calculating multi-variable payroll components without latency bottlenecks.",
      solution: "Engineered indexed SQL schemas, batch-processing routines for salary disbursements, and streamlined database queries for real-time reporting.",
      features: [
        "Automated employee attendance tracking with leave and overtime policies",
        "Optimized database queries reducing monthly salary calculation runtimes",
        "Role-specific payroll generation with exportable ledger reports",
        "Clean REST endpoints for internal portal integration"
      ],
      architectureHighlights: [
        "Database Indexing & Query Optimization",
        "Batch Processing for Salary Modules",
        "Strict Data Isolation & Integrity"
      ]
    },
    {
      id: "admin-panel",
      title: "Admin Panel Development",
      category: "Security & RBAC",
      shortDescription: "High-security administrative dashboards with granular Role-Based Access Control (RBAC), data security, and audit trails.",
      image: "/project_admin.jpg",
      tags: ["Laravel", "RBAC", "Filament / Livewire", "MySQL", "Data Security"],
      problem: "Multiple departments required restricted access to sensitive enterprise assets while maintaining effortless UI responsiveness.",
      solution: "Implemented an enterprise-grade RBAC permission matrix supporting custom roles, middleware security barriers, and live activity monitoring.",
      features: [
        "Granular permission matrix across roles (Super Admin, Manager, Editor, Analyst, Viewer)",
        "Audit trail logging for all administrative data modifications",
        "Sub-second dashboard loading times with cached aggregate statistics",
        "Token-based API authentication with strict policy gatekeepers"
      ],
      architectureHighlights: [
        "Middleware-level Permission Verification",
        "Security-First Session & Token Management",
        "Modular Admin Components with Filament/Livewire"
      ]
    },
    {
      id: "ecommerce-backend",
      title: "E-Commerce Backend Platform",
      category: "SaaS & FinTech",
      shortDescription: "Scalable backend engine for product and order management, payment gateway integration, and multi-tier user role permissions.",
      image: "/project_ecommerce.jpg",
      tags: ["Laravel", "Payment Gateways", "MySQL", "Orders & Products", "RBAC"],
      problem: "Managing high-concurrency order pipelines, maintaining inventory consistency during flash sales, and handling asynchronous payment gateway webhooks.",
      solution: "Designed ACID-compliant transactional order workflows, integrated Stripe & PayPal webhooks with idempotency checks, and established a scalable multi-user permission model.",
      features: [
        "Product catalog with dynamic variants, stock tracking, and SKU management",
        "End-to-end order processing pipeline (New -> Processing -> Packed -> Shipped)",
        "Resilient payment gateway integrations (Stripe, PayPal) with webhook event verification",
        "Multi-role administrative access for vendors, warehouse staff, and finance auditors"
      ],
      architectureHighlights: [
        "Asynchronous Webhook Ingestion & Idempotency",
        "Database Transactions for Inventory Integrity",
        "Scalable Role-Based Access Control Architecture"
      ]
    },
    {
      id: "dating-backend",
      title: "Dating Application Backend",
      category: "High Throughput & Real-Time",
      shortDescription: "Real-time backend featuring profile handling algorithms, pairing logic, secure push notification dispatch, and ultra-fast queries.",
      image: "/project_dating.jpg",
      tags: ["Laravel", "Matching Algorithm", "WebSockets / Notifications", "MySQL", "Query Optimization"],
      problem: "Matching thousands of active users concurrently while ensuring immediate notification dispatch and zero query lag on profile queries.",
      solution: "Constructed intelligent preference-matching query algorithms, optimized relational indexes, and deployed real-time notification dispatch mechanisms.",
      features: [
        "High-performance profile verification queue and matching algorithms",
        "Real-time push notification system for instant match alerts and interactions",
        "Aggressive database query optimization achieving sub-50ms query response times",
        "Privacy-preserving user data encryption and secure API authentication"
      ],
      architectureHighlights: [
        "Algorithm Latency Optimization (avg < 60ms)",
        "Push Notification & Event Broadcast Infrastructure",
        "Advanced Composite Indexing on Profile Tables"
      ]
    }
  ],

  technicalSkills: {
    languages: [
      { name: "PHP", level: 95, highlight: "Primary Language • OOP • Modern PHP 8.x" },
      { name: "JavaScript", level: 85, highlight: "ES6+ • React • DOM • Async" },
      { name: "Python", level: 75, highlight: "FastAPI • Scripting & Automation" },
      { name: "HTML5 & CSS3", level: 90, highlight: "Responsive Design • Semantic HTML" }
    ],
    frameworks: [
      { name: "Laravel", level: 95, highlight: "Artisan • Eloquent • Routing • Middleware • Queues" },
      { name: "Livewire", level: 85, highlight: "Reactive PHP UI Components without page reloads" },
      { name: "Filament", level: 88, highlight: "Rapid Admin Panels • Custom Resources • Tables" },
      { name: "FastAPI", level: 75, highlight: "High-performance Python asynchronous APIs" },
      { name: "Bootstrap", level: 90, highlight: "Responsive layouts & UI kits" }
    ],
    databases: [
      { name: "MySQL", level: 92, highlight: "Relational Modeling • Normalization • Transactions" },
      { name: "Database Design", level: 90, highlight: "Schema Architecture • Foreign Keys • Data Integrity" },
      { name: "Query Optimization", level: 92, highlight: "EXPLAIN Analysis • Composite Indexes • Slow Query Elimination" }
    ],
    backendConcepts: [
      { name: "RESTful APIs", level: 96, highlight: "Resource routing, JSON standards, HTTP status codes" },
      { name: "Auth & RBAC", level: 94, highlight: "Role-Based Access Control, Sanctum, Policies & Gates" },
      { name: "Payment Gateways", level: 90, highlight: "Stripe, PayPal, Webhooks, Idempotency" },
      { name: "MVC Architecture", level: 95, highlight: "Clean Separation of Concerns, Services & Repositories" }
    ],
    aiAssisted: [
      { name: "Google Antigravity", level: 94, highlight: "Full-agentic coding, architecture design, rapid verification" },
      { name: "Claude AI", level: 92, highlight: "Rapid backend prototyping, code review & refactoring" },
      { name: "AI-Powered Acceleration", level: 95, highlight: "Accelerated feature delivery, test generation & debugging" }
    ],
    toolsAndTesting: [
      { name: "Git / GitHub", level: 90, highlight: "Branching strategies, PR reviews, version control" },
      { name: "Postman & Bruno", level: 94, highlight: "Comprehensive API endpoint testing & documentation" },
      { name: "VS Code & SourceTree", level: 92, highlight: "Developer workflows & visual Git history" },
      { name: "API & UI Testing", level: 88, highlight: "Functional endpoint verification & manual UI validation" }
    ]
  },

  softSkills: [
    "Problem-Solving",
    "Teamwork & Cross-functional Collaboration",
    "Adaptability & Quick Learning",
    "Time Management",
    "Punctuality",
    "Clear Technical Communication"
  ],

  education: [
    {
      degree: "Bachelor of Engineering in Computer Engineering",
      institution: "GEC Gandhinagar GTU (Gujarat Technological University)",
      period: "08/2019 – 05/2022",
      score: "CGPA: 8.1",
      badge: "Degree"
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Diwaliba Polytechnic UTU (UKA TARSADIA University), Mahuva, Gujarat",
      period: "08/2016 – 05/2019",
      score: "CGPA: 8.84",
      badge: "Diploma"
    }
  ],

  awards: [
    {
      title: "Holy Heart Employee of the Year",
      year: "2023",
      organization: "Codeverse Weenggs Solutions LLP",
      description: "Recognized with the top annual honor for exceptional dedication, high performance in Laravel web application delivery, and consistent backend reliability."
    }
  ],

  apiEndpoints: [
    {
      method: "GET",
      endpoint: "/api/v1/developer/parth",
      description: "Returns developer core profile, availability status & current focus",
      response: {
        status: 200,
        developer: {
          name: "Parth Chaudhari",
          role: "Laravel Backend Developer",
          experience: "3+ years",
          location: "Gujarat, India",
          status: "Available for new opportunities",
          primary_stack: ["Laravel", "PHP", "MySQL", "REST APIs"],
          ai_workflow: ["Claude", "Google Antigravity"]
        }
      }
    },
    {
      method: "GET",
      endpoint: "/api/v1/skills/backend",
      description: "Inspect technical competencies & database specialization",
      response: {
        status: 200,
        competencies: {
          backend: ["Laravel", "PHP 8.x", "Livewire", "Filament", "FastAPI"],
          databases: ["MySQL", "Schema Design", "Query Indexing & Optimization"],
          security: ["Role-Based Access Control (RBAC)", "Sanctum Auth", "Payment Gateways"],
          testing_tools: ["Postman", "Bruno", "Git", "VS Code"]
        }
      }
    },
    {
      method: "GET",
      endpoint: "/api/v1/experience/history",
      description: "Retrieves verified employment track record",
      response: {
        status: 200,
        total_companies: 3,
        current_company: "Kode Creators (Laravel Developer, Vadodara)",
        past_companies: [
          "Netizens Technologies (Software Engineer, Surat)",
          "Codeverse Weenggs Solutions LLP (PHP | Laravel Developer, Surat)"
        ],
        notable_award: "Holy Heart Employee of the Year (2023)"
      }
    }
  ]
};
