export interface ExperienceLink {
  label: string;
  url: string;
}

export interface ExperienceDomain {
  code: string;
  name: string;
  description: string;
  focusAreas: string[];
}

export interface ExperienceActivity {
  title: string;
  description: string;
}

export interface ExperienceLearningEcosystem {
  title: string;
  url: string;
  description: string;
  topics: string[];
}

export interface ExperienceLeadershipResponsibility {
  area: string;
  summary: string;
}

export interface Experience {
  company: string;
  organizationUrl?: string;
  role: string;
  location: string;
  type: string;
  duration: string;
  description: string;
  bullets?: string[];
  roleOverview?: string[];
  aboutOrganization?: {
    title: string;
    url: string;
    paragraphs: string[];
  };
  domains?: ExperienceDomain[];
  activities?: ExperienceActivity[];
  learningEcosystem?: ExperienceLearningEcosystem;
  leadershipResponsibilities?: ExperienceLeadershipResponsibility[];
  skills?: string[];
  links?: ExperienceLink[];
  theme: string;
  icon: string;
}

export const EXPERIENCE: Experience[] = [
  {
    company: "Data Lake Solutions",
    role: "TECHNOLOGY INTERN – CYBER SECURITY",
    location: "India · Remote",
    type: "Internship",
    duration: "Aug 2026 – Present",
    description:
      "Working within the Technology Solutions and Innovation function, contributing to cybersecurity research and enterprise technology initiatives.",
    bullets: [
      "Supporting security assessments, vulnerability analysis, risk identification, and security research across technology environments.",
      "Researching and documenting cybersecurity frameworks, standards, controls, and industry best practices to support security-focused initiatives.",
      "Contributing to security tool evaluation, threat intelligence, security awareness, and incident analysis activities.",
      "Supporting software design, development, testing, quality assurance, requirements analysis, and technical documentation across technology projects.",
      "Participating in Agile project discussions, knowledge-sharing sessions, technology workshops, and research and innovation initiatives.",
      "Developing practical experience across cybersecurity, technical research, security analysis, software engineering, analytical problem-solving, and enterprise technology.",
    ],
    skills: [
      "Cybersecurity",
      "Security Research",
      "Vulnerability Analysis",
      "Threat Intelligence",
      "Security Assessment",
      "Software Engineering",
      "Testing",
      "Quality Assurance",
      "Technical Documentation",
    ],
    theme: "emerald",
    icon: "DL",
  },
  {
    company: "Rishvin Labs",
    role: "FOUNDER & SOFTWARE ENGINEER",
    location: "Hyderabad, Telangana, India · Hybrid",
    type: "Self-employed",
    duration: "Apr 2026 – Present",
    description:
      "Founded Rishvin Labs, an independent software engineering venture focused on product development, technical research, and real-world engineering solutions.",
    bullets: [
      "Designing and building full-stack web applications, REST APIs, backend systems, and scalable software architectures using modern technologies.",
      "Building solutions across Cybersecurity, IoT, Blockchain, AI, and automation with an emphasis on practical applications.",
      "Developing AI-powered workflows, developer tools, and productivity systems, including local-LLM and automation-based solutions.",
      "Managing the complete Software Development Lifecycle — problem definition, architecture, development, testing, deployment, documentation, and maintenance.",
      "Working with React, Next.js, Node.js, TypeScript, PostgreSQL, Docker, Git, cloud platforms, and modern development tooling.",
      "Publishing and maintaining open-source projects, technical documentation, and product portfolios while continuously researching and applying emerging technologies.",
    ],
    skills: [
      "Full-Stack Development",
      "Software Engineering",
      "Cybersecurity",
      "IoT",
      "Blockchain",
      "AI",
      "Automation",
      "Cloud Technologies",
      "Product Development",
    ],
    links: [
      { label: "Company Website", url: "https://rishvin-labs.vercel.app/" },
    ],
    theme: "violet",
    icon: ">_",
  },
  {
    company: "Cyber Nexus Club, Woxsen University",
    organizationUrl: "https://cybernexuswoxsen.vercel.app/",
    role: "TECHNICAL LEAD",
    location: "Woxsen University · On-site",
    type: "Student Organization · Leadership",
    duration: "Dec 2026 – Present",
    description:
      "Serving as the Technical Lead at Cyber Nexus Club, Woxsen University.",
    bullets: [
      "Contributing to the club's technical direction, coordinating technology-focused initiatives, and supporting hands-on learning, technical activities, and collaborative projects.",
      "Working alongside the executive committee to strengthen the club's technical community and promote practical exposure to cybersecurity and emerging technologies.",
    ],
    roleOverview: [
      "At the intersection of technical leadership, cybersecurity education, and engineering collaboration, the role involves contributing to the technical direction of Cyber Nexus and supporting initiatives that translate technical knowledge into practical learning experiences.",
      "Working alongside the club's executive committee, the focus is on strengthening technical engagement, encouraging responsible experimentation, facilitating collaborative engineering activities, and supporting a student-led environment for exploring emerging technologies.",
    ],
    aboutOrganization: {
      title: "About Cyber Nexus",
      url: "https://cybernexuswoxsen.vercel.app/",
      paragraphs: [
        "Cyber Nexus is a student-led technical community at Woxsen University focused on understanding, securing, and advancing modern technology through hands-on learning, technical research, responsible experimentation, and collaborative engineering.",
        "The community brings together students interested in cybersecurity, blockchain technology, Internet of Things, software engineering, and emerging digital systems. Its approach connects foundational technical knowledge with practical experimentation, structured learning, engineering projects, and competitive challenges.",
        "Through technical workshops, collaborative laboratories, Capture The Flag (CTF) activities, applied research, security awareness initiatives, and community engagement, Cyber Nexus encourages students to develop practical technical capabilities and responsible engineering practices.",
      ],
    },
    domains: [
      {
        code: "01",
        name: "Cybersecurity",
        description:
          "Security fundamentals, defensive engineering, network and system security, web and application security, Capture The Flag problem solving, digital forensics foundations, and responsible security awareness.",
        focusAreas: [
          "Network & System Security",
          "Web & Application Security",
          "CTF Foundations & Forensics",
          "Security Awareness",
        ],
      },
      {
        code: "02",
        name: "Blockchain",
        description:
          "Distributed ledger technologies, cryptographic integrity, smart-contract architecture, and decentralized system security.",
        focusAreas: [
          "Cryptographic Primitives",
          "Smart Contract Auditing",
          "Decentralized Systems",
          "Protocol Analysis",
        ],
      },
      {
        code: "03",
        name: "Internet of Things (IoT)",
        description:
          "Connected embedded systems, hardware-software integration, telemetry protocols, edge devices, and IoT security.",
        focusAreas: [
          "Embedded Prototyping",
          "Sensor & Edge Networks",
          "Hardware Security Basics",
          "Firmware Analysis",
        ],
      },
      {
        code: "04",
        name: "Research & Engineering",
        description:
          "Applied technical experimentation, engineering laboratories, collaborative development, open-source tooling, and structured technical documentation.",
        focusAreas: [
          "Applied Security Tooling",
          "Technical Documentation",
          "Peer-Led Workshops",
          "Experimental Labs",
        ],
      },
    ],
    activities: [
      {
        title: "Workshops & Technical Sessions",
        description:
          "Structured hands-on learning across Linux, networking, web security, defensive tooling, and other engineering disciplines.",
      },
      {
        title: "CTF Competitions",
        description:
          "Collaborative cybersecurity challenges, practical problem-solving, security exercises, and competitive learning.",
      },
      {
        title: "Security Awareness",
        description:
          "Campus-oriented security education, digital hygiene, threat awareness, and responsible security practices.",
      },
      {
        title: "Applied Research",
        description:
          "Exploration of security vulnerabilities, communication protocols, emerging technology, and technical research questions.",
      },
      {
        title: "Collaborative Projects",
        description:
          "Team-based engineering prototypes, practical tools, open-source contributions, and applied software development.",
      },
      {
        title: "Community Events",
        description:
          "Technical discussions, knowledge-sharing sessions, guest interactions, and cross-disciplinary collaboration.",
      },
    ],
    learningEcosystem: {
      title: "Learning Academy & Technical Knowledge Development",
      url: "https://cybernexuswoxsen.vercel.app/learn",
      description:
        "The official Cyber Nexus platform provides a structured learning environment with learning paths, difficulty levels, technical modules, lessons, and progress tracking.",
      topics: [
        "Cyber Foundations",
        "Operating Systems",
        "Programming",
        "Networking",
        "Web Security",
        "Cryptography",
        "Digital Forensics",
        "Reverse Engineering",
        "Binary Exploitation",
        "Malware Analysis",
      ],
    },
    leadershipResponsibilities: [
      {
        area: "Technical Direction",
        summary: "Supporting the technical direction and engineering focus of the club.",
      },
      {
        area: "Technical Initiatives",
        summary: "Contributing to the planning and coordination of technology-focused initiatives.",
      },
      {
        area: "Technical Learning",
        summary: "Supporting hands-on learning and practical technical engagement.",
      },
      {
        area: "Engineering Collaboration",
        summary: "Encouraging collaborative engineering, experimentation, and technical project development.",
      },
      {
        area: "Cybersecurity Engagement",
        summary: "Supporting exposure to defensive cybersecurity practices, security awareness, and CTF-oriented learning.",
      },
      {
        area: "Executive Coordination",
        summary: "Working alongside the executive committee to strengthen the club's technical community.",
      },
    ],
    skills: [
      "Technical Leadership",
      "Cybersecurity",
      "Technical Activities",
      "Collaborative Projects",
      "Hands-on Learning",
      "Technology Initiatives",
    ],
    links: [
      {
        label: "Explore Official Club Website",
        url: "https://cybernexuswoxsen.vercel.app/",
      },
      {
        label: "About Cyber Nexus",
        url: "https://cybernexuswoxsen.vercel.app/about",
      },
      {
        label: "Technical Domains",
        url: "https://cybernexuswoxsen.vercel.app/domains",
      },
      {
        label: "Learning Academy",
        url: "https://cybernexuswoxsen.vercel.app/learn",
      },
      {
        label: "Events & Activities",
        url: "https://cybernexuswoxsen.vercel.app/events",
      },
    ],
    theme: "blue",
    icon: "CN",
  },
  {
    company: "Fiverr",
    role: "FREELANCE FULL-STACK DEVELOPER",
    location: "Remote",
    type: "Freelance",
    duration: "Jul 2026 – Present",
    description:
      "Providing full-stack software development and technical consulting services to clients through Fiverr, translating requirements into production-ready solutions.",
    bullets: [
      "Designing and developing responsive web applications with modern frontend and backend technologies.",
      "Building full-stack applications, REST APIs, backend services, and integrations using React, Node.js, Express.js, TypeScript, and related technologies.",
      "Developing automation workflows, API integrations, and custom software tools tailored to client requirements.",
      "Performing debugging, performance optimization, and UI/UX improvements to enhance reliability and user experience.",
      "Managing requirement gathering, client communication, scope, and delivery across independent software projects.",
      "Applying Git, code quality, maintainable architecture, and software engineering best practices throughout development and delivery.",
    ],
    skills: [
      "Full-Stack Development",
      "React.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "REST APIs",
      "Automation",
      "UI/UX",
      "Software Engineering",
    ],
    theme: "indigo",
    icon: "fi",
  },
  {
    company: "Contra",
    role: "FREELANCE WEB DEVELOPER",
    location: "Remote",
    type: "Freelance",
    duration: "Oct 2026 – Present",
    description:
      "Working as an independent freelancer, designing and developing practical software solutions for real-world problems across full-stack engineering, backend development, database systems, and secure application design.",
    bullets: [
      "Full-stack web development using Next.js, React, TypeScript, and modern web technologies.",
      "Backend engineering, REST API development, and database integration.",
      "SaaS applications, business dashboards, and custom digital products.",
      "Secure application architecture, authentication, authorization, and secure coding practices.",
      "Git-based development workflows, testing, and deployment.",
      "Building reliable, maintainable, and production-oriented software solutions tailored to project requirements.",
    ],
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "REST APIs",
      "SaaS",
      "Database Systems",
      "Secure Architecture",
    ],
    links: [
      {
        label: "Contra Profile",
        url: "https://contra.com/rishvin_reddy_q9b3351r",
      },
      { label: "Portfolio", url: "https://rishvinreddy.vercel.app" },
      { label: "GitHub", url: "https://github.com/RishvinReddy" },
    ],
    theme: "violet",
    icon: "CO",
  },
  {
    company: "Truelancer.com",
    role: "FREELANCE FULL-STACK SOFTWARE DEVELOPER",
    location: "Remote",
    type: "Freelance",
    duration: "Oct 2026 – Present",
    description:
      "Providing freelance software development services focused on building practical, maintainable, and secure web applications for businesses, startups, and individual clients.",
    bullets: [
      "Full-stack web development using Next.js, React, TypeScript, and Tailwind CSS.",
      "Backend development, REST API design, and database integration.",
      "SaaS application development, business dashboards, and custom web platforms.",
      "Authentication, authorization, and secure application development.",
      "Database design, performance optimization, debugging, and API integration.",
      "Git-based version control, deployment, and application maintenance.",
    ],
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "SaaS",
      "Authentication",
      "Database Design",
    ],
    links: [
      {
        label: "Freelance Profile",
        url: "https://www.truelancer.com/freelancer/rishvinreddy",
      },
      { label: "Portfolio", url: "https://rishvinreddy.vercel.app" },
    ],
    theme: "emerald",
    icon: "TL",
  },
  {
    company: "Pegasystems",
    role: "PEGA PLATFORM INTERN",
    location: "Remote",
    type: "Internship",
    duration: "Aug 2026 – Sep 2026",
    description:
      "Selected for the Pegasystems National Internship Program 2026, sponsored by Pegasystems Worldwide India Pvt. Ltd. in collaboration with SmartBridge.",
    bullets: [
      "Completed 60 hours of industry-integrated learning focused on the Pega Platform, low-code development, workflow automation, and enterprise application development.",
      "Gained hands-on exposure to Case Management, Business Process Management (BPM), GenAI, Agentic AI, reporting, dashboards, and enterprise integrations.",
      "Participated in instructor-led training, masterclasses, hands-on labs, and a capstone project focused on enterprise automation.",
      "Developed practical understanding of enterprise software development, workflow design, process automation, and AI-enabled business solutions.",
      "Collaborated with a nationwide cohort of students from 1,100+ colleges, gaining experience in virtual collaboration and technology-driven problem-solving.",
      "Certificate ID: PEGA-SW-NIP-2026-586 · Program Period: 4 Aug 2026 – 3 Sep 2026",
    ],
    skills: [
      "Pega Platform",
      "Low-Code Development",
      "BPM",
      "Workflow Automation",
      "GenAI",
      "Agentic AI",
      "Enterprise Integration",
    ],
    theme: "blue",
    icon: "P",
  },
  {
    company: "Internship Studio",
    role: "WEBSITE DESIGN & DEVELOPMENT INTERN",
    location: "Pune, Maharashtra, India · Remote",
    type: "Internship",
    duration: "May 2026 – Jun 2026",
    description:
      "Completed a Website Design and Development Internship with practical, project-based learning in modern web development.",
    bullets: [
      "Gained hands-on exposure to website design, front-end development, UI implementation, and core web development practices.",
      "Applied training concepts through the design, development, and submission of a final project.",
      "Strengthened practical understanding of the web development lifecycle, from requirements and design through implementation and delivery.",
      "Successfully completed the internship and received official Internship and Training Certificates.",
      "Internship Period: 1 May 2026 – 5 Jun 2026",
    ],
    skills: [
      "Web Design",
      "Frontend Development",
      "Web Development",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    theme: "teal",
    icon: "IS",
  },
];
