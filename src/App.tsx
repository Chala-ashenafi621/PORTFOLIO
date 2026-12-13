import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  GitCommitHorizontal,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Printer,
  Rocket,
  Send,
  Server,
  Sun,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';

// ============================================================================
// CONFIGURABLE PORTFOLIO SETTINGS (Single Source of Truth — No Fabricated Data)
// ============================================================================

interface PortfolioConfig {
  name: string;
  monogram: string;
  role: string;
  education: string;
  university: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  cvUrl: string | null;
  portraitImage: string;
  professionalSummary: string;
  coreCompetencies: string[];
}

const PORTFOLIO_CONFIG: PortfolioConfig = {
  name: 'Chala Ashenafi',
  monogram: 'CA',
  role: 'Full-Stack Developer',
  education: "Bachelor's Degree in Computer Science",
  university: 'Adama Science and Technology University (ASTU), Ethiopia',
  location: 'Ethiopia',
  email: 'chalaashenafi5@gmail.com',
  phone: '0961487370',
  githubUrl: 'https://github.com/Chala-ashenafi621/',
  linkedinUrl: 'https://www.linkedin.com/in/chala-ashenafi/',
  cvUrl: null, // Configure with a hosted PDF URL when ready
  portraitImage: '/assets/aistudio/photo_2026-11-10_13-24-00_5f736477.jpg',
  professionalSummary:
    'Motivated Computer Science student and Full-Stack Developer with hands-on experience designing and developing modern web applications using JavaScript, TypeScript, React, Node.js, and database technologies. Experienced in building responsive user interfaces, RESTful APIs, role-based applications, and offline-first systems.',
  coreCompetencies: [
    'Full-Stack Web Application Development',
    'Problem Solving and Analytical Thinking',
    'Database Design and Integration',
    'API Development and Integration',
    'Responsive User Interface Development',
    'Version Control and Collaborative Development',
    'Continuous Learning and Technical Improvement',
  ],
};

// ============================================================================
// TYPES & STRUCTURED PORTFOLIO DATA
// ============================================================================

type SectionId = 'home' | 'projects' | 'stack' | 'process' | 'journey' | 'about' | 'contact';

interface NavItem {
  index: string;
  id: Exclude<SectionId, 'contact'>;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { index: '01', id: 'home', label: 'Home' },
  { index: '02', id: 'projects', label: 'Projects' },
  { index: '03', id: 'stack', label: 'Stack' },
  { index: '04', id: 'process', label: 'Process' },
  { index: '05', id: 'journey', label: 'Journey' },
  { index: '06', id: 'about', label: 'About' },
];

interface ProjectCaseStudy {
  id: string;
  number: string;
  category: string;
  name: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  stack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  caseStudy: {
    problem: string;
    solution: string;
    architecture: string[];
    challenges: string[];
  };
}

const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'fieldtrack',
    number: '01',
    category: 'Offline-First Application',
    name: 'FieldTrack',
    title: 'Offline Field Issue Tracker',
    summary:
      'An offline-first field issue reporting platform designed to help field workers report infrastructure problems even when internet connectivity is unavailable.',
    image: '/assets/aistudio/Screenshot_From_2026-12-13_22-41-23_b3e717d2.png',
    imageAlt:
      'FieldTrack offline-first operational platform live interface showing IndexedDB persistence and synchronization highlights',
    highlights: [
      'Offline-first application architecture',
      'Local data storage with IndexedDB via Dexie',
      'Automatic background synchronization queue',
      'Role-based access for workers, coordinators, and admins',
      'Structured field report management',
      'Backend REST API integration',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Dexie'],
    liveUrl: 'https://offline-field-issue-tracker-sable.vercel.app/',
    githubUrl: 'https://github.com/Chala-ashenafi621/Field-Issue-Tracker',
    caseStudy: {
      problem:
        'Field teams inspecting infrastructure in remote or low-connectivity zones often lose unsaved issue reports or fall back to paper notes when mobile networks drop.',
      solution:
        'Built an offline-first reporting workflow that writes every issue locally into browser IndexedDB immediately, queues pending mutations, and automatically synchronizes with role-based dispatch workflows once connectivity returns.',
      architecture: [
        'Client persistence layer built with React, TypeScript, and Dexie (IndexedDB wrapper) storing pending and synced reports locally.',
        'Role-based workflows separating capabilities for field workers, coordinators, and administrators.',
        'Node.js and Express REST API validating incoming reports and persisting structured documents into MongoDB via Mongoose.',
      ],
      challenges: [
        'Preventing duplicate submissions during intermittent network drops by tracking deterministic client-side sync states.',
        'Keeping report creation instant and predictable whether the device is completely offline or switching networks.',
      ],
    },
  },
  {
    id: 'yosti-store',
    number: '02',
    category: 'Multi-Vendor E-Commerce',
    name: 'Yosti Store',
    title: 'Multi-vendor E-commerce Platform',
    summary:
      'A modern e-commerce ecosystem that brings customers, merchants, and administrators together in one centralized shopping platform.',
    image: '/assets/aistudio/Screenshot_From_2026-12-13_22-38-36_d7ff0088.png',
    imageAlt:
      'Yosti Store multi-vendor e-commerce platform live storefront showing hero section, category navigation, language selector, and search bar',
    highlights: [
      'Customer shopping experience',
      'Merchant product management',
      'Order management and checkout workflows',
      'Administrator oversight dashboard',
      'Authentication and role-based access',
      'Multilingual storefront experience',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    liveUrl: 'https://yosti-store-977960940788.europe-west2.run.app/',
    githubUrl: 'https://github.com/Chala-ashenafi621/Yosti-Store',
    caseStudy: {
      problem:
        'Independent merchants and local buyers need a unified storefront that supports separate vendor product ownership without sacrificing cohesive customer browsing or administrative control.',
      solution:
        'Designed a centralized multi-vendor architecture uniting customer discovery, merchant inventory, order management, and admin governance behind role-based authentication and PostgreSQL persistence.',
      architecture: [
        'Type-safe React and TypeScript storefront adapting views and capabilities for Customers, Merchants, and Administrators.',
        'Node.js and Express REST API handling product catalogs, order lifecycles, and relational PostgreSQL queries.',
        'Authentication and role-based authorization layer enforcing strict boundaries between storefront browsing, merchant updates, and admin controls.',
      ],
      challenges: [
        'Maintaining clean separation of permissions across three distinct user roles while keeping navigation intuitive.',
        'Structuring relational product, merchant, and order models in PostgreSQL alongside multilingual UI support.',
      ],
    },
  },
  {
    id: 'astu-lost-found',
    number: '03',
    category: 'University Web Application',
    name: 'ASTU Lost & Found',
    title: 'ASTU Digital Lost & Found',
    summary:
      'A university-focused digital platform that helps students report lost items and connect with people who find them.',
    image: '/src/assets/images/astu_lost_found_showcase_1797189685613.jpg',
    imageAlt:
      'ASTU Digital Lost and Found campus web platform displaying categorized lost and found item cards on a laptop',
    highlights: [
      'Digital lost-item reporting',
      'Found-item listing and management',
      'Clean, student-friendly interface',
      'University-focused discovery workflow',
    ],
    stack: ['React', 'JavaScript', 'Vite', 'Node.js', 'Express'],
    liveUrl: null,
    githubUrl: 'https://github.com/Chala-ashenafi621/astu-digital-lost-found',
    caseStudy: {
      problem:
        'Lost belongings on university campuses are typically scattered across physical notice boards and informal messaging channels, making recovery slow and unreliable.',
      solution:
        'Created a dedicated campus web application where students can publish structured lost or found reports in seconds and quickly browse or match items.',
      architecture: [
        'Fast single-page frontend powered by React and Vite for frictionless reporting and browsing across desktop and mobile devices.',
        'Node.js and Express backend handling lost/found item submissions, categorization, and retrieval.',
      ],
      challenges: [
        'Designing a reporting flow fast enough that busy students actually submit found items on the spot.',
        'Organizing item listings clearly so owners can distinguish similar belongings without clutter.',
      ],
    },
  },
];

type TechCategoryKey = 'languages' | 'frontend' | 'backend' | 'tools';

interface TechItem {
  id: string;
  name: string;
  category: TechCategoryKey;
  categoryLabel: string;
  usage: string;
  relatedProjectIds: string[];
}

const TECH_CATEGORIES: { key: TechCategoryKey; number: string; label: string }[] = [
  { key: 'languages', number: '01', label: 'Languages' },
  { key: 'frontend', number: '02', label: 'Frontend' },
  { key: 'backend', number: '03', label: 'Backend & Data' },
  { key: 'tools', number: '04', label: 'Tools & Workflow' },
];

