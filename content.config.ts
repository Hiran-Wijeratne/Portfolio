// =============================================================
//  PORTFOLIO CONTENT CONFIG
//  Edit this file to customise every section of the site.
//  No other files need to be touched for content changes.
// =============================================================

export const siteConfig = {

  // ─────────────────────────────────────────────────────────
  //  PERSONAL — name, role, logo, CV, profile photo
  // ─────────────────────────────────────────────────────────
  personal: {
    name: "Hiran Wijeratne",
    role: "Software Engineer",
    location: "Singapore",

    // Logo wordmark shown in the nav bar and footer.
    // part1 and part2 are displayed in two different colours.
    logo: { part1: "Happy", part2: "Hero" },

    // Path to your CV/resume file inside the /public folder.
    cvPath: "/cv.pdf",

    // Path to your profile photo inside the /public folder.
    profileImage: "/me.jpeg",

    // Footer text at the very bottom of the page.
    footerTagline: "The sky is only the beginning.",
    footerCopyright: "© 2025 Hiran Wijeratne. All rights reserved.",
  },

  // ─────────────────────────────────────────────────────────
  //  HERO — the large scrolling headline section
  // ─────────────────────────────────────────────────────────
  hero: {
    // The giant text that animates across the screen.
    headline: "Beyond The Sky",

    // Label on the CV download button.
    cvButtonLabel: "Download CV",
  },

  // ─────────────────────────────────────────────────────────
  //  ABOUT — bio paragraphs and section heading
  // ─────────────────────────────────────────────────────────
  about: {
    enabled: true,
    // The large heading above the bio text.
    sectionHeading:
      "Even if the branch gives way, Birdie spreads its wings and soars.",

    // Bio paragraphs. Add or remove objects as needed.
    // Optional `highlight` makes that part of the sentence bold.
    paragraphs: [
      {
        text: "I'm a front-end–focused software engineer who blends design and technology into experiences that feel natural, intuitive, and delightful.",
      },
      {
        text: "I work across the full stack, but my true strength lies in shaping interfaces that move like living things — fluid, responsive, and human.",
      },
      {
        text: "Every idea, no matter how complex, is a branch I can confidently land on — ",
        highlight:
          "because I know how to lift it into a polished, meaningful product that truly flies.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  SERVICES — what you offer
  // ─────────────────────────────────────────────────────────
  services: {
    enabled: true,
    // Each row in the services list.
    // image: path inside /public (e.g. "/services/frontend.jpg")
    items: [
      {
        id: "frontend",
        title: "Front-End Development",
        description:
          "Modern, responsive interfaces with clean layouts, smooth interactions, and a strong focus on user experience.",
        image: "/services/frontend.jpg",
      },
      {
        id: "software",
        title: "Software Development",
        description:
          "Full-stack applications built with robust APIs, solid architecture, and seamless integration across platforms.",
        image: "/services/software.jpg",
      },
      {
        id: "ai",
        title: "AI & Agent Integration",
        description:
          "Intelligent conversational tools woven into real products to enhance automation, support, and engagement.",
        image: "/services/ai.jpg",
      },
      {
        id: "data",
        title: "Data & Automation",
        description:
          "Raw data transformed into insight through cleaning, visualization, and automated reporting workflows.",
        image: "/services/data.jpg",
      },
    ],

    // Skills shown in the scrolling marquee below the services list.
    marqueeItems: [
      "Front-End Development",
      "UI Animation",
      "Creative Engineering",
      "Full-Stack Apps",
      "API Development",
      "AI Integration",
      "Data Analysis",
      "Cloud Deployment",
      "RAG Pipelines",
      "RPA Automation",
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  PROJECTS — portfolio work
  // ─────────────────────────────────────────────────────────
  projects: {
    enabled: true,
    items: [
      {
        id: 1,
        title: "Charles Angels",
        link: "https://charles-angels.vercel.app/",
        category: "Next.js · PostgreSQL · E-Commerce",
        year: "2024",
        image: "/projects/charles-angels.png",
        description:
          "A full-featured e-commerce platform built with Next.js and PostgreSQL, featuring product management, cart flows, and a polished storefront experience.",
      },
      {
        id: 2,
        title: "ETC Meeting Room Booking",
        link: "https://etconnect.onrender.com/",
        category: "React · Next.js · PostgreSQL",
        year: "2024",
        image: "/projects/meeting-room.png",
        description:
          "A full-stack platform built with React, Next.js, Node.js, and PostgreSQL — delivering smooth booking flows, real-time availability, and an intuitive user experience.",
      },
      {
        id: 3,
        title: "Metabot Manual Digitalization",
        link: "https://sites.google.com/view/mudiyanselagehiran/metabots-project?authuser=0",
        category: "Next.js · AI · Digitalization",
        year: "2024",
        image: "/projects/metabot-digitalization.jpg",
        description:
          "Transformed the Metabot cleaning robot's physical manual into an interactive digital platform, enabling technicians to access maintenance guides and procedures on demand.",
      },
      {
        id: 4,
        title: "Lime Website",
        link: "https://lime-next-c3a5a.web.app/s",
        category: "Front-End · Web Design",
        year: "2024",
        image: "/projects/lime.png",
        description:
          "A modern, responsive website designed and built to reflect the Lime brand — clean layouts, smooth interactions, and a strong visual identity.",
      },
      {
        id: 5,
        title: "Fineline Website",
        link: "https://finline-web-next.web.app/",
        category: "Front-End · Web Design",
        year: "2024",
        image: "/projects/fineline.png",
        description:
          "A polished web presence for Fineline, crafted with attention to typography, layout, and user experience to communicate the brand's precision and quality.",
      },
      {
        id: 6,
        title: "Boston House Price Prediction",
        link: "https://sites.google.com/view/mudiyanselagehiran/boston-house-price-prediction?authuser=0",
        category: "ML · Python · Data Analysis",
        year: "2023",
        image: "/projects/boston-house.jpg",
        description:
          "A machine learning analysis using regression models to predict Boston housing prices, including data preprocessing, feature engineering, and model evaluation.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  EXPERIENCE — work history
  // ─────────────────────────────────────────────────────────
  experience: {
    enabled: true,
    // The large heading above the experience list.
    sectionHeading: "Flight Log",

    items: [
      {
        role: "Software Engineer Intern",
        company: "INVOS Global",
        period: "May 2025 – Jan 2026",
        bullets: [
          "Built interactive web experiences using GSAP and Framer Motion",
          "Developed AI tools including a Data Analyst Agent handling 10M+ rows",
          "Built 10+ responsive applications with Next.js & Tailwind",
          "Integrated RAG-based chatbots improving accuracy by 30%",
          "Represented the company at Disrupt Asia 2025",
        ],
      },
      {
        role: "Quality Tester Intern",
        company: "R-Logic International — Singapore",
        period: "May 2025 – Jan 2026",
        bullets: [
          "Conducted daily quality inspections on 100+ Lenovo devices, ensuring 100% compliance with quality standards",
          "Increased testing efficiency by 100% within 3 months by mastering 5 new diagnostic tools",
          "Tested 12,000+ units, reducing repeated cases by 30%",
          "Collaborated with supervisors to improve quality assurance methods, boosting check accuracy by 20%",
          "Contributed to bi-weekly performance reviews, helping increase team productivity by 16%",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  EDUCATION — academic background
  // ─────────────────────────────────────────────────────────
  education: {
    enabled: true,
    sectionHeading: "Where Birdie Learned to Fly",

    items: [
      {
        institution: "Temasek Polytechnic, Singapore",
        degree: "Diploma in Computer Engineering",
        period: "2022 – 2025",
        description:
          "Hardware + software foundation including embedded systems, automation, data analytics, and AI/ML.",
      },
      {
        institution: "Thurstan College — Colombo",
        degree: "GCE A-Level · Combined Mathematics & Physics",
        period: "2019 – 2021",
        description: "Strong analytical and mathematical foundation.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  TECHNOLOGIES — icon marquee rows
  //  icon: devicon identifier, e.g. "react/react-original"
  //  Browse all icons at: https://devicon.dev
  // ─────────────────────────────────────────────────────────
  technologies: {
    enabled: true,
    sectionHeading: "Tools in Birdie's Sky",

    row1: [
      { name: "React",        icon: "react/react-original" },
      { name: "Next.js",      icon: "nextjs/nextjs-original" },
      { name: "TypeScript",   icon: "typescript/typescript-original" },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
      { name: "Node.js",      icon: "nodejs/nodejs-original" },
      { name: "Python",       icon: "python/python-original" },
      { name: "Docker",       icon: "docker/docker-original" },
    ],

    row2: [
      { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
      { name: "MySQL",      icon: "mysql/mysql-original" },
      { name: "Git",        icon: "git/git-original" },
      { name: "C#",         icon: "csharp/csharp-original" },
      { name: ".NET",       icon: "dotnetcore/dotnetcore-original" },
      { name: "Jira",       icon: "jira/jira-original" },
      { name: "MongoDB",    icon: "mongodb/mongodb-original" },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  SKILLS — badge grid
  // ─────────────────────────────────────────────────────────
  skills: {
    enabled: true,
    sectionHeading: "Tools in Birdie's Sky",

    tagline:
      "These are the tools that help Birdie — and me — build, explore, and create with confidence.",

    // Highlighted skill badges at the top of the section.
    coreAbilities: [
      "Front-End Development",
      "UI Animation",
      "Creative Engineering",
      "Full-Stack Apps",
      "API Development",
      "AI Integration",
    ],

    // Grouped technology badges below core abilities.
    techGroups: [
      {
        label: "Frontend",
        items: ["React", "Next.js", "GSAP", "Framer Motion", "Tailwind CSS"],
      },
      {
        label: "Backend & Infra",
        items: ["Node.js", ".NET", "Python", "C#", "Docker"],
      },
      {
        label: "Data & Tools",
        items: ["PostgreSQL", "MySQL", "Jira", "Git", "UiPath"],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  CERTIFICATIONS
  //  file: PDF path in /public   thumbnail: image path in /public
  // ─────────────────────────────────────────────────────────
  certifications: {
    enabled: true,
    items: [
      {
        title: "Diploma in Computer Engineering",
        issuer: "Temasek Polytechnic",
        year: "2025",
        about:
          "A technical diploma covering programming, systems, software development, and engineering fundamentals.",
        file: "/certifications/diploma.pdf",
        thumbnail: "/certifications/diploma.jpg",
      },
      {
        title: "GCE Advanced Level (A/L)",
        issuer: "Department of Examinations Sri Lanka",
        year: "2020",
        about:
          "National-level qualification required for university entrance and higher education pathways.",
        file: "/certifications/al-certificate.pdf",
        thumbnail: "/certifications/al-certificate.jpg",
      },
      {
        title: "GCE Ordinary Level (O/L)",
        issuer: "Department of Examinations Sri Lanka",
        year: "2017",
        about:
          "Foundational secondary school qualification covering general subjects and preparing students for A/L studies.",
        file: "/certifications/ol-certificate.pdf",
        thumbnail: "/certifications/ol-certificate.jpg",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  CONTACT — links shown in the footer contact section
  // ─────────────────────────────────────────────────────────
  contact: {
    // Heading above the contact links. \n becomes a line break.
    heading: "Extend Your Hand —\nBirdie Will Land",

    // The large animated call-to-action text.
    callToAction: "SAY HI !",

    // Contact links. href: use "mailto:" for email, "tel:" for phone.
    links: [
      {
        label: "Email",
        value: "lifeofhiran@gmail.com",
        href: "mailto:lifeofhiran@gmail.com",
      },
      {
        label: "Phone",
        value: "+65 80735528",
        href: "tel:+6580735528",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/hiran-wijeratne",
        href: "https://linkedin.com/in/hiran-wijeratne",
      },
      {
        label: "GitHub",
        value: "github.com/hiran-wijeratne",
        href: "https://github.com/hiran-wijeratne",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  //  NAV — navigation links
  // ─────────────────────────────────────────────────────────
  nav: {
    links: [
      { label: "About",          href: "#about" },
      { label: "Projects",       href: "#projects" },
      { label: "Services",       href: "#services" },
      { label: "Skills",         href: "#technologies" },
      { label: "Qualifications", href: "#certifications" },
      { label: "Contact",        href: "#contact" },
    ],
  },
};
