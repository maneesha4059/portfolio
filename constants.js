// Portfolio Configuration Constants
const PORTFOLIO_CONFIG = {
    // Personal Information
    PERSONAL_INFO: {
        name: "Maneesha",
        title: "Java Full Stack Developer Intern",
        email: "maneeshamule6161@gmail.com",
        phone: "+91 9390396161",
        location: "India",
        bio: "My name is Maneesha. I have recently completed my B.Tech and I am skilled as a Java Full Stack Developer Intern. I am passionate about building efficient web applications and continuously improving my technical expertise.",
        resumeFile: "MULE_RESUME.pdf"
    },

    // Social Media Links
    SOCIAL_LINKS: [
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/maneesha-mule",
            icon: "fab fa-linkedin",
            color: "#0077b5"
        },
        {
            name: "GitHub",
            url: "http://github.com",
            icon: "fab fa-github",
            color: "#333"
        },
        {
            name: "Email",
            url: "mailto:maneeshamule6161@gmail.com",
            icon: "fas fa-envelope",
            color: "#ea4335"
        }
    ],

    // Navigation Menu Items
    NAVIGATION: [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Skills", href: "#skills" },
        { name: "Contact", href: "#contact" }
    ],

    // Typing Animation Text
    TYPING_TEXTS: [
        "Building scalable applications",
        "Creating efficient solutions",
        "Developing with passion",
        "Learning new technologies",
        "Solving complex problems"
    ],

    // Projects Data
    PROJECTS: [
        {
            id: 1,
            title: "CHILD SECURE: Wearable Smart System For Continuous Monitoring And Emergency Alerts",
            description: "A wearable smart system designed for continuous monitoring of children's safety and providing instant emergency alerts to parents/guardians. The system ensures real-time tracking, health monitoring, and quick communication during critical situations.",
            image: "https://psiborg.in/wp-content/uploads/2024/05/Kids-Tracking.webp",
            technologies: ["IoT", "Embedded C", "Spring Boot", "Firebase", "REST APIs"],
            links: {
                live: "#",
                github: "#",
                demo: "#"
            },
            featured: true,
            category: "IoT"
        },
        {
            id: 2,
            title: "AI Portfolio",
            description: "An AI-powered portfolio website that showcases projects, skills, and experience with interactive features. It integrates intelligent recommendations and chatbot-based interaction to make the portfolio more engaging and user-friendly.",
            image: "https://assets-global.website-files.com/62f39fc337dc73530863785a/652d2b37e3e8f973373ccd2b_c.png",
            technologies: ["HTML", "CSS", "JavaScript", "Spring Boot", "MySQL"],
            links: {
                live: "#",
                github: "#",
                demo: "#"
            },
            featured: true,
            category: "Web Development"
        }
    ],

    // Experience Data (Jobs + Education)
    EXPERIENCE: [
        {
            id: 1,
            type: "education",
            title: "B.tech Electronic And Communication Engineering",
            organization: "Prakasam Engineering College",
            location: "India",
            period: {
                start: "2021",
                end: "2025",
                current: false
            },
            description: "Completed Bachelor of Technology in Electronics and Communication Engineering. Gained strong foundation in engineering principles, programming concepts, and technical problem-solving skills.",
            highlights: [
                "Specialized in Electronics and Communication Engineering",
                "Strong foundation in programming and software development",
                "Project-based learning with real-world applications",
                "Technical communication and teamwork skills",
                "Academic excellence with consistent performance"
            ],
            icon: "fas fa-graduation-cap"
        },
        {
            id: 2,
            type: "experience",
            title: "Java Full Stack Developer Intern",
            organization: "Tap Academy",
            location: "Bangalore, India",
            period: {
                start: "2025",
                end: "Present",
                current: true
            },
            description: "Currently undergoing comprehensive training in Java Full Stack Development at Tap Academy. Learning advanced concepts in Spring Boot, microservices, database management, and modern web development practices.",
            highlights: [
                "Advanced Java programming and Spring Boot framework",
                "Microservices architecture and REST API development",
                "Database design and management with MySQL",
                "Frontend development with modern JavaScript frameworks",
                "Industry best practices and professional development methodologies"
            ],
            icon: "fas fa-code"
        }
    ],

    // Skills Data with Icons
    SKILLS: [
        {
            category: "Programming Languages",
            items: [
                {
                    name: "Java",
                    icon: "fab fa-java",
                    level: 90,
                    color: "#f89820"
                },
                {
                    name: "JavaScript",
                    icon: "fab fa-js-square",
                    level: 85,
                    color: "#f7df1e"
                }
            ]
        },
        {
            category: "Web Technologies",
            items: [
                {
                    name: "HTML5",
                    icon: "fab fa-html5",
                    level: 95,
                    color: "#e34f26"
                },
                {
                    name: "CSS3",
                    icon: "fab fa-css3-alt",
                    level: 90,
                    color: "#1572b6"
                }
            ]
        },
        {
            category: "Frameworks & Libraries",
            items: [
                {
                    name: "Spring Boot",
                    icon: "fas fa-leaf",
                    level: 85,
                    color: "#6db33f"
                }
            ]
        },
        {
            category: "Database",
            items: [
                {
                    name: "MySQL",
                    icon: "fas fa-database",
                    level: 80,
                    color: "#4479a1"
                },
                {
                    name: "SQL",
                    icon: "fas fa-database",
                    level: 85,
                    color: "#336791"
                }
            ]
        }
    ],

    // Contact Information
    CONTACT_INFO: [
        {
            type: "email",
            label: "Email",
            value: "maneeshamule6161@gmail.com",
            link: "mailto:maneeshamule6161@gmail.com",
            icon: "fas fa-envelope",
            color: "#ea4335"
        },
        {
            type: "phone",
            label: "Phone",
            value: "+91 9390396161",
            link: "tel:+919390396161",
            icon: "fas fa-phone",
            color: "#25d366"
        },
        {
            type: "location",
            label: "Location",
            value: "India",
            link: "#",
            icon: "fas fa-map-marker-alt",
            color: "#4285f4"
        }
    ],

    // Animation and UI Settings
    UI_SETTINGS: {
        scrollOffset: 80,
        animationDuration: 300,
        fadeInDelay: 100,
        typingSpeed: 100,
        typingDelay: 2000,
        loaderDuration: 2000,
        staggerDelay: 150
    }
};

// Theme Colors
const THEME_COLORS = {
    primary: "#8b5cf6",
    secondary: "#ec4899",
    accent: "#06b6d4",
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    light: "#f8fafc",
    dark: "#0f172a",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
    background: "linear-gradient(180deg, #1a0f3f 0%, #2b1056 50%, #43125f 80%, #4b1c73 100%)"
};

// Responsive Breakpoints
const BREAKPOINTS = {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    large: 1200
};

// Animation Classes
const ANIMATIONS = {
    fadeIn: 'animate__fadeIn',
    fadeInUp: 'animate__fadeInUp',
    fadeInLeft: 'animate__fadeInLeft',
    fadeInRight: 'animate__fadeInRight',
    zoomIn: 'animate__zoomIn',
    slideInUp: 'animate__slideInUp'
};

// API Endpoints (if needed for future features)
const API_ENDPOINTS = {
    contact: "/api/contact",
    projects: "/api/projects",
    blog: "/api/blog",
    analytics: "/api/analytics"
};