const TECHNOLOGIES: TechItem[] = [
  // 01 — Languages
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    categoryLabel: 'Languages',
    usage:
      'Core language powering interactive client behavior, asynchronous browser APIs, and server-side Node.js services across my full-stack builds.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    categoryLabel: 'Languages',
    usage:
      'Used to enforce static type contracts between UI state, IndexedDB schemas, and REST payloads—eliminating entire classes of runtime bugs.',
    relatedProjectIds: ['fieldtrack', 'yosti-store'],
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'languages',
    categoryLabel: 'Languages',
    usage:
      'Semantic document structure, accessible landmarks, native form controls, and SEO-friendly markup at the foundation of every interface.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'languages',
    categoryLabel: 'Languages',
    usage:
      'Responsive grid and flexbox layouts, custom visual tokens, fluid typography scaling, and dark/light surface transitions.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  // 02 — Frontend
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Frontend',
    usage:
      'Component-driven UI architecture for complex multi-role dashboards, offline queues, and responsive campus and marketplace applications.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    categoryLabel: 'Frontend',
    usage:
      'Utility-first design system implementation enabling consistent spacing, crisp hairline borders, and dual-theme visual precision.',
    relatedProjectIds: ['fieldtrack', 'astu-lost-found'],
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'frontend',
    categoryLabel: 'Frontend',
    usage:
      'Modern frontend build tooling delivering instant development feedback and optimized production asset bundles.',
    relatedProjectIds: ['fieldtrack', 'astu-lost-found'],
  },
  // 03 — Backend & Data
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    usage:
      'Server runtime powering API layers, validation pipelines, authentication logic, and synchronization endpoints.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    usage:
      'Minimalist HTTP framework used to structure clean route handlers, middleware chains, and role-protected backend services.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    usage:
      'Document database storing flexible application records for field issue reports and synchronization state.',
    relatedProjectIds: ['fieldtrack'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    usage:
      'Relational SQL database powering structured product catalogs, vendor relationships, and order management.',
    relatedProjectIds: ['yosti-store'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    usage:
      'Backend-as-a-service platform built on PostgreSQL used for rapid relational data modeling and authentication workflows.',
    relatedProjectIds: [],
  },
  {
    id: 'mongoose',
    name: 'Mongoose',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    usage:
      'Schema modeling and query validation layer keeping MongoDB documents consistent and predictable at the application boundary.',
    relatedProjectIds: ['fieldtrack'],
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    usage:
      'Resource-oriented JSON endpoints connecting frontend clients and offline sync workers cleanly with backend persistence.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  // 04 — Tools & Workflow
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Tools & Workflow',
    usage:
      'Version control workflow with clean atomic commits, feature branching, and disciplined history tracking across iterations.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    categoryLabel: 'Tools & Workflow',
    usage:
      'Remote repository hosting, code review organization, issue tracking, and collaborative project delivery.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'tools',
    categoryLabel: 'Tools & Workflow',
    usage:
      'Primary development environment configured for TypeScript diagnostics, linting, debugging, and rapid full-stack navigation.',
    relatedProjectIds: ['fieldtrack', 'yosti-store', 'astu-lost-found'],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'tools',
    categoryLabel: 'Tools & Workflow',
    usage:
      'Frontend deployment platform for preview environments, clean production builds, and fast global static delivery.',
    relatedProjectIds: ['astu-lost-found'],
  },
];

interface ProcessStage {
  number: string;
  phase: string;
  title: string;
  description: string;
  output: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    phase: 'Discovery',
    title: 'Idea & Problem',
    description:
      'Understand the problem, identify the target users, and define the core purpose of the application before writing a single line of code.',
    output: 'Problem statement · User personas · Core constraints',
    icon: Compass,
  },
  {
    number: '02',
    phase: 'Planning',
    title: 'Scope & Requirements',
    description:
      'Define essential features, clear user requirements, edge cases, and the overall structure so the build stays focused and practical.',
    output: 'Feature map · User stories · Scope boundaries',
    icon: FileText,
  },
  {
    number: '03',
    phase: 'Design',
    title: 'Interface & User Flow',
    description:
      'Plan the interface hierarchy, navigation structure, responsive user experience, and key application interactions.',
    output: 'Layout architecture · Component states · Interaction flow',
    icon: Layers,
  },
  {
    number: '04',
    phase: 'Architecture',
    title: 'Technology & Database Design',
    description:
      'Choose suitable technologies, design clean data schemas, and plan reliable communication between frontend and backend services.',
    output: 'Data models · API contract · Stack selection',
    icon: Database,
  },
  {
    number: '05',
    phase: 'Development',
    title: 'Build & Integrate',
    description:
      'Implement responsive frontend interfaces, backend REST APIs, database persistence, and end-to-end application functionality.',
    output: 'UI implementation · API endpoints · State integration',
    icon: Code2,
  },
  {
    number: '06',
    phase: 'Deployment',
    title: 'Test & Improve',
    description:
      'Test real user workflows, fix edge-case issues, optimize performance and accessibility, and prepare a clean production deployment.',
    output: 'Edge-case testing · Performance pass · Release checklist',
    icon: Rocket,
  },
];

interface JourneyMilestone {
  number: string;
  commitRef: string;
  dateLabel: string;
  title: string;
  description: string;
  tags: string[];
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    number: '01',
    commitRef: 'init(web)',
    dateLabel: 'Milestone 01 · Configurable',
    title: 'Web Foundations',
    description:
      'Built strong fundamentals in semantic HTML, modern CSS layout systems, core JavaScript logic, and disciplined Git version control.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
  },
  {
    number: '02',
    commitRef: 'feat(ui)',
    dateLabel: 'Milestone 02 · Configurable',
    title: 'Modern Frontend Development',
    description:
      'Moved into component-based engineering with React, building reusable UI primitives, responsive interfaces, and structured design systems with Tailwind CSS.',
    tags: ['React', 'Tailwind CSS', 'TypeScript', 'Vite'],
  },
  {
    number: '03',
    commitRef: 'feat(api)',
    dateLabel: 'Milestone 03 · Configurable',
    title: 'Backend Development',
    description:
      'Expanded into server-side engineering—building Node.js and Express.js services, designing clean REST APIs, and integrating persistent databases.',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
  },
  {
    number: '04',
    commitRef: 'arch(stack)',
    dateLabel: 'Milestone 04 · Configurable',
    title: 'Full-Stack Applications',
    description:
      'Connected frontend state, authentication, backend business logic, and database schemas into cohesive end-to-end web systems.',
    tags: ['Full-Stack', 'Mongoose', 'Role-Based Auth', 'Data Persistence'],
  },
  {
    number: '05',
    commitRef: 'ship(apps)',
    dateLabel: 'Milestone 05 · Configurable',
    title: 'Real-World Projects',
    description:
      'Applied engineering principles to solve practical problems—delivering FieldTrack (offline-first sync), Yosti Store (multi-vendor commerce), and ASTU Digital Lost & Found.',
    tags: ['FieldTrack', 'Yosti Store', 'ASTU Lost & Found'],
  },
];

// ============================================================================
// RECOGNIZABLE VECTOR TECHNOLOGY GLYPHS (No Emoji)
// ============================================================================

function TechGlyph({ id, className = 'w-4 h-4' }: { id: string; className?: string }) {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.75" />
          <path d="M10.5 10.5V15.5C10.5 16.6 9.8 17.2 8.7 17.2C8 17.2 7.5 16.9 7.2 16.4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M16.8 11.4C16.3 10.8 15.6 10.5 14.8 10.5C13.7 10.5 13 11.1 13 11.9C13 12.8 13.7 13.2 15 13.6C16.3 14 17 14.5 17 15.6C17 16.6 16.1 17.2 14.9 17.2C13.8 17.2 13 16.8 12.5 16.1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.75" />
          <path d="M6.5 10.5H11.5M9 10.5V17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17.2 11.3C16.7 10.8 16 10.5 15.2 10.5C14.1 10.5 13.4 11.1 13.4 11.9C13.4 12.8 14.1 13.2 15.4 13.6C16.7 14 17.4 14.5 17.4 15.5C17.4 16.5 16.5 17.1 15.3 17.1C14.2 17.1 13.4 16.7 12.9 16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M16 7.5H8.5L9 11.5H15L14.5 15.5L12 16.3L9.5 15.5L9.3 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M8 7.5H16L15.4 11.5H9M15.4 11.5L14.8 15.5L12 16.4L9.2 15.5L9 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 6C9.3 6 7.6 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.3 12.4 9.9C13.4 10.9 14.5 12 17 12C19.7 12 21.4 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.7 16.6 8.1C15.6 7.1 14.5 6 12 6ZM7 12C4.3 12 2.6 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.4 16.9 9.5 18 12 18C14.7 18 16.4 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.7 11.6 14.1C10.6 13.1 9.5 12 7 12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M20.5 5L12 20.5L3.5 5L12 7.5L20.5 5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M14.5 4L10.5 11.5H13.5L11.5 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'expressjs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="currentColor" strokeWidth="1.75" />
          <path d="M6.5 12H10.5M6.5 9.5H11M6.5 14.5H11M13.5 9.5L17.5 14.5M17.5 9.5L13.5 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.5C12 2.5 17 7.2 17 13C17 16.7 14.5 19.3 12 20.8C9.5 19.3 7 16.7 7 13C7 7.2 12 2.5 12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M12 8.5V21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'postgresql':
      return <Database className={className} />;
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M13.2 3.2L5.5 13.5H12L10.8 20.8L18.5 10.5H12L13.2 3.2Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mongoose':
      return <Database className={className} />;
    case 'rest-apis':
      return <Server className={className} />;
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'vscode':
      return <Terminal className={className} />;
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 4L21 19.5H3L12 4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    default:
      return <Wrench className={className} />;
  }
}

