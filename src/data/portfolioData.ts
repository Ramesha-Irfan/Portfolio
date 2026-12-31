export type ProjectCategory =
  | 'All'
  | 'AI & Full-Stack'
  | 'Web & Mobile'
  | 'Data Analytics'
  | 'C++ Systems';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryContext: string;
  summary: string;
  technologies: string[];
  featured?: boolean;
  awardNote?: string;
  visualType:
    | 'ai-cure-cue'
    | 'analytics-ecommerce'
    | 'analytics-bitcoin'
    | 'booking-venue'
    | 'booking-travel-web'
    | 'booking-travel-app'
    | 'management-employee'
    | 'ai-lumora'
    | 'productivity-task'
    | 'cpp-library';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  cluster: 'Core Engineering' | 'Mobile, AI & Design';
  tier: 'primary' | 'supporting';
  items: string[];
}

export interface ExperienceHighlight {
  area: string;
  description: string;
}

export interface WorkExperienceItem {
  role: string;
  company: string;
  period: string;
  employmentMeta?: string;
  isCurrent?: boolean;
  details?: string;
  highlights?: ExperienceHighlight[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Ramesha Irfan',
  initials: 'RI',
  title: 'Software Engineer',
  heroHeading: 'Engineering Ideas Into Digital Experiences.',
  heroSubheading:
    "I'm Ramesha Irfan, a Software Engineer focused on building thoughtful, scalable and user-centered digital solutions.",
  aboutParagraphs: [
    'As a Bachelor of Information Engineering Technology student at Foundation University (2023–2027), I focus on turning engineering fundamentals into clean, dependable websites, mobile apps, and AI-powered software.',
    'From building clear user screens with collaborative teams to adding smart AI features, I care about making reliable software that feels simple and intuitive for everyday users.',
  ],
  summary:
    'Motivated Software Engineering student with a strong foundation in full-stack web and mobile development. Passionate about leveraging AI and modern technologies to build efficient, scalable, and user-centric solutions. Experienced in agile team environments and dedicated to continuous learning and innovative problem-solving.',
  email: 'rameshairfan09@gmail.com',
  phone: '0310-5618061',
  linkedinDisplay: 'linkedin.com/in/ramesha-irfan-8768322b7',
  linkedinUrl: 'https://www.linkedin.com/in/ramesha-irfan-8768322b7',
  portraitPath: '/assets/aistudio/image_bcb44fc7.png',
  resumePath: '/assets/aistudio/Ramesha_Irfan-CV_90947ecd.pdf',
  resumeFilename: 'Ramesha_Irfan_CV.pdf',
};

function formatPortfolioEmailDefaults(subject?: string, body?: string) {
  const resolvedSubject = subject?.trim()
    ? `[Portfolio] ${subject.trim()}`
    : `[Portfolio] Inquiry for ${PORTFOLIO_PROFILE.name}`;
  const resolvedBody = body?.trim()
    ? body
    : `Sent from ${PORTFOLIO_PROFILE.name}'s Portfolio Website:\n\n`;
  return { resolvedSubject, resolvedBody };
}

export function buildPortfolioMailtoHref(
  subject?: string,
  body?: string
): string {
  const { resolvedSubject, resolvedBody } = formatPortfolioEmailDefaults(
    subject,
    body
  );
  return `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
    resolvedSubject
  )}&body=${encodeURIComponent(resolvedBody)}`;
}

export function buildPortfolioGmailHref(
  subject?: string,
  body?: string
): string {
  const { resolvedSubject, resolvedBody } = formatPortfolioEmailDefaults(
    subject,
    body
  );
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PORTFOLIO_PROFILE.email
  )}&su=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(
    resolvedBody
  )}`;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    subtitle: 'Visual screens, buttons, and layouts people interact with.',
    cluster: 'Core Engineering',
    tier: 'primary',
    items: [
      'React.js',
      'JavaScript',
      'TypeScript',
      'Front-End Development',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
    ],
  },
  {
    id: 'backend-fullstack',
    title: 'Backend & Full-Stack Development',
    subtitle: 'Behind-the-scenes logic and servers powering complete apps.',
    cluster: 'Core Engineering',
    tier: 'primary',
    items: [
      'Node.js',
      'Full-Stack Development',
      'Software Development',
      'Rust',
      'Express.js',
      'PHP',
      'ASP.NET Core',
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    subtitle: 'Organized systems that safely store user and business data.',
    cluster: 'Core Engineering',
    tier: 'primary',
    items: ['MySQL', 'SQL Server', 'MongoDB', 'Firebase', 'SQL'],
  },
  {
    id: 'cloud-desktop',
    title: 'Cloud & Desktop Technologies',
    subtitle: 'Online cloud hosting and software built for desktop computers.',
    cluster: 'Core Engineering',
    tier: 'primary',
    items: ['Amazon Web Services (AWS)', 'Electron.js'],
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core coding languages used to build fast, reliable software.',
    cluster: 'Core Engineering',
    tier: 'primary',
    items: ['C++', 'Python', 'C#'],
  },
  {
    id: 'mobile-dev',
    title: 'Mobile Development',
    subtitle: 'Apps designed for smartphones.',
    cluster: 'Mobile, AI & Design',
    tier: 'supporting',
    items: ['React Native', 'Expo'],
  },
  {
    id: 'ai-data',
    title: 'AI & Data Analytics',
    subtitle: 'Smart features and visual charts for clearer insights.',
    cluster: 'Mobile, AI & Design',
    tier: 'supporting',
    items: [
      'Machine Learning',
      'Data Analysis',
      'AI Fundamentals',
      'TensorFlow',
      'Power BI',
    ],
  },
  {
    id: 'development',
    title: 'Engineering Practices',
    subtitle: 'Core habits that keep software organized and dependable.',
    cluster: 'Mobile, AI & Design',
    tier: 'supporting',
    items: ['REST APIs', 'OOP', 'Data Structures', 'File Handling'],
  },
  {
    id: 'graphic-uiux',
    title: 'UI/UX & Visual Design',
    subtitle: 'Designing clear, attractive screens before they are built.',
    cluster: 'Mobile, AI & Design',
    tier: 'supporting',
    items: [
      'Figma',
      'Adobe XD',
      'Adobe Photoshop',
      'Illustrator',
      'Canva',
      'CorelDRAW',
    ],
  },
  {
    id: 'soft-skills',
    title: 'Collaboration & Delivery',
    subtitle: 'Working smoothly with teams to deliver on goals.',
    cluster: 'Mobile, AI & Design',
    tier: 'supporting',
    items: [
      'Problem Solving',
      'Teamwork',
      'Communication',
      'Time Management',
      'Adaptability',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-cure-cue',
    title: 'AI Cure Cue – Smart AI Medicine Box & Health Companion',
    category: 'AI & Full-Stack',
    categoryContext: 'Final Year Project',
    summary:
      'Final Year Project pairing a smart medicine box with an AI health companion that helps users track medication schedules and get intelligent health guidance.',
    technologies: [
      'Machine Learning / AI',
      'Groq LLM API',
      'React.js',
      'Node.js',
      'MongoDB',
      'TensorFlow',
    ],
    featured: true,
    awardNote: '1st Position – Open House Award',
    visualType: 'ai-cure-cue',
  },
  {
    id: 'fusst-venue-booking',
    title: 'FUSST Venue Booking System',
    category: 'Web & Mobile',
    categoryContext: 'Campus Scheduling Platform',
    summary:
      'Web platform that makes it simple to check campus hall availability, submit booking requests, and manage event schedules in one place.',
    technologies: ['Web Application', 'Database Management', 'Reservation Logic'],
    visualType: 'booking-venue',
  },
  {
    id: 'lumora-ai-website',
    title: 'Lumora AI Website',
    category: 'Web & Mobile',
    categoryContext: 'Product Web Interface',
    summary:
      'Modern, mobile-friendly website built for an AI product to clearly present its features and guide visitors through interactive sections.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design'],
    visualType: 'ai-lumora',
  },
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    category: 'Web & Mobile',
    categoryContext: 'Operations Web App',
    summary:
      'Web-based staff management tool for organizing employee profiles, job roles, and day-to-day administrative records.',
    technologies: ['Full-Stack Web', 'Database', 'CRUD Architecture'],
    visualType: 'management-employee',
  },
  {
    id: 'flight-hotel-booking-website',
    title: 'Flight and Hotel Booking Website',
    category: 'Web & Mobile',
    categoryContext: 'Travel Reservation Web',
    summary:
      'Online travel website that lets users search flights, browse hotel options, and manage their trip bookings smoothly.',
    technologies: ['Web Development', 'Booking Workflows', 'SQL / Database'],
    visualType: 'booking-travel-web',
  },
  {
    id: 'islamabad-flight-hotel-app',
    title: 'Islamabad Flight and Hotel Booking App',
    category: 'Web & Mobile',
    categoryContext: 'Mobile Booking Experience',
    summary:
      'Smartphone travel app designed for browsing and booking flights and hotel stays in Islamabad.',
    technologies: ['React Native', 'Expo', 'Mobile UI/UX'],
    visualType: 'booking-travel-app',
  },
  {
    id: 'task-manager-app',
    title: 'Task Manager App',
    category: 'Web & Mobile',
    categoryContext: 'Productivity Application',
    summary:
      'Everyday productivity app built to help users create, track, and organize their daily tasks and priorities.',
    technologies: ['React.js / React Native', 'State Management', 'REST APIs'],
    visualType: 'productivity-task',
  },
  {
    id: 'ecommerce-dashboard',
    title: 'E-Commerce Dashboard',
    category: 'Data Analytics',
    categoryContext: 'Business Intelligence',
    summary:
      'Interactive visual sales dashboard that turns online store numbers into clear charts showing revenue and customer buying trends.',
    technologies: ['Power BI', 'Python', 'Data Analysis', 'Trend Visualization'],
    visualType: 'analytics-ecommerce',
  },
  {
    id: 'bitcoin-data-analysis',
    title: 'Bitcoin Data Analysis',
    category: 'Data Analytics',
    categoryContext: 'Market Trend Study',
    summary:
      'Visual data study tracking historical Bitcoin price movements and market patterns through clear charts and reports.',
    technologies: ['Python', 'Power BI', 'Data Analysis', 'Visualization'],
    visualType: 'analytics-bitcoin',
  },
  {
    id: 'library-management-system',
    title: 'Library Management System',
    category: 'C++ Systems',
    categoryContext: 'Console Systems Tool',
    summary:
      'Desktop console program built in C++ to organize book inventories, borrowing records, and library files efficiently.',
    technologies: ['C++', 'OOP', 'File Handling', 'Data Structures'],
    visualType: 'cpp-library',
  },
];

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    role: 'Full Stack Engineer',
    company: 'Revive Medical Technologies Inc.',
    employmentMeta: 'On-site · Internship',
    period: 'September 2026 – Present',
    isCurrent: true,
    details:
      'Contributing across AI-powered products, healthcare software, full-stack development, cloud deployment, and technical SEO in an on-site engineering internship.',
    highlights: [
      {
        area: 'LeadLens · AI B2B Lead Generation',
        description:
          'Contributed to dataset collection and preprocessing, frontend development, feature interfaces, authentication, and AWS EC2 deployment for an AI-powered B2B lead generation platform.',
      },
      {
        area: 'e-Vitals · Healthcare Software (RPM/CCM)',
        description:
          'Supported the remote patient monitoring and chronic care management platform through React Native mobile app improvements, website redesign, and SEO optimization.',
      },
      {
        area: 'Full-Stack & Product Engineering',
        description:
          'Built web and mobile interfaces with React, Next.js, TypeScript, Tailwind CSS, React Native, Node.js, and API integration; also contributed to Lumora AI, Electron/Tauri desktop development, and the Universal Testing Machine (UTM).',
      },
      {
        area: 'AI & Agentic Workflow Automation',
        description:
          'Applied Generative AI, LLMs, AI Agents, RAG, embeddings, prompt engineering concepts, guardrails, and n8n workflow automation to practical product workflows.',
      },
      {
        area: 'DevOps & Cloud Deployment',
        description:
          'Worked on deployment workflows and server hosting using AWS EC2, Linux, Nginx, PM2, GitHub Actions, CI/CD, and Cloudflare.',
      },
      {
        area: 'SEO & Digital Optimization',
        description:
          'Performed technical SEO audits, keyword research, competitor analysis, and on-page SEO using Google Search Console, Screaming Frog, and AEO/GEO practices.',
      },
    ],
  },
  {
    role: 'Web Developer',
    company: 'Next Pak Agile Solutions',
    period: '2025 · 3 Months',
    details:
      'Worked in a collaborative engineering team to design and build user-friendly, responsive websites and web applications.',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Information Engineering Technology',
    institution: 'Foundation University',
    period: '2023 – 2027',
    cgpa: 'Current CGPA: 3.01',
  },
];

export const AWARDS = [
  {
    title: 'First Position – Open House',
    project: 'AI Cure Cue',
    description:
      'Awarded 1st Place as part of the AI Cure Cue team for building, integrating, and presenting the project.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Graphic Designing',
    issuer: 'Virtual University',
    period: '2025 · 3 Months',
    description:
      'Completed a 3-month Graphic Designing certification focused on visual layout, typography, and clear digital design.',
  },
];
