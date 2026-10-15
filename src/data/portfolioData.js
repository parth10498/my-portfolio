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
      telegram: "https://t.me/chaudhari_parth104",
      telegramUsername: "@chaudhari_parth104",
      whatsapp: "https://wa.me/919712165616?text=Hi%20Parth,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
      whatsappDisplay: "+91 9712165616",
      github: "https://github.com/parth-chaudhari"
    }
  },

  stats: [
    { label: "Years Experience", value: "3+", detail: "Backend & REST APIs" },
    { label: "Core Framework", value: "Laravel", detail: "PHP, Livewire & Filament" },
    { label: "Database Tuning", value: "MySQL", detail: "Schema & Query Optimization" },
    { label: "Production Delivery", value: "SaaS", detail: "REST APIs & Dashboards" }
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
        "Integrated third-party APIs and payment gateways (Razorpay, Stripe, Pine Labs, and IAP recurring payments) with secure transaction and webhook workflows.",
        "Contributed to scalable SaaS application development and multi-tenant architectures.",
        "Collaborated seamlessly with frontend teams for contract-first REST API integration."
      ],
      technologies: ["Laravel", "PHP", "MySQL", "Razorpay", "Stripe", "Pine Labs", "IAP Purchases", "SaaS Architecture", "RESTful APIs", "Git"]
    },
    {
      id: "codeverse",
      company: "Codeverse Weenggs Solutions LLP",
      role: "PHP | Laravel Developer",
      location: "Surat, Gujarat",
      period: "05/2022 – 01/2024",
      isCurrent: false,
      description: "Engineered robust web applications, internal business logic, database migrations, and REST APIs using Laravel and MySQL.",
      achievements: [
        "Built and maintained core web applications using Laravel, PHP, and MySQL with high reliability.",
        "Optimized database schemas, indexing, and backend business logic for enterprise client portals.",
        "Ensured strict security compliance, role authentication, and minimal application downtime.",
        "Collaborated with cross-functional teams to deliver scalable features and integrated third-party services."
      ],
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "MVC Architecture", "Postman", "REST APIs"]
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

  aiAdaptability: {
    title: "Can Work With Any Tech Stack Using AI",
    subtitle: "Core Laravel & PHP expertise with AI-accelerated adaptability across any language or framework.",
    description: "Beyond my strong 3+ years foundation in Laravel, PHP, and MySQL, I actively use AI-assisted engineering tools (Claude, Google Antigravity) to rapidly adapt, prototype, and ship code in ANY technology stack or programming language (Python, FastAPI, Node.js, Flutter/Dart backend, Go, etc.). AI enables me to research faster, write clean idiomatic code in unfamiliar stacks, accelerate debugging, and deliver features with high velocity.",
    capabilities: [
      "Rapidly learn and build in any new programming language or framework",
      "Accelerated prototyping, testing, and debugging using Claude & Google Antigravity",
      "Fast API design and database modeling across multiple stacks",
      "Seamless cross-technology feature delivery without compromising quality"
    ]
  },

  projects: [
    {
      id: "cms-system",
      title: "CMS (Content Management System)",
      category: "Enterprise System",
      shortDescription: "Managed employee attendance, optimized database queries, and implemented salary calculation modules.",
      image: "/project_cms.jpg",
      tags: ["Laravel", "MySQL", "Query Optimization", "Salary Modules", "Attendance System"],
      whatIDid: [
        "Managed employee attendance tracking workflows",
        "Optimized database queries for faster reporting and data retrieval",
        "Handled monthly salary and payroll modules"
      ],
      problem: "Handling high volumes of attendance records and calculating complex monthly salaries without database slowdowns.",
      solution: "Normalized attendance tables, added targeted MySQL indexes, and streamlined salary calculation logic.",
      architectureHighlights: [
        "Database Query Optimization",
        "Salary & Payroll Modules",
        "Employee Attendance Tracking"
      ]
    },
    {
      id: "admin-panel",
      title: "Admin Panel Development",
      category: "Security & RBAC",
      shortDescription: "Developed secure dashboards with role-based access control, focusing on high performance and data security.",
      image: "/project_admin.jpg",
      tags: ["Laravel", "RBAC", "MySQL", "Filament / Livewire", "Data Security"],
      whatIDid: [
        "Developed administrative dashboards with role-based access control (RBAC)",
        "Focused on high application performance and strict data security",
        "Created protected views and granular permission gates for different roles"
      ],
      problem: "Securing sensitive business data while giving different internal teams access to only their relevant modules.",
      solution: "Engineered a robust role-based access control hierarchy with Laravel policies, secure middleware, and optimized dashboard queries.",
      architectureHighlights: [
        "Role-Based Access Control (RBAC)",
        "Data Security & Protection",
        "High Performance Dashboards"
      ]
    },
    {
      id: "ecommerce-backend",
      title: "E-Commerce Backend",
      category: "SaaS & FinTech",
      shortDescription: "Developed backend features and admin panel for product and order management, integrated payment gateways (Razorpay, Stripe, Pine Labs), and architected role-based permissions.",
      image: "/project_ecommerce.jpg",
      tags: ["Laravel", "Razorpay", "Stripe", "Pine Labs", "MySQL", "Order Management"],
      whatIDid: [
        "Developed backend features and admin panel for product and order management",
        "Integrated payment gateways including Razorpay, Stripe, and Pine Labs with secure webhook verification",
        "Architected a scalable role-based permission system supporting multiple user roles and access levels"
      ],
      problem: "Coordinating multi-tier user permissions, order statuses, and reliable payment transaction processing.",
      solution: "Built unified order lifecycle services, integrated webhook payment processors with verification, and architected multi-level permissions.",
      architectureHighlights: [
        "Payment Gateways (Razorpay, Stripe, Pine Labs)",
        "Product & Order Management",
        "Multi-Tier Role Permissions"
      ]
    },
    {
      id: "dating-backend",
      title: "Dating Application Backend",
      category: "High Throughput & Real-Time",
      shortDescription: "Developed profile handling, match logic, recurring payments in IAP purchase subscriptions, and secure notification systems.",
      image: "/project_dating.jpg",
      tags: ["Laravel", "IAP Recurring Payments", "Match Logic", "Notifications", "MySQL"],
      whatIDid: [
        "Developed user profile handling and verification logic",
        "Engineered intelligent user matching algorithms",
        "Integrated recurring payments in In-App Purchase (IAP) with subscription receipt validation",
        "Implemented secure notification systems and optimized database queries for improved performance"
      ],
      problem: "Delivering instantaneous matchmaking calculations, seamless IAP recurring renewals, and low database latency.",
      solution: "Implemented efficient relational indexing, streamlined match queries, and built lightweight notification dispatch triggers with subscription verification.",
      architectureHighlights: [
        "IAP Recurring Payments & Subscriptions",
        "Profile Handling & Match Logic",
        "Database Query Optimization"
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
      { name: "Payment Gateways & IAP", level: 94, highlight: "Razorpay, Stripe, Pine Labs, Recurring Payments in IAP Purchase, Webhooks" },
      { name: "MVC Architecture", level: 95, highlight: "Clean Separation of Concerns, Services & Repositories" }
    ],
    aiAssisted: [
      { name: "Google Antigravity", level: 94, highlight: "Full-agentic coding, architecture design, rapid verification" },
      { name: "Claude AI", level: 92, highlight: "Rapid backend prototyping, code review & refactoring" },
      { name: "AI-Powered Acceleration", level: 95, highlight: "Accelerated feature delivery, test generation & debugging" }
    ],
    toolsAndTesting: [
      { name: "Google Stitch (UI/UX)", level: 92, highlight: "AI-driven UI/UX design, rapid prototyping, and screen generation" },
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

  awards: [],

  enduranceAndHobbies: {
    title: "Beyond Code: Endurance & Sports",
    subtitle: "High-discipline long-distance running, century cycling, and active outdoor pursuits.",
    ultimateGoal: {
      title: "Ironman Triathlon",
      tagline: "The Ultimate Goal",
      breakdown: "3.8 km Swim • 180 km Cycling • 42.2 km Marathon Run",
      status: "In Progress"
    },
    runningMilestones: [
      { distance: "5 KM", label: "5K Run", status: "completed" },
      { distance: "10 KM", label: "10K Run", status: "completed" },
      { distance: "15 KM", label: "15K Run", status: "completed" },
      { distance: "21 KM", label: "Half Marathon", status: "completed" },
      { distance: "42 KM", label: "Full Marathon", status: "in-progress" }
    ],
    cyclingMilestones: [
      { distance: "50 KM", label: "50K Ride", status: "completed" },
      { distance: "100 KM", label: "100K Century Ride", status: "completed" }
    ],
    sportsAndActivities: [
      { name: "Trekking", tag: "Trails & Summits" },
      { name: "Football", tag: "Team Play" },
      { name: "Badminton", tag: "Racket Sport" },
      { name: "Nightouts & Camping", tag: "Stargazing & Outdoors" }
    ]
  },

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
      description: "Inspect technical competencies & database architecture",
      response: {
        status: 200,
        competencies: {
          backend: ["Laravel", "PHP 8.x", "Livewire", "Filament", "FastAPI"],
          databases: ["MySQL", "Schema Design", "Query Indexing & Optimization"],
          security: ["Role-Based Access Control (RBAC)", "Sanctum Auth", "Payment Gateways (Razorpay, Stripe, Pine Labs, IAP)"],
          testing_tools: ["Google Stitch (UI/UX)", "Postman", "Bruno", "Git", "VS Code"]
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
        ]
      }
    }
  ]
};