// ============================================================================
// PURE-TYPESCRIPT PDF 1.4 GENERATOR FOR DOWNLOADABLE CV
// ============================================================================

function toWinAnsiSafe(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|')
    .replace(/\u2022/g, '-')
    .replace(/[^\x20-\x7E]/g, '');
}

function escapePdfLiteral(input: string): string {
  return toWinAnsiSafe(input)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapPdfLines(text: string, maxChars: number): string[] {
  const words = toWinAnsiSafe(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function generateCvPdfBlob(): Blob {
  const PAGE_W = 595;
  const PAGE_H = 842;
  const MARGIN_X = 46;
  const TOP_Y = 794;
  const BOTTOM_Y = 52;

  const pages: string[][] = [[]];
  let pageIdx = 0;
  let y = TOP_Y;

  const ensureSpace = (neededPt: number) => {
    if (y - neededPt < BOTTOM_Y) {
      pages.push([]);
      pageIdx += 1;
      y = TOP_Y;
    }
  };

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    rgb: [number, number, number]
  ) => {
    pages[pageIdx].push(
      `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfLiteral(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb: [number, number, number], width = 0.6) => {
    pages[pageIdx].push(
      `${rgb[0]} ${rgb[1]} ${rgb[2]} RG ${width} w ${MARGIN_X} ${yPos} m ${PAGE_W - MARGIN_X} ${yPos} l S`
    );
  };

  const addHeading = (title: string) => {
    ensureSpace(30);
    y -= 8;
    drawText(title.toUpperCase(), MARGIN_X, y, 'F2', 10, [0.486, 0.227, 0.929]);
    y -= 6;
    drawRule(y, [0.84, 0.84, 0.88], 0.6);
    y -= 14;
  };

  const addParagraph = (
    text: string,
    font: 'F1' | 'F2' = 'F1',
    size = 9.5,
    leading = 13.5,
    indent = 0,
    rgb: [number, number, number] = [0.18, 0.18, 0.22]
  ) => {
    const maxChars = Math.floor((PAGE_W - MARGIN_X * 2 - indent) / (size * 0.51));
    const lines = wrapPdfLines(text, maxChars);
    for (const line of lines) {
      ensureSpace(leading);
      drawText(line, MARGIN_X + indent, y, font, size, rgb);
      y -= leading;
    }
  };

  // Document Header
  drawText(PORTFOLIO_CONFIG.name.toUpperCase(), MARGIN_X, y, 'F2', 20, [0.06, 0.06, 0.09]);
  y -= 18;
  drawText(
    `${PORTFOLIO_CONFIG.role} | Computer Science Student`,
    MARGIN_X,
    y,
    'F2',
    11,
    [0.486, 0.227, 0.929]
  );
  y -= 15;
  addParagraph(
    `${PORTFOLIO_CONFIG.location}  |  ${PORTFOLIO_CONFIG.email}  |  Phone: ${PORTFOLIO_CONFIG.phone}`,
    'F1',
    9,
    12.5,
    0,
    [0.32, 0.32, 0.38]
  );
  addParagraph(
    `GitHub: ${PORTFOLIO_CONFIG.githubUrl ?? ''}  |  LinkedIn: ${PORTFOLIO_CONFIG.linkedinUrl ?? ''}`,
    'F1',
    9,
    12.5,
    0,
    [0.32, 0.32, 0.38]
  );
  y -= 2;
  drawRule(y, [0.486, 0.227, 0.929], 1.1);
  y -= 12;

  // Professional Summary
  addHeading('Professional Summary');
  addParagraph(
    `${PORTFOLIO_CONFIG.professionalSummary} Passionate about solving real-world problems through technology, writing maintainable code, and continuously improving software development skills.`
  );
  y -= 4;

  // Technical Skills
  addHeading('Technical Skills');
  addParagraph('Frontend: HTML5, CSS3, JavaScript, TypeScript, React, Tailwind CSS, Vite');
  addParagraph('Backend: Node.js, Express.js, RESTful APIs');
  addParagraph('Database: MongoDB, Mongoose, PostgreSQL, Supabase');
  addParagraph('Tools & Workflow: Git, GitHub, VS Code, Vercel');
  addParagraph(
    'Practices: Responsive Web Design, Authentication, Role-Based Access Control, Offline-First Applications, API Integration'
  );
  y -= 4;

  // Projects
  addHeading('Selected Projects');
  for (const proj of PROJECTS) {
    ensureSpace(58);
    drawText(`${proj.name} - ${proj.title}`, MARGIN_X, y, 'F2', 10.5, [0.07, 0.07, 0.1]);
    y -= 13;
    addParagraph(`Technologies: ${proj.stack.join(', ')}`, 'F1', 8.8, 12, 0, [0.4, 0.4, 0.46]);
    for (const hl of proj.highlights.slice(0, 4)) {
      addParagraph(`- ${hl}`, 'F1', 9.2, 13, 8);
    }
    const linksLine = [
      proj.liveUrl ? `Demo: ${proj.liveUrl}` : null,
      proj.githubUrl ? `GitHub: ${proj.githubUrl}` : null,
    ]
      .filter(Boolean)
      .join('  |  ');
    if (linksLine) {
      addParagraph(linksLine, 'F1', 8.5, 12, 8, [0.35, 0.35, 0.42]);
    }
    y -= 5;
  }

  // Education
  addHeading('Education');
  addParagraph(PORTFOLIO_CONFIG.education, 'F2', 10, 13.5, 0, [0.07, 0.07, 0.1]);
  addParagraph(PORTFOLIO_CONFIG.university, 'F1', 9.5, 13);
  y -= 4;

  // Core Competencies
  addHeading('Core Competencies');
  for (const comp of PORTFOLIO_CONFIG.coreCompetencies) {
    addParagraph(`- ${comp}`, 'F1', 9.2, 13, 8);
  }

  // Assemble PDF 1.4 binary with exact xref byte offsets
  const encoder = new TextEncoder();
  const objects: string[] = [];

  const pageObjStart = 5;
  const kidsRefs = pages.map((_, i) => `${pageObjStart + i * 2} 0 R`).join(' ');

  objects.push(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs}] /Count ${pages.length} >>\nendobj\n`);
  objects.push(
    `3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n`
  );
  objects.push(
    `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n`
  );

  pages.forEach((cmds, idx) => {
    const pageNum = pageObjStart + idx * 2;
    const contentNum = pageNum + 1;
    const streamData = cmds.join('\n');
    const streamByteLen = encoder.encode(streamData).length;
    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${streamByteLen} >>\nstream\n${streamData}\nendstream\nendobj\n`
    );
  });

  const header = '%PDF-1.4\n';
  let offset = encoder.encode(header).length;
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(offset);
    offset += encoder.encode(obj).length;
  }

  const xrefStart = offset;
  const xrefRows = [
    'xref',
    `0 ${objects.length + 1}`,
    '0000000000 65535 f ',
    ...offsets.slice(1).map((off) => `${String(off).padStart(10, '0')} 00000 n `),
  ].join('\n');

  const trailer = `\ntrailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  const pdfString = header + objects.join('') + xrefRows + trailer;

  return new Blob([encoder.encode(pdfString)], { type: 'application/pdf' });
}

// ============================================================================
// RESILIENT EDITORIAL IMAGE COMPONENT (Zero-Broken-Image Policy)
// ============================================================================

function EditorialImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
  className?: string;
  imgClassName?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between p-6 bg-gradient-to-br from-[#14141B] via-[#1B1829] to-[#09090B] text-[#FAFAFA] ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-mono text-xs text-[#A78BFA] tracking-wider">{fallbackSubtitle}</span>
        <div>
          <Layers className="w-6 h-6 text-[#8B5CF6] mb-3" />
          <p className="font-display text-xl font-semibold tracking-tight">{fallbackTitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#14141B] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

// ============================================================================
// HERO ORBITAL ARCHITECTURE VISUAL (Secondary to Typography)
// ============================================================================

interface OrbitToken {
  id: string;
  label: string;
  angleDeg: number;
}

const ORBIT_FRONTEND: OrbitToken[] = [
  { id: 'react', label: 'React', angleDeg: 18 },
  { id: 'typescript', label: 'TypeScript', angleDeg: 90 },
  { id: 'javascript', label: 'JavaScript', angleDeg: 162 },
  { id: 'html5', label: 'HTML5', angleDeg: 234 },
  { id: 'css3', label: 'CSS3', angleDeg: 306 },
];

const ORBIT_BACKEND: OrbitToken[] = [
  { id: 'nodejs', label: 'Node.js', angleDeg: 35 },
  { id: 'expressjs', label: 'Express.js', angleDeg: 125 },
  { id: 'mongodb', label: 'MongoDB', angleDeg: 215 },
  { id: 'rest-apis', label: 'REST API', angleDeg: 305 },
];

const ORBIT_TOOLS: OrbitToken[] = [
  { id: 'git', label: 'Git', angleDeg: 0 },
  { id: 'github', label: 'GitHub', angleDeg: 90 },
  { id: 'vscode', label: 'VS Code', angleDeg: 180 },
  { id: 'vite', label: 'Vite', angleDeg: 270 },
];

function OrbitRing({
  sizePx,
  durationSec,
  reverse = false,
  tokens,
  ringLabel,
  reducedMotion,
}: {
  sizePx: number;
  durationSec: number;
  reverse?: boolean;
  tokens: OrbitToken[];
  ringLabel: string;
  reducedMotion: boolean | null;
}) {
  const radius = sizePx / 2;

  return (
    <motion.div
      aria-label={ringLabel}
      style={{ width: sizePx, height: sizePx }}
      animate={reducedMotion ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={
        reducedMotion
          ? undefined
          : { duration: durationSec, repeat: Infinity, ease: 'linear' }
      }
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-300/80 dark:border-[#292932]"
    >
      {tokens.map((token) => {
        const rad = (token.angleDeg * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        return (
          <div
            key={token.id}
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={reducedMotion ? undefined : { rotate: reverse ? 360 : -360 }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: durationSec, repeat: Infinity, ease: 'linear' }
              }
              title={token.label}
              className="group relative flex items-center justify-center w-9 h-9 rounded-lg bg-white/95 dark:bg-[#14141B]/95 border border-zinc-200 dark:border-[#292932] text-zinc-700 dark:text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] shadow-sm transition-colors duration-200"
            >
              <TechGlyph id={token.id} className="w-4 h-4" />
              <span className="sr-only">{token.label}</span>
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

function HeroTechnicalDiagram({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[470px] rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white/80 dark:bg-[#111116]/90 overflow-hidden flex flex-col justify-between p-6">
      {/* Subtle coordinate grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 48%, rgba(139, 92, 246, 0.16), transparent 62%), linear-gradient(to right, rgba(161, 161, 170, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(161, 161, 170, 0.08) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 36px 36px, 36px 36px',
        }}
      />

      {/* Top micro-legend */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-[#A1A1AA]">
        <span>Systems Architecture</span>
        <span className="text-[#7C3AED] dark:text-[#A78BFA]">Frontend · Backend · Tooling</span>
      </div>

      {/* Three Layered Circular Orbits */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-4">
        <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px]">
          {/* Outer Orbit — Frontend */}
          <div className="hidden sm:block">
            <OrbitRing
              sizePx={340}
              durationSec={58}
              tokens={ORBIT_FRONTEND}
              ringLabel="Frontend technologies orbit"
              reducedMotion={reducedMotion}
            />
            <OrbitRing
              sizePx={234}
              durationSec={44}
              reverse
              tokens={ORBIT_BACKEND}
              ringLabel="Backend technologies orbit"
              reducedMotion={reducedMotion}
            />
            <OrbitRing
              sizePx={136}
              durationSec={32}
              tokens={ORBIT_TOOLS}
              ringLabel="Developer tools orbit"
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Scaled Orbit sizing for narrow mobile viewports */}
          <div className="sm:hidden">
            <OrbitRing
              sizePx={282}
              durationSec={58}
              tokens={ORBIT_FRONTEND}
              ringLabel="Frontend technologies orbit"
              reducedMotion={reducedMotion}
            />
            <OrbitRing
              sizePx={196}
              durationSec={44}
              reverse
              tokens={ORBIT_BACKEND}
              ringLabel="Backend technologies orbit"
              reducedMotion={reducedMotion}
            />
            <OrbitRing
              sizePx={116}
              durationSec={32}
              tokens={ORBIT_TOOLS}
              ringLabel="Developer tools orbit"
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Center Core Portrait Anchor */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-zinc-900 dark:bg-[#14141B] border-2 border-[#8B5CF6]/70 overflow-hidden shadow-md">
            <img
              src={PORTFOLIO_CONFIG.portraitImage}
              alt="Chala Ashenafi"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Bottom clean unboxed layer key */}
      <div className="relative z-10 grid grid-cols-3 gap-3 pt-4 border-t border-zinc-200/80 dark:border-[#292932] text-xs">
        <div>
          <p className="font-mono text-[11px] text-[#7C3AED] dark:text-[#A78BFA]">Outer Orbit</p>
          <p className="text-zinc-600 dark:text-[#A1A1AA] truncate">React · TS · UI</p>
        </div>
        <div>
          <p className="font-mono text-[11px] text-[#7C3AED] dark:text-[#A78BFA]">Middle Orbit</p>
          <p className="text-zinc-600 dark:text-[#A1A1AA] truncate">Node · Mongo · API</p>
        </div>
        <div>
          <p className="font-mono text-[11px] text-[#7C3AED] dark:text-[#A78BFA]">Inner Orbit</p>
          <p className="text-zinc-600 dark:text-[#A1A1AA] truncate">Git · Vite · Code</p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION (Single-File Portfolio Architecture)
// ============================================================================

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  // Theme State (Persisted in localStorage, defaults to Dark editorial charcoal)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem('chala-portfolio-theme');
    return stored === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('chala-portfolio-theme', theme);
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  // Navigation & Scroll State
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Modules State
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedTechId, setSelectedTechId] = useState<string>('typescript');
  const [techCategoryFilter, setTechCategoryFilter] = useState<'all' | TechCategoryKey>('all');
  const [activeProcessIndex, setActiveProcessIndex] = useState<number>(0);

  // Modals / Notices for configurable external links & CV
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [configNotice, setConfigNotice] = useState<string | null>(null);

  // Contact Form State & Validation
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactErrors, setContactErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [contactDraftReady, setContactDraftReady] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const processRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll listener for sticky header background & active section tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds: SectionId[] = [
        'home',
        'projects',
        'stack',
        'process',
        'journey',
        'about',
        'contact',
      ];
      const offset = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= offset) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Process Stage Scroll Highlight Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-process-index'));
            if (!Number.isNaN(idx)) {
              setActiveProcessIndex(idx);
            }
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.1 }
    );

    processRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // ESC key closes open modals cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setCvModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Auto-dismiss transient config notice
  useEffect(() => {
    if (!configNotice) return;
    const t = window.setTimeout(() => setConfigNotice(null), 4200);
    return () => window.clearTimeout(t);
  }, [configNotice]);

  const scrollToSection = (id: SectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleConfigurableLink = (url: string | null, label: string) => {
    if (url) {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
      return;
    }
    setConfigNotice(`${label} is configurable in PORTFOLIO_CONFIG inside src/App.tsx.`);
  };

  const downloadCvPdf = () => {
    if (PORTFOLIO_CONFIG.cvUrl) {
      handleConfigurableLink(PORTFOLIO_CONFIG.cvUrl, 'CV download link');
      return;
    }
    const blob = generateCvPdfBlob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Chala_Ashenafi_CV.pdf';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleCvAction = () => {
    downloadCvPdf();
    setConfigNotice('Downloaded Chala_Ashenafi_CV.pdf');
  };

  const selectedTech = useMemo(
    () => TECHNOLOGIES.find((t) => t.id === selectedTechId) ?? TECHNOLOGIES[0],
    [selectedTechId]
  );

  const visibleCategories = useMemo(
    () =>
      techCategoryFilter === 'all'
        ? TECH_CATEGORIES
        : TECH_CATEGORIES.filter((cat) => cat.key === techCategoryFilter),
    [techCategoryFilter]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setConfigNotice(`Direct email: ${PORTFOLIO_CONFIG.email}`);
    }
  };

  const validateAndPrepareMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: string; email?: string; message?: string } = {};

    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();

    if (trimmedName.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (trimmedMessage.length < 12) {
      errors.message = 'Please share a brief message (at least 12 characters).';
    }

    setContactErrors(errors);
    if (Object.keys(errors).length === 0) {
      setContactDraftReady(true);
    } else {
      setContactDraftReady(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\nMessage:\n${contactMessage.trim()}`
    );
    return `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    const formatted = `To: ${PORTFOLIO_CONFIG.email}\nFrom: ${contactName.trim()} (${contactEmail.trim()})\n\n${contactMessage.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setConfigNotice('Copy is unavailable in this browser context; use the mail draft link instead.');
    }
  };

  const activeStage = PROCESS_STAGES[activeProcessIndex] ?? PROCESS_STAGES[0];
  const ActiveStageIcon = activeStage.icon;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFC] text-[#111116] dark:bg-[#09090B] dark:text-[#FAFAFA] transition-colors duration-200 overflow-x-clip">
        {/* Ambient Subtle Radial Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(60% 40% at 75% 8%, rgba(139, 92, 246, 0.11), transparent 70%), radial-gradient(45% 35% at 15% 65%, rgba(139, 92, 246, 0.06), transparent 70%)'
                : 'radial-gradient(60% 40% at 75% 8%, rgba(139, 92, 246, 0.08), transparent 70%), radial-gradient(45% 35% at 15% 65%, rgba(139, 92, 246, 0.04), transparent 70%)',
          }}
        />

        {/* Skip Link for Keyboard Accessibility */}
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#8B5CF6] focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        {/* ====================================================================
            01. STICKY EDITORIAL NAVIGATION (3-Zone Top Bar Contract)
            ==================================================================== */}
        <header
          className={`print:hidden sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
            scrolled
              ? 'bg-[#FAFAFC]/90 dark:bg-[#09090B]/90 backdrop-blur-md border-zinc-200/80 dark:border-[#292932]'
              : 'bg-transparent border-transparent'
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="font-display text-base sm:text-lg font-semibold tracking-tight text-zinc-900 dark:text-[#FAFAFA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
            >
              Chala Ashenafi
            </a>

            {/* Zone 2: Numbered Navigation Links */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`relative py-1 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded ${
                      isActive
                        ? 'text-zinc-950 dark:text-[#FAFAFA]'
                        : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#7C3AED] dark:text-[#A78BFA] mr-1.5">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#8B5CF6] rounded-full"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Theme Toggle + Primary Action (+ Mobile Menu Button) */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-[#292932] bg-white/80 dark:bg-[#14141B] text-zinc-700 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] hover:border-[#8B5CF6]/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8B5CF6]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-[#292932] bg-white/80 dark:bg-[#14141B] text-zinc-800 dark:text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="lg:hidden border-t border-zinc-200 dark:border-[#292932] bg-[#FAFAFC]/98 dark:bg-[#09090B]/98 backdrop-blur-md"
              >
                <div className="max-w-[1200px] mx-auto px-5 py-4 flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`flex items-center justify-between w-full px-3 py-3 rounded-lg text-left text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#8B5CF6]/10 text-[#7C3AED] dark:text-[#A78BFA]'
                            : 'text-zinc-700 dark:text-[#A1A1AA] hover:bg-zinc-100 dark:hover:bg-[#14141B]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA]">
                            {item.index}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 opacity-60" />
                      </button>
                    );
                  })}
                  <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-[#292932] flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="flex-1 py-2.5 px-4 rounded-lg bg-[#8B5CF6] text-white text-sm font-semibold"
                    >
                      Let&apos;s Talk
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        handleCvAction();
                      }}
                      className="py-2.5 px-4 rounded-lg border border-zinc-300 dark:border-[#292932] text-sm font-medium"
                    >
                      CV
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Non-intrusive Configurable Link Toast */}
        <AnimatePresence>
          {configNotice && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              role="status"
              className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] px-4 py-3 shadow-lg flex items-start gap-3"
            >
              <span className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mt-0.5">
                Config
              </span>
              <p className="text-xs text-zinc-700 dark:text-[#A1A1AA] leading-relaxed flex-1">
                {configNotice}
              </p>
              {configNotice.includes('Chala_Ashenafi_CV.pdf') && (
                <button
                  type="button"
                  onClick={() => {
                    setConfigNotice(null);
                    setCvModalOpen(true);
                  }}
                  className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline whitespace-nowrap shrink-0"
                >
                  Preview CV
                </button>
              )}
              <button
                type="button"
                onClick={() => setConfigNotice(null)}
                aria-label="Dismiss notice"
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="relative z-10 print:hidden">
          {/* ==================================================================
              01. HERO — EDITORIAL ENGINEERING INTRODUCTION
              ================================================================== */}
          <section
            id="home"
            className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Introduction */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 flex flex-col justify-between py-2"
              >
                <div>
                  {/* Unboxed Editorial Kicker */}
                  <p className="font-mono text-xs sm:text-[13px] tracking-wide text-zinc-600 dark:text-[#A1A1AA] mb-5">
                    <span>Full-Stack Developer</span>
                    <span className="mx-2 text-[#8B5CF6]" aria-hidden="true">
                      ·
                    </span>
                    <span>Computer Science &amp; Technology Student</span>
                  </p>

                  {/* Prominent Name Signature */}
                  <p className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                    Chala Ashenafi
                  </p>

                  {/* Display Headline */}
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-tight leading-[1.06] text-zinc-950 dark:text-[#FAFAFA] text-balance mb-6">
                    Building digital systems.{' '}
                    <span className="text-zinc-500 dark:text-[#A1A1AA]">
                      Turning ideas into reality.
                    </span>
                  </h1>

                  {/* Introduction Copy */}
                  <p className="text-base sm:text-lg text-zinc-600 dark:text-[#A1A1AA] leading-relaxed max-w-[60ch] mb-8">
                    I&apos;m a Full-Stack Developer passionate about building modern web
                    applications, solving practical problems, and transforming ideas into reliable
                    digital products.
                  </p>

                  {/* Primary & Secondary CTAs */}
                  <div className="flex flex-wrap items-center gap-3.5 mb-10">
                    <button
                      type="button"
                      onClick={() => scrollToSection('projects')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8B5CF6]"
                    >
                      <span>Explore Projects</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleCvAction}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-300 dark:border-[#292932] bg-white dark:bg-[#14141B] hover:border-[#8B5CF6]/70 text-zinc-900 dark:text-[#FAFAFA] text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                    >
                      <Download className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                      <span>Download CV</span>
                    </button>
                  </div>
                </div>

                {/* Secondary Social Links Bar */}
                <div className="pt-6 border-t border-zinc-200 dark:border-[#292932] flex flex-wrap items-center gap-6 text-sm">
                  {PORTFOLIO_CONFIG.githubUrl ? (
                    <a
                      href={PORTFOLIO_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                    >
                      <Github className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleConfigurableLink(PORTFOLIO_CONFIG.githubUrl, 'GitHub URL')}
                      className="inline-flex items-center gap-2 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                    >
                      <Github className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                      <span>GitHub</span>
                    </button>
                  )}

                  {PORTFOLIO_CONFIG.linkedinUrl ? (
                    <a
                      href={PORTFOLIO_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                    >
                      <Linkedin className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                      <span>LinkedIn</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handleConfigurableLink(PORTFOLIO_CONFIG.linkedinUrl, 'LinkedIn URL')
                      }
                      className="inline-flex items-center gap-2 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                    >
                      <Linkedin className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                      <span>LinkedIn</span>
                    </button>
                  )}

                  <a
                    href={`mailto:${PORTFOLIO_CONFIG.email}`}
                    className="inline-flex items-center gap-2 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                  >
                    <Mail className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                    <span>Email</span>
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Secondary Technical Orbit Architecture */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5"
              >
                <HeroTechnicalDiagram reducedMotion={prefersReducedMotion} />
              </motion.div>
            </div>
          </section>

          {/* ==================================================================
              02. SELECTED PROJECTS — ENGINEERING CASE STUDIES
              ================================================================== */}
          <section
            id="projects"
            className="border-t border-zinc-200 dark:border-[#292932] bg-zinc-50/70 dark:bg-[#111116]/60 py-20 lg:py-28"
          >
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                <div>
                  <p className="font-mono text-xs tracking-wide text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                    02 · Selected Work
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] text-balance">
                    Selected projects. Real engineering.
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA] max-w-md leading-relaxed">
                  A collection of applications built to solve practical problems through thoughtful
                  design, modern technologies, and reliable software architecture.
                </p>
              </div>

              <div className="space-y-10">
                {PROJECTS.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="group rounded-2xl border border-zinc-200 dark:border-[#292932] hover:border-[#8B5CF6]/60 bg-white dark:bg-[#14141B] overflow-hidden transition-all duration-200"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                      {/* Visual Column */}
                      <div className="lg:col-span-6 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-[#292932]">
                        <EditorialImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          fallbackSubtitle={`${project.number} · ${project.category}`}
                          className="w-full h-64 sm:h-80 lg:h-full min-h-[280px]"
                          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Content Column */}
                      <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                        <div>
                          {/* Unboxed Metadata */}
                          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA] mb-3">
                            <span className="text-[#7C3AED] dark:text-[#A78BFA] font-medium">
                              Project {project.number}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.category}</span>
                          </div>

                          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] mb-1">
                            {project.name}
                          </h3>
                          <p className="text-sm font-medium text-zinc-500 dark:text-[#A1A1AA] mb-4">
                            {project.title}
                          </p>

                          <p className="text-sm sm:text-[15px] text-zinc-700 dark:text-[#D4D4D8] leading-relaxed mb-6">
                            {project.summary}
                          </p>

                          {/* Engineering Highlights */}
                          <div className="mb-6">
                            <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] mb-2.5">
                              Engineering Highlights
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-zinc-600 dark:text-[#A1A1AA]">
                              {project.highlights.slice(0, 6).map((hl) => (
                                <li key={hl} className="flex items-start gap-2">
                                  <span
                                    className="mt-1.5 w-1 h-1 rounded-full bg-[#8B5CF6] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Technology Stack (Clean Unboxed Monospace List) */}
                          <div>
                            <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] mb-1.5">
                              Architecture Stack
                            </p>
                            <p className="font-mono text-xs text-zinc-800 dark:text-[#E4E4E7] leading-relaxed">
                              {project.stack.join(' · ')}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-5 border-t border-zinc-200 dark:border-[#292932] flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                          >
                            <span>Read Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>

                          <div className="flex items-center gap-4 text-xs font-medium">
                            {project.liveUrl ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-[#A1A1AA] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] whitespace-nowrap shrink-0 transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Live Demo</span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleConfigurableLink(
                                    project.liveUrl,
                                    `${project.name} Live Demo link`
                                  )
                                }
                                className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-[#71717A] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] whitespace-nowrap shrink-0 transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Live Demo</span>
                              </button>
                            )}
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-[#A1A1AA] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] whitespace-nowrap shrink-0 transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>GitHub</span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleConfigurableLink(
                                    project.githubUrl,
                                    `${project.name} GitHub repository link`
                                  )
                                }
                                className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-[#71717A] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] whitespace-nowrap shrink-0 transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>GitHub</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ==================================================================
              03. INTERACTIVE TECHNOLOGY STACK — TECHNICAL SWITCHBOARD
              ================================================================== */}
          <section id="stack" className="border-t border-zinc-200 dark:border-[#292932] py-20 lg:py-28">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div>
                  <p className="font-mono text-xs tracking-wide text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                    03 · The Stack
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] text-balance">
                    Technologies I use to build.
                  </h2>
                </div>

                {/* Interactive Category Filter Control */}
                <div
                  role="tablist"
                  aria-label="Filter technologies by category"
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-[#292932] bg-zinc-100/80 dark:bg-[#111116]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={techCategoryFilter === 'all'}
                    onClick={() => setTechCategoryFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      techCategoryFilter === 'all'
                        ? 'bg-white dark:bg-[#14141B] text-zinc-950 dark:text-[#FAFAFA] shadow-sm'
                        : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    All Stack
                  </button>
                  {TECH_CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={techCategoryFilter === cat.key}
                      onClick={() => setTechCategoryFilter(cat.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        techCategoryFilter === cat.key
                          ? 'bg-white dark:bg-[#14141B] text-zinc-950 dark:text-[#FAFAFA] shadow-sm'
                          : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Switchboard Matrix */}
                <div className="lg:col-span-7 space-y-8">
                  {visibleCategories.map((cat) => {
                    const items = TECHNOLOGIES.filter((t) => t.category === cat.key);
                    return (
                      <div key={cat.key}>
                        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-[#292932] pb-2.5 mb-4">
                          <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-[#FAFAFA]">
                            <span className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mr-2">
                              {cat.number}
                            </span>
                            {cat.label}
                          </h3>
                          <span className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                            {items.length} tools
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {items.map((tech, idx) => {
                            const isSelected = tech.id === selectedTech.id;
                            return (
                              <motion.button
                                key={tech.id}
                                type="button"
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.25, delay: idx * 0.03 }}
                                onClick={() => setSelectedTechId(tech.id)}
                                aria-pressed={isSelected}
                                className={`group flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                                  isSelected
                                    ? 'border-[#8B5CF6] bg-[#8B5CF6]/10 text-zinc-950 dark:text-[#FAFAFA]'
                                    : 'border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-zinc-700 dark:text-[#A1A1AA] hover:border-[#8B5CF6]/50 hover:text-zinc-950 dark:hover:text-[#FAFAFA]'
                                }`}
                              >
                                <span
                                  className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-colors ${
                                    isSelected
                                      ? 'bg-[#8B5CF6] text-white'
                                      : 'bg-zinc-100 dark:bg-[#1B1B24] text-zinc-700 dark:text-[#A1A1AA] group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]'
                                  }`}
                                >
                                  <TechGlyph id={tech.id} className="w-4 h-4" />
                                </span>
                                <span className="text-xs sm:text-sm font-medium truncate">
                                  {tech.name}
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sticky Interactive Inspector Panel */}
                <div className="lg:col-span-5 lg:sticky lg:top-24">
                  <div className="rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-6 sm:p-8">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-[#A1A1AA] pb-4 mb-6 border-b border-zinc-200 dark:border-[#292932]">
                      <span>Selected Technology</span>
                      <span className="text-[#7C3AED] dark:text-[#A78BFA]">
                        {selectedTech.categoryLabel}
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedTech.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                      >
                        <div className="flex items-center gap-4 mb-5">
                          <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 flex items-center justify-center text-[#7C3AED] dark:text-[#A78BFA]">
                            <TechGlyph id={selectedTech.id} className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-[#FAFAFA]">
                              {selectedTech.name}
                            </h3>
                            <p className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                              Category · {selectedTech.categoryLabel}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm sm:text-[15px] text-zinc-700 dark:text-[#D4D4D8] leading-relaxed mb-7">
                          {selectedTech.usage}
                        </p>

                        <div className="pt-5 border-t border-zinc-200 dark:border-[#292932]">
                          <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] mb-3">
                            Applied in Projects
                          </p>
                          <div className="space-y-2">
                            {selectedTech.relatedProjectIds.map((pid) => {
                              const proj = PROJECTS.find((p) => p.id === pid);
                              if (!proj) return null;
                              return (
                                <button
                                  key={proj.id}
                                  type="button"
                                  onClick={() => setSelectedProject(proj)}
                                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-[#292932] hover:border-[#8B5CF6]/60 bg-zinc-50/70 dark:bg-[#111116] text-left transition-colors group"
                                >
                                  <div>
                                    <span className="font-mono text-[11px] text-[#7C3AED] dark:text-[#A78BFA] mr-2">
                                      {proj.number}
                                    </span>
                                    <span className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-[#FAFAFA]">
                                      {proj.name}
                                    </span>
                                  </div>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#8B5CF6] transition-colors" />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================================
              04. ENGINEERING PROCESS — STICKY SCROLL PRESENTATION
              ================================================================== */}
          <section
            id="process"
            className="border-t border-zinc-200 dark:border-[#292932] bg-zinc-50/70 dark:bg-[#111116]/60 py-20 lg:py-28"
          >
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="mb-14">
                <p className="font-mono text-xs tracking-wide text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                  04 · Engineering Process
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] text-balance">
                  From raw idea to working product.
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Desktop Sticky Stage Spotlight & Progress */}
                <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
                  <div className="rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-8">
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-500 dark:text-[#A1A1AA] mb-4">
                      <span>Active Stage</span>
                      <span className="text-[#7C3AED] dark:text-[#A78BFA]">
                        {activeStage.number} / 06
                      </span>
                    </div>

                    {/* Progress Indicator Bar */}
                    <div className="w-full h-1 bg-zinc-200 dark:bg-[#292932] rounded-full overflow-hidden mb-8">
                      <motion.div
                        className="h-full bg-[#8B5CF6]"
                        animate={{ width: `${((activeProcessIndex + 1) / PROCESS_STAGES.length) * 100}%` }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                      />
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStage.number}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 flex items-center justify-center text-[#7C3AED] dark:text-[#A78BFA] mb-5">
                          <ActiveStageIcon className="w-5 h-5" />
                        </div>
                        <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-1">
                          {activeStage.number} — {activeStage.phase}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-[#FAFAFA] mb-3">
                          {activeStage.title}
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed mb-6">
                          {activeStage.description}
                        </p>
                        <div className="pt-4 border-t border-zinc-200 dark:border-[#292932]">
                          <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] mb-1">
                            Key Deliverables
                          </p>
                          <p className="font-mono text-xs text-zinc-800 dark:text-[#E4E4E7]">
                            {activeStage.output}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Quick Stage Index Selector */}
                    <div className="grid grid-cols-6 gap-2 mt-8 pt-6 border-t border-zinc-200 dark:border-[#292932]">
                      {PROCESS_STAGES.map((st, idx) => (
                        <button
                          key={st.number}
                          type="button"
                          onClick={() => {
                            setActiveProcessIndex(idx);
                            processRefs.current[idx]?.scrollIntoView({
                              behavior: prefersReducedMotion ? 'auto' : 'smooth',
                              block: 'center',
                            });
                          }}
                          className={`py-2 rounded-lg font-mono text-xs transition-colors ${
                            idx === activeProcessIndex
                              ? 'bg-[#8B5CF6] text-white font-semibold'
                              : 'bg-zinc-100 dark:bg-[#1B1B24] text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-white'
                          }`}
                        >
                          {st.number}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Six Scrollable Stages (Vertical Timeline on Mobile) */}
                <div className="lg:col-span-7 space-y-5">
                  {PROCESS_STAGES.map((stage, idx) => {
                    const isActive = idx === activeProcessIndex;
                    const Icon = stage.icon;
                    return (
                      <div
                        key={stage.number}
                        ref={(el) => {
                          processRefs.current[idx] = el;
                        }}
                        data-process-index={idx}
                        onClick={() => setActiveProcessIndex(idx)}
                        className={`cursor-pointer rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
                          isActive
                            ? 'border-[#8B5CF6] bg-white dark:bg-[#14141B] shadow-sm'
                            : 'border-zinc-200 dark:border-[#292932] bg-white/70 dark:bg-[#14141B]/60 hover:border-[#8B5CF6]/50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${
                                isActive
                                  ? 'bg-[#8B5CF6] text-white'
                                  : 'bg-zinc-100 dark:bg-[#1B1B24] text-zinc-600 dark:text-[#A1A1AA]'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div>
                              <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA]">
                                {stage.number} — {stage.phase}
                              </p>
                              <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                                {stage.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed mb-3">
                          {stage.description}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA]">
                          {stage.output}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================================
              05. DEVELOPMENT JOURNEY — GIT-LOG STYLE TIMELINE
              ================================================================== */}
          <section id="journey" className="border-t border-zinc-200 dark:border-[#292932] py-20 lg:py-28">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="mb-14">
                <p className="font-mono text-xs tracking-wide text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                  05 · Development Journey
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] text-balance">
                  Learning. Building. Improving.
                </h2>
              </div>

              <div className="relative pl-6 sm:pl-10">
                {/* Git Commit Vertical Rail */}
                <div
                  aria-hidden="true"
                  className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#8B5CF6] via-[#8B5CF6]/45 to-zinc-300 dark:to-[#292932]"
                />

                <div className="space-y-8">
                  {JOURNEY_MILESTONES.map((milestone, idx) => (
                    <motion.div
                      key={milestone.number}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="relative"
                    >
                      {/* Commit Marker */}
                      <div
                        aria-hidden="true"
                        className="absolute -left-[22px] sm:-left-[34px] top-6 w-5 h-5 rounded-full bg-[#FAFAFC] dark:bg-[#09090B] border-2 border-[#8B5CF6] flex items-center justify-center"
                      >
                        <GitCommitHorizontal className="w-3 h-3 text-[#8B5CF6]" />
                      </div>

                      <div className="rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span className="text-[#7C3AED] dark:text-[#A78BFA] font-medium">
                              {milestone.number}
                            </span>
                            <span className="text-zinc-400" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-zinc-600 dark:text-[#A1A1AA]">
                              {milestone.commitRef}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                            {milestone.dateLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-[#FAFAFA] mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-[#A1A1AA] leading-relaxed mb-4">
                          {milestone.description}
                        </p>

                        <p className="font-mono text-xs text-zinc-700 dark:text-[#D4D4D8]">
                          {milestone.tags.join(' · ')}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================================
              06. ABOUT ME — EDITORIAL PROFILE
              ================================================================== */}
          <section
            id="about"
            className="border-t border-zinc-200 dark:border-[#292932] bg-zinc-50/70 dark:bg-[#111116]/60 py-20 lg:py-28"
          >
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="mb-12">
                <p className="font-mono text-xs tracking-wide text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                  06 · About
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] text-balance">
                  Building useful things through code.
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Portrait Column */}
                <div className="lg:col-span-5">
                  <div className="h-full rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] overflow-hidden flex flex-col">
                    <EditorialImage
                      src={PORTFOLIO_CONFIG.portraitImage}
                      alt="Portrait of Chala Ashenafi, Full-Stack Developer and Computer Science student"
                      fallbackTitle={PORTFOLIO_CONFIG.name}
                      fallbackSubtitle={PORTFOLIO_CONFIG.role}
                      className="w-full h-80 sm:h-96 lg:h-full min-h-[340px]"
                      imgClassName="object-top"
                    />
                  </div>
                </div>

                {/* Biography & Engineering Ethos */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                  <div className="space-y-5 text-base text-zinc-700 dark:text-[#D4D4D8] leading-relaxed">
                    <p>
                      I&apos;m{' '}
                      <strong className="font-semibold text-zinc-950 dark:text-white">
                        Chala Ashenafi
                      </strong>
                      , a Computer Science student at{' '}
                      <strong className="font-medium text-zinc-950 dark:text-white">
                        Adama Science and Technology University (ASTU)
                      </strong>{' '}
                      in Ethiopia and a Full-Stack Developer focused on building modern, reliable
                      web applications.
                    </p>
                    <p>{PORTFOLIO_CONFIG.professionalSummary}</p>
                  </div>

                  {/* Structured Info Grid (Single-Level Hairline Cards) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-5">
                      <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-2">
                        Education Background
                      </p>
                      <p className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA] mb-1">
                        {PORTFOLIO_CONFIG.education}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                        {PORTFOLIO_CONFIG.university}
                      </p>
                    </div>

                    <div className="rounded-xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-5">
                      <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-2">
                        Technical Interests
                      </p>
                      <p className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA] mb-1">
                        Resilient Full-Stack Systems
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                        Offline-first web architecture, RESTful APIs, role-based access control,
                        and relational &amp; NoSQL database design.
                      </p>
                    </div>

                    <div className="sm:col-span-2 rounded-xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-5">
                      <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-2.5">
                        Core Competencies
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-zinc-700 dark:text-[#D4D4D8]">
                        {PORTFOLIO_CONFIG.coreCompetencies.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 w-1 h-1 rounded-full bg-[#8B5CF6] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================================
              07. CONTACT SECTION
              ================================================================== */}
          <section id="contact" className="border-t border-zinc-200 dark:border-[#292932] py-20 lg:py-28">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Column: Direct Channels */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                  <div>
                    <p className="font-mono text-xs tracking-wide text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                      07 · Contact
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] text-balance mb-4">
                      Let&apos;s engineer something meaningful.
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                      Have an idea, a project, or an opportunity to collaborate? I&apos;d be happy
                      to connect.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA]">
                          Email Address
                        </p>
                        <a
                          href={`mailto:${PORTFOLIO_CONFIG.email}`}
                          className="text-sm font-medium text-zinc-950 dark:text-[#FAFAFA] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] truncate block"
                        >
                          {PORTFOLIO_CONFIG.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-[#292932] text-xs font-medium text-zinc-700 dark:text-[#A1A1AA] hover:border-[#8B5CF6] transition-colors shrink-0"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#8B5CF6]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-4">
                        <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] mb-1">
                          Phone
                        </p>
                        <a
                          href={`tel:${PORTFOLIO_CONFIG.phone}`}
                          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-950 dark:text-[#FAFAFA] hover:text-[#7C3AED] dark:hover:text-[#A78BFA]"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA]" />
                          <span className="font-mono">{PORTFOLIO_CONFIG.phone}</span>
                        </a>
                      </div>

                      <div className="rounded-xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-4">
                        <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] mb-1">
                          Location
                        </p>
                        <p className="inline-flex items-center gap-2 text-sm font-medium text-zinc-950 dark:text-[#FAFAFA]">
                          <MapPin className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA]" />
                          <span>{PORTFOLIO_CONFIG.location}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {PORTFOLIO_CONFIG.githubUrl ? (
                        <a
                          href={PORTFOLIO_CONFIG.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-xs font-medium hover:border-[#8B5CF6]/60 transition-colors"
                        >
                          <Github className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            handleConfigurableLink(PORTFOLIO_CONFIG.githubUrl, 'GitHub URL')
                          }
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-xs font-medium hover:border-[#8B5CF6]/60 transition-colors"
                        >
                          <Github className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                          <span>GitHub</span>
                        </button>
                      )}

                      {PORTFOLIO_CONFIG.linkedinUrl ? (
                        <a
                          href={PORTFOLIO_CONFIG.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-xs font-medium hover:border-[#8B5CF6]/60 transition-colors"
                        >
                          <Linkedin className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                          <span>LinkedIn</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            handleConfigurableLink(PORTFOLIO_CONFIG.linkedinUrl, 'LinkedIn URL')
                          }
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-xs font-medium hover:border-[#8B5CF6]/60 transition-colors"
                        >
                          <Linkedin className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                          <span>LinkedIn</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleCvAction}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-xs font-medium hover:border-[#8B5CF6]/60 transition-colors"
                      >
                        <Download className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                        <span>Download CV</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Validated Message Composer */}
                <div className="lg:col-span-7">
                  <form
                    onSubmit={validateAndPrepareMessage}
                    noValidate
                    className="rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] p-6 sm:p-8 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-700 dark:text-[#D4D4D8] mb-2"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => {
                            setContactName(e.target.value);
                            setContactDraftReady(false);
                          }}
                          placeholder="Your name"
                          aria-invalid={Boolean(contactErrors.name)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-[#292932] bg-zinc-50 dark:bg-[#09090B] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6]"
                        />
                        {contactErrors.name && (
                          <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                            {contactErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-700 dark:text-[#D4D4D8] mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => {
                            setContactEmail(e.target.value);
                            setContactDraftReady(false);
                          }}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(contactErrors.email)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-[#292932] bg-zinc-50 dark:bg-[#09090B] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6]"
                        />
                        {contactErrors.email && (
                          <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                            {contactErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-700 dark:text-[#D4D4D8] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={contactMessage}
                        onChange={(e) => {
                          setContactMessage(e.target.value);
                          setContactDraftReady(false);
                        }}
                        placeholder="Tell me about your project, idea, or collaboration..."
                        aria-invalid={Boolean(contactErrors.message)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 dark:border-[#292932] bg-zinc-50 dark:bg-[#09090B] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] resize-y"
                      />
                      {contactErrors.message && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {contactErrors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>
                      <span className="text-xs text-zinc-500 dark:text-[#A1A1AA]">
                        Validates locally and prepares your email draft.
                      </span>
                    </div>

                    {/* Honest Static-Site Delivery Clarification */}
                    {contactDraftReady && (
                      <div
                        role="status"
                        className="rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 p-4 space-y-3"
                      >
                        <p className="text-xs sm:text-sm text-zinc-900 dark:text-[#FAFAFA] leading-relaxed">
                          Your message is validated and ready to send. Because this portfolio runs
                          without a server-side mail relay, it has not been transmitted
                          automatically—use your email client or copy the formatted message below.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B5CF6] text-white text-xs font-semibold hover:bg-[#7C3AED] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Open in Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-[#292932] bg-white dark:bg-[#14141B] text-xs font-medium"
                          >
                            {copiedDraft ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#8B5CF6]" />
                                <span>Copied Message</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ====================================================================
            CLEAN FOOTER
            ==================================================================== */}
        <footer className="relative z-10 print:hidden border-t border-zinc-200 dark:border-[#292932] py-8">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-[#A1A1AA]">
            <p>
              © {new Date().getFullYear()} {PORTFOLIO_CONFIG.name} · Full-Stack Developer ·{' '}
              {PORTFOLIO_CONFIG.location}
            </p>
            <div className="flex items-center gap-5">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
                className="hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors"
              >
                Back to Top
              </a>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}`}
                className="hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors"
              >
                {PORTFOLIO_CONFIG.email}
              </a>
            </div>
          </div>
        </footer>

        {/* ====================================================================
            CASE STUDY MODAL
            ==================================================================== */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedProject(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            >
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-zinc-950 dark:text-[#FAFAFA] shadow-2xl"
              >
                <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-[#292932] bg-white/95 dark:bg-[#14141B]/95 backdrop-blur-md">
                  <div className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA]">
                    Case Study {selectedProject.number} · {selectedProject.category}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-200 dark:border-[#292932] text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-6 sm:p-8 space-y-8">
                  <div>
                    <h2 id="case-study-title" className="font-display text-3xl font-bold mb-1">
                      {selectedProject.name}
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-[#A1A1AA] mb-5">
                      {selectedProject.title}
                    </p>
                    <EditorialImage
                      src={selectedProject.image}
                      alt={selectedProject.imageAlt}
                      fallbackTitle={selectedProject.title}
                      fallbackSubtitle={selectedProject.category}
                      className="w-full h-56 sm:h-72 rounded-xl border border-zinc-200 dark:border-[#292932]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl border border-zinc-200 dark:border-[#292932] p-5">
                      <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-2">
                        The Problem
                      </p>
                      <p className="text-sm text-zinc-700 dark:text-[#D4D4D8] leading-relaxed">
                        {selectedProject.caseStudy.problem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-zinc-200 dark:border-[#292932] p-5">
                      <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-2">
                        The Solution
                      </p>
                      <p className="text-sm text-zinc-700 dark:text-[#D4D4D8] leading-relaxed">
                        {selectedProject.caseStudy.solution}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                      System Architecture
                    </p>
                    <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-[#D4D4D8]">
                      {selectedProject.caseStudy.architecture.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA] mb-3">
                      Technical Challenges
                    </p>
                    <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-[#D4D4D8]">
                      {selectedProject.caseStudy.challenges.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-zinc-200 dark:border-[#292932] flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono text-xs text-zinc-600 dark:text-[#A1A1AA]">
                      {selectedProject.stack.join(' · ')}
                    </p>
                    <div className="flex items-center gap-3">
                      {selectedProject.liveUrl ? (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-[#292932] text-xs font-medium hover:border-[#8B5CF6]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            handleConfigurableLink(
                              selectedProject.liveUrl,
                              `${selectedProject.name} Live Demo link`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-[#292932] text-xs font-medium hover:border-[#8B5CF6]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </button>
                      )}
                      {selectedProject.githubUrl ? (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B5CF6] text-white text-xs font-semibold hover:bg-[#7C3AED]"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            handleConfigurableLink(
                              selectedProject.githubUrl,
                              `${selectedProject.name} GitHub repository link`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B5CF6] text-white text-xs font-semibold hover:bg-[#7C3AED]"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ====================================================================
            INTERACTIVE PRINT-READY CV / RESUME MODAL
            ==================================================================== */}
        <AnimatePresence>
          {cvModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setCvModalOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cv-modal-title"
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto print:static print:bg-white print:p-0 print:backdrop-blur-none print:block"
            >
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-[#292932] bg-white dark:bg-[#14141B] text-zinc-950 dark:text-[#FAFAFA] shadow-2xl print:max-w-none print:max-h-none print:overflow-visible print:rounded-none print:border-0 print:shadow-none print:bg-white print:text-black"
              >
                {/* Modal Toolbar (Hidden when printing) */}
                <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-[#292932] bg-white/95 dark:bg-[#14141B]/95 backdrop-blur-md print:hidden">
                  <span className="font-mono text-xs text-[#7C3AED] dark:text-[#A78BFA]">
                    Curriculum Vitae · {PORTFOLIO_CONFIG.name}
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={downloadCvPdf}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-[#292932] text-xs font-medium hover:border-[#8B5CF6] transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCvModalOpen(false)}
                      aria-label="Close CV dialog"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-zinc-200 dark:border-[#292932] text-zinc-500 hover:text-zinc-950 dark:hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Printable Resume Document */}
                <div className="p-6 sm:p-8 space-y-6 print:p-2 print:space-y-4">
                  {/* Resume Header */}
                  <div className="border-b border-zinc-200 dark:border-[#292932] print:border-zinc-300 pb-5">
                    <h2
                      id="cv-modal-title"
                      className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                    >
                      {PORTFOLIO_CONFIG.name}
                    </h2>
                    <p className="text-sm font-medium text-[#7C3AED] dark:text-[#A78BFA] print:text-zinc-800 mt-0.5">
                      {PORTFOLIO_CONFIG.role} · Computer Science Student
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-[#A1A1AA] print:text-zinc-700">
                      <span>{PORTFOLIO_CONFIG.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{PORTFOLIO_CONFIG.email}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{PORTFOLIO_CONFIG.phone}</span>
                      {PORTFOLIO_CONFIG.githubUrl && (
                        <>
                          <span aria-hidden="true">·</span>
                          <a
                            href={PORTFOLIO_CONFIG.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2"
                          >
                            github.com/Chala-ashenafi621
                          </a>
                        </>
                      )}
                      {PORTFOLIO_CONFIG.linkedinUrl && (
                        <>
                          <span aria-hidden="true">·</span>
                          <a
                            href={PORTFOLIO_CONFIG.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-2"
                          >
                            linkedin.com/in/chala-ashenafi
                          </a>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Professional Summary */}
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] print:text-zinc-900 font-semibold mb-2">
                      Professional Summary
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-700 dark:text-[#D4D4D8] print:text-zinc-800 leading-relaxed">
                      {PORTFOLIO_CONFIG.professionalSummary} Passionate about solving real-world
                      problems through technology, writing maintainable code, and continuously
                      improving software development skills.
                    </p>
                  </div>

                  {/* Technical Skills */}
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] print:text-zinc-900 font-semibold mb-2">
                      Technical Skills
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-700 dark:text-[#D4D4D8] print:text-zinc-800">
                      <p>
                        <strong className="text-zinc-950 dark:text-white print:text-black">
                          Frontend:
                        </strong>{' '}
                        HTML5, CSS3, JavaScript, TypeScript, React, Tailwind CSS, Vite
                      </p>
                      <p>
                        <strong className="text-zinc-950 dark:text-white print:text-black">
                          Backend:
                        </strong>{' '}
                        Node.js, Express.js, RESTful APIs
                      </p>
                      <p>
                        <strong className="text-zinc-950 dark:text-white print:text-black">
                          Database:
                        </strong>{' '}
                        MongoDB, Mongoose, PostgreSQL, Supabase
                      </p>
                      <p>
                        <strong className="text-zinc-950 dark:text-white print:text-black">
                          Tools:
                        </strong>{' '}
                        Git, GitHub, VS Code, Vercel
                      </p>
                      <p className="sm:col-span-2">
                        <strong className="text-zinc-950 dark:text-white print:text-black">
                          Practices:
                        </strong>{' '}
                        Responsive Web Design, Authentication, Role-Based Access Control,
                        Offline-First Applications, API Integration
                      </p>
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] print:text-zinc-900 font-semibold mb-2.5">
                      Projects
                    </h3>
                    <div className="space-y-4">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-semibold text-zinc-950 dark:text-white print:text-black">
                              {proj.name} — {proj.title}
                            </p>
                            <p className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] print:text-zinc-700">
                              {proj.stack.join(' · ')}
                            </p>
                          </div>
                          <ul className="mt-1.5 space-y-1 text-xs text-zinc-700 dark:text-[#D4D4D8] print:text-zinc-800 list-disc pl-4">
                            {proj.highlights.slice(0, 4).map((hl) => (
                              <li key={hl}>{hl}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education & Core Competencies */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-zinc-200 dark:border-[#292932] print:border-zinc-300">
                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] print:text-zinc-900 font-semibold mb-1.5">
                        Education
                      </h3>
                      <p className="text-sm font-semibold text-zinc-950 dark:text-white print:text-black">
                        {PORTFOLIO_CONFIG.education}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-[#A1A1AA] print:text-zinc-700">
                        {PORTFOLIO_CONFIG.university}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] print:text-zinc-900 font-semibold mb-1.5">
                        Core Competencies
                      </h3>
                      <ul className="space-y-1 text-xs text-zinc-700 dark:text-[#D4D4D8] print:text-zinc-800 list-disc pl-4">
                        {PORTFOLIO_CONFIG.coreCompetencies.map((comp) => (
                          <li key={comp}>{comp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
