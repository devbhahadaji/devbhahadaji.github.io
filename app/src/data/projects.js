/**
 * Portfolio projects — append a new object here to add a project.
 * Only include gallery images that exist under /public/images/projects.
 */
export const projects = [
  {
    title: 'Learning Management System (LMS)',
    slug: 'learning-management-system',
    description:
      'Full-featured Learning Management System built with Laravel supporting SCORM integration, multi-auth portals, quizzes, analytics, and eCommerce for paid courses.',
    longDescription:
      'A comprehensive Learning Management System designed to revolutionize online education. This platform enables institutions and educators to create, manage, and deliver courses with rich multimedia content. The system features a robust multi-tenant architecture supporting multiple organizations, with separate portals for administrators, instructors, and students. SCORM compliance ensures compatibility with industry-standard e-learning content.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'SCORM', 'Bootstrap'],
    demoUrl: 'https://opexedu.com/',
    featured: true,
    status: 'completed',
    projectType: 'web',
    category: 'E-Learning Platform',
    role: 'Full Stack Developer',
    duration: '4 months',
    year: '2024',
    features: [
      'SCORM 1.2 & 2004 compliant content support',
      'Multi-organization portal with separate dashboards',
      'Interactive quizzes with auto-grading',
      'Real-time analytics and progress tracking',
      'eCommerce integration for paid courses',
      'Certificate generation upon course completion',
      'Discussion forums and messaging system',
    ],
    challenges: [
      {
        title: 'SCORM Integration',
        solution:
          'Implemented a custom SCORM player that handles content tracking, bookmarking, and completion status synchronization with the LMS database.',
      },
      {
        title: 'Multi-tenant Architecture',
        solution:
          'Designed a scalable database schema with tenant isolation, allowing each organization to have customized branding and settings.',
      },
    ],
    image: '/images/projects/lms/featured.webp',
    gallery: [],
  },
  {
    title: 'Enterprise ERP System',
    slug: 'enterprise-erp-system',
    description:
      'Industry-standard ERP system with inventory, procurement, and project management modules built using Laravel.',
    longDescription:
      'A fully modular and scalable ERP system designed to meet enterprise-grade business requirements. The platform includes core business modules such as Inventory Management, Procurement, and Project Management, following best practices in software architecture. The system is built with clean separation of concerns, role-based access control, reusable modules, and extensible workflows.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    demoUrl: 'http://tractoweave.cloud/',
    featured: true,
    status: 'working on it',
    projectType: 'web',
    category: 'Enterprise Resource Planning (ERP)',
    role: 'Backend & Full Stack Developer',
    duration: 'Ongoing',
    year: '2025',
    features: [
      'Inventory management with stock tracking',
      'Procurement and purchase workflows',
      'Project management with task tracking',
      'Role-based access control (RBAC)',
      'Modular and reusable architecture',
      'Audit logs and reporting',
    ],
    challenges: [
      {
        title: 'Scalable Modular Design',
        solution:
          'Implemented module-based architecture with service layers and reusable components.',
      },
      {
        title: 'Enterprise Workflow Handling',
        solution:
          'Designed configurable workflows adaptable to multiple business processes.',
      },
    ],
    image: '/images/projects/erp/featured.webp',
    gallery: [
      { image: '/images/projects/erp/inventory.webp', caption: 'Inventory Module' },
      {
        image: '/images/projects/erp/procurement.webp',
        caption: 'Procurement Module',
      },
      {
        image: '/images/projects/erp/projects.webp',
        caption: 'Project Management',
      },
    ],
  },
  {
    title: 'Rent-a-Lounge',
    slug: 'rent-a-lounge',
    description:
      'Feature-rich eCommerce platform for booking and renting lounge spaces. Includes dynamic product variations, image cropping tool, booking calendar, and review system.',
    longDescription:
      'An innovative eCommerce platform tailored for the event and hospitality industry. Rent-a-Lounge allows users to browse, compare, and book premium lounge spaces for various occasions. The platform features an intuitive booking calendar, real-time availability checking, and a comprehensive review system.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'jQuery'],
    demoUrl:
      'https://www.sharp-haslett.168-119-8-226.plesk.page/newSite/',
    featured: true,
    status: 'completed',
    projectType: 'web',
    category: 'eCommerce Platform',
    role: 'Full Stack Developer',
    duration: '3 months',
    year: '2024',
    features: [
      'Dynamic product variations with pricing',
      'Interactive booking calendar with availability',
      'Image cropping and gallery management',
      'Customer review and rating system',
      'Secure payment gateway integration',
      'Admin dashboard for inventory management',
    ],
    challenges: [],
    image: '/images/projects/rent-lounge/featured.webp',
    gallery: [],
  },
  {
    title: 'Veda Chaksu',
    slug: 'veda-chaksu',
    description:
      'End-to-end astrology and online Pandit booking platform with live Pandit tracking, daily horoscopes, and event-based pooja services.',
    longDescription:
      'Veda Chaksu is a comprehensive spiritual technology platform designed to bring traditional Vedic services into the digital ecosystem. The platform enables users to book Pandits online for various rituals, access daily horoscopes, and stay updated with upcoming religious events and special poojas.',
    technologies: ['Flutter', 'Dart', 'Laravel', 'PHP', 'MySQL', 'REST APIs'],
    demoUrl: '',
    featured: true,
    status: 'completed',
    projectType: 'app',
    category: 'Spiritual & Service Platform',
    role: 'Full Stack & Mobile App Developer',
    duration: '4 months',
    year: '2024',
    features: [
      'Online Pandit booking with date & time slots',
      'Live Pandit location tracking',
      'Daily horoscope and astrology content',
      'Upcoming poojas and religious events management',
      'User profiles and booking history',
      'Admin panel for Pandit, service & content management',
      'Scalable API architecture with secure authentication',
    ],
    challenges: [
      {
        title: 'Real-time Pandit Tracking',
        solution:
          'Implemented location-based tracking using optimized API polling and structured location updates.',
      },
      {
        title: 'Modular Service Management',
        solution:
          'Designed reusable service and booking modules to support multiple pooja types and future expansions.',
      },
    ],
    image: '/images/projects/veda-chaksu/featured.webp',
    gallery: [
      {
        image: '/images/projects/veda-chaksu/home.webp',
        caption: 'Home & Horoscope Dashboard',
      },
      {
        image: '/images/projects/veda-chaksu/booking.webp',
        caption: 'Poja Details & Booking',
      },
      {
        image: '/images/projects/veda-chaksu/settings.webp',
        caption: 'User Profile & Settings',
      },
      {
        image: '/images/projects/veda-chaksu/tracking.webp',
        caption: 'Live Pandit Tracking',
      },
    ],
  },
  {
    title: 'HDVowendo',
    slug: 'hdvowendo',
    description:
      'Cross-platform logistics management app for vehicles and drivers with real-time tracking and QR code scanning, built using Flutter.',
    longDescription:
      'A comprehensive logistics management mobile application designed to streamline fleet operations. HDVowendo enables real-time tracking of vehicles and drivers, ensuring efficient delivery management. The app features QR code scanning for quick package verification and detailed reporting for fleet managers.',
    technologies: ['Flutter', 'Dart', 'REST APIs'],
    demoUrl: 'https://hdvowendo.com/',
    featured: true,
    status: 'completed',
    projectType: 'app',
    category: 'Mobile Application',
    role: 'Mobile App Developer',
    duration: '3 months',
    year: '2024',
    features: [
      'Real-time GPS vehicle tracking',
      'QR code scanning for package verification',
      'Driver assignment and scheduling',
      'Route optimization algorithms',
      'Push notifications for updates',
      'Offline mode support',
    ],
    challenges: [],
    image: '/images/projects/hdvowendo/featured.webp',
    gallery: [],
  },
  {
    title: 'PartPal',
    slug: 'partpal',
    description:
      'Node.js-based digital ticketing platform with secure authentication, booking management, QR code ticket validation, and dynamic email notifications.',
    longDescription:
      'A robust backend API system for digital ticketing and event management. PartPal provides a complete solution for event organizers to manage ticket sales, validate entries, and communicate with attendees. Built with scalability in mind, the API handles high-volume ticket sales with secure JWT authentication and real-time QR code validation.',
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Nodemailer',
      'REST APIs',
    ],
    demoUrl: 'https://sumxinfotech.in/',
    featured: true,
    status: 'completed',
    projectType: 'web',
    category: 'Backend API',
    role: 'Backend Developer',
    duration: '2 months',
    year: '2024',
    features: [
      'Secure JWT-based authentication',
      'QR code ticket generation and validation',
      'Dynamic email notifications with templates',
      'Booking management system',
      'Analytics and reporting endpoints',
      'Rate limiting and security middleware',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'Eparhawk',
    slug: 'eparhawk',
    description:
      'Task management and learning platform built with React and serverless Node.js on AWS Lambda, featuring real-time dashboards, multi-organization support, and KPI tracking.',
    longDescription:
      'A sophisticated enterprise task management and learning platform designed for organizations to track employee performance and skill development. The serverless architecture ensures high availability and cost efficiency, while the React frontend delivers a responsive and intuitive user experience.',
    technologies: ['React', 'Node.js', 'AWS Lambda', 'MySQL', 'S3'],
    demoUrl: 'https://eparhawk.com/',
    featured: true,
    status: 'completed',
    projectType: 'web',
    category: 'Enterprise Platform',
    role: 'Full Stack Developer',
    duration: '5 months',
    year: '2024',
    features: [
      'Real-time performance dashboards',
      'Multi-organization support',
      'KPI tracking and reporting',
      'Learning module integration',
      'Serverless AWS Lambda functions',
      'File storage with S3',
    ],
    challenges: [],
    image: '/images/projects/eparhawk/featured.webp',
    gallery: [
      {
        image: '/images/projects/eparhawk/dashboard.webp',
        caption: 'Main Dashboard',
      },
    ],
  },
  {
    title: 'Hire And Fyre',
    slug: 'hire-and-fyre',
    description:
      'UAE-based heavy machinery rental platform with dynamic pricing, booking management, and user reviews — web plus Flutter app.',
    longDescription:
      'A comprehensive marketplace platform for heavy machinery rental in the UAE market. Hire And Fyre connects equipment owners with construction companies and contractors who need temporary access to heavy machinery. The platform features dynamic pricing based on rental duration and real-time availability tracking.',
    technologies: [
      'React',
      'Flutter',
      'Tailwind CSS',
      'TypeScript',
      'Laravel',
      'PHP',
      'MySQL',
    ],
    demoUrl: 'https://hireandfyre.com/',
    featured: true,
    status: 'working on it',
    projectType: 'web',
    category: 'Marketplace Platform',
    role: 'Full Stack Developer',
    duration: 'Ongoing',
    year: '2025',
    features: [
      'Dynamic pricing algorithms',
      'Real-time availability calendar',
      'Multi-platform (Web + Mobile)',
      'User verification system',
      'Review and rating system',
      'Secure payment processing',
    ],
    challenges: [
      {
        title: 'Multi-platform Sync',
        solution:
          'Shared API contracts between React web and Flutter mobile clients.',
      },
      {
        title: 'Dynamic Pricing',
        solution:
          'Configurable pricing rules based on duration, equipment type, and demand.',
      },
    ],
    image: '/images/projects/hire-fyre/featured.webp',
    gallery: [],
  },
  {
    title: 'ALTPORT',
    slug: 'altport',
    description:
      'Stock analytics and comparison platform providing historical performance, growth insights, and investment analysis.',
    longDescription:
      'ALTPORT is a data-driven stock analytics platform that allows users to explore, analyze, and compare stock performance over time. The platform presents detailed historical trends, growth metrics, and comparative insights in a user-friendly mobile interface.',
    technologies: ['Flutter', 'Laravel', 'PHP', 'MySQL', 'REST APIs'],
    demoUrl: 'https://altport.com/',
    featured: true,
    status: 'completed',
    projectType: 'app',
    category: 'FinTech / Stock Analytics',
    role: 'Full Stack & Mobile App Developer',
    duration: '3 months',
    year: '2024',
    features: [
      'Historical stock performance visualization',
      'Stock growth and trend analysis',
      'Side-by-side stock comparison',
      'Clean and intuitive financial UI',
      'Optimized APIs for high-performance data delivery',
      'Scalable backend architecture',
    ],
    challenges: [
      {
        title: 'Financial Data Representation',
        solution:
          'Designed optimized data structures and reusable chart components for smooth performance.',
      },
      {
        title: 'Comparison Engine',
        solution:
          'Built a flexible comparison module supporting multiple stocks and metrics.',
      },
    ],
    image: '/images/projects/altport/featured.webp',
    gallery: [
      {
        image: '/images/projects/altport/dashboard.webp',
        caption: 'Stock Overview Dashboard',
      },
      {
        image: '/images/projects/altport/compare_1.webp',
        caption: 'Comparison Functionality',
      },
      {
        image: '/images/projects/altport/compare_2.webp',
        caption: 'Detailed Stock Comparison',
      },
      {
        image: '/images/projects/altport/detail_1.webp',
        caption: 'Stock Details View',
      },
      {
        image: '/images/projects/altport/detail_2.webp',
        caption: 'Company and Founder Info',
      },
    ],
  },
  {
    title: 'Tractor Service Management System',
    slug: 'tractor-service-management',
    description:
      'Custom-built tractor service and customer management app designed for a real-world rural business use case.',
    longDescription:
      'This Tractor Service Management System is a purpose-built mobile application developed for managing a family-owned tractor service business. The system simplifies customer management, service tracking, village-based operations, and financial accounting.',
    technologies: ['Flutter', 'Node.js', 'JavaScript', 'MySQL', 'REST APIs'],
    demoUrl: '',
    featured: true,
    status: 'completed',
    projectType: 'app',
    category: 'Business Management System',
    role: 'Full Stack & Mobile App Developer',
    duration: '2 months',
    year: '2024',
    features: [
      'Customer account and balance management',
      'Village-wise service tracking',
      'Tractor service history and usage logs',
      'Automatic booking via incoming calls',
      'Dues and payment tracking',
      'Simple and user-friendly interface',
      'Offline-friendly architecture',
    ],
    challenges: [
      {
        title: 'Non-Technical User Experience',
        solution:
          'Designed a minimal UI with simple workflows tailored for rural business operations.',
      },
      {
        title: 'Auto Booking via Calls',
        solution:
          'Integrated call-based triggers mapped to customer and service records.',
      },
    ],
    image: '/images/projects/tractor-service/featured.webp',
    gallery: [
      {
        image: '/images/projects/tractor-service/dashboard.webp',
        caption: 'Dashboard',
      },
      {
        image: '/images/projects/tractor-service/service.webp',
        caption: 'Service Records',
      },
      {
        image: '/images/projects/tractor-service/report.webp',
        caption: 'Financial Reports',
      },
      {
        image: '/images/projects/tractor-service/customers.webp',
        caption: 'Customer Management',
      },
      {
        image: '/images/projects/tractor-service/bookings.webp',
        caption: 'Booking Interface',
      },
      {
        image: '/images/projects/tractor-service/settings_1.webp',
        caption: 'Settings & Configurations',
      },
      {
        image: '/images/projects/tractor-service/settings_2.webp',
        caption: 'Settings & Configurations',
      },
    ],
  },
  {
    title: 'Anushukh Clinic Suite',
    slug: 'anushukh-clinic-suite',
    description:
      'A Laravel clinic operations platform covering patients, doctors, prescriptions, medicines, payments, permissions, and WhatsApp communication.',
    longDescription:
      'Anushukh Clinic Suite brings day-to-day clinical operations into one role-aware workspace. The system connects patient and doctor records, prescription workflows, medicine and condition catalogues, secure public prescription downloads, subscription controls, and WhatsApp status callbacks in a modular Laravel application.',
    technologies: ['Laravel 12', 'PHP 8.3', 'MySQL', 'Tailwind CSS', 'Alpine.js', 'Twilio'],
    demoUrl: '',
    featured: false,
    gitVerified: true,
    status: 'working on it',
    projectType: 'web',
    category: 'Healthcare Operations',
    role: 'Full Stack Developer',
    duration: 'In development',
    year: '2026',
    features: [
      'Patient, doctor, medicine, and condition management',
      'Prescription creation and secure public PDF access',
      'Role and permission based administration',
      'WhatsApp status webhooks and payment records',
      'Subscription-aware access control',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'Instagram Research Studio',
    slug: 'instagram-research-studio',
    description:
      'A licensed desktop and FastAPI research suite that orchestrates Instagram collection, classification, JSON archives, and A4 PDF reporting through Apify.',
    longDescription:
      'Instagram Research Studio combines a packaged Windows desktop client with a FastAPI dashboard for structured social research. It supports saved research targets, managed scraper runs, classification themes, report history, JSON import and export, and PDF generation while keeping provider keys in memory through a remote licence service.',
    technologies: ['Python', 'FastAPI', 'Apify', 'Playwright', 'Crawlee', 'SQLite'],
    demoUrl: '',
    featured: false,
    gitVerified: true,
    status: 'completed',
    projectType: 'app',
    category: 'Research Automation',
    role: 'Full Stack Developer',
    duration: 'Private build',
    year: '2026',
    features: [
      'Licensed Windows desktop application',
      'Saved hashtag, keyword, profile, and place targets',
      'Apify and local crawler run orchestration',
      'Classified JSON and A4 PDF reports',
      'In-memory provider key handling',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'Signal Studio Growth Panel',
    slug: 'signal-studio-growth-panel',
    description:
      'A production-focused Laravel service platform with separate operations and customer panels, transactional wallets, server-verified pricing, and order workflows.',
    longDescription:
      'Signal Studio is a dual-panel service platform built for operational clarity. Administrators manage platforms, packages, users, permissions, notifications, and order states while customers place guided orders, manage a live wallet, review an immutable ledger, and handle eligible cancellations with server-side pricing and transactional safeguards.',
    technologies: ['Laravel 13', 'Filament 5', 'Livewire 4', 'Tailwind CSS', 'MySQL', 'Razorpay'],
    demoUrl: '',
    featured: false,
    gitVerified: true,
    status: 'working on it',
    projectType: 'web',
    category: 'Service Operations Platform',
    role: 'Full Stack Developer',
    duration: 'In development',
    year: '2026',
    features: [
      'Separate admin operations and customer workspaces',
      'Transactional wallet with immutable ledger',
      'Server-authoritative package pricing',
      'Guided order flow and status operations',
      'Razorpay wallet top-ups and refunds',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'Weibo Research Dashboard',
    slug: 'weibo-research-dashboard',
    description:
      'A Node.js and Playwright research API with eleven Weibo tools, authenticated dashboard access, caching, JSON downloads, and Docker deployment.',
    longDescription:
      'Weibo Research Dashboard exposes a focused set of browser-backed research routes for public search, trends, profiles, timelines, post details, comments, and video metadata. The local dashboard helps an operator run requests and download structured JSON, with serialized browser work, caching, rate-limit handling, optional authenticated sessions, and container deployment.',
    technologies: ['Node.js', 'Playwright', 'JavaScript', 'Docker', 'JSON APIs'],
    demoUrl: '',
    featured: false,
    gitVerified: true,
    status: 'completed',
    projectType: 'web',
    category: 'Browser Automation',
    role: 'Backend & Automation Developer',
    duration: 'Private build',
    year: '2026',
    features: [
      'Eleven focused research API routes',
      'Browser and provider-backed operating modes',
      'Dashboard with downloadable JSON results',
      'Request serialization, caching, and rate-limit handling',
      'Docker-ready deployment and optional authentication',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'Clip Publisher',
    slug: 'clip-publisher',
    description:
      'A local-first video library for indexing, scene analysis, clip review, rights verification, and controlled Facebook Page publishing.',
    longDescription:
      'Clip Publisher manages the path from source footage to an approved social clip. It indexes local media, groups duplicates by content hash, analyzes timelines, supports captions and editorial scenes, renders reviewable revisions through FFmpeg, records publishing rights, and queues simulated or explicitly authorized Facebook Page publishing.',
    technologies: ['Python', 'FastAPI', 'SQLite', 'FFmpeg', 'Playwright', 'TMDB API'],
    demoUrl: '',
    featured: false,
    gitVerified: true,
    status: 'working on it',
    projectType: 'app',
    category: 'Media Operations',
    role: 'Full Stack Developer',
    duration: 'In development',
    year: '2026',
    features: [
      'Content-hash media indexing and duplicate grouping',
      'Timeline, shot, caption, and scene review tools',
      'FFmpeg clip rendering with revision approval',
      'Rights records and publishing safeguards',
      'Simulated and authorized Facebook Page workflows',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: '4myi Private Messaging',
    slug: '4myi-private-messaging',
    description:
      'A private messaging app with consent-based connection requests, locked chats, a device-protected vault, and 24-hour message expiry.',
    longDescription:
      '4myi is a Flutter messaging app built around deliberate connections and private conversations. Its public release includes private connection requests, locked chats, device-protected vault access, expiring messages, and privacy-preserving notifications.',
    technologies: ['Flutter', 'Dart', 'Laravel 13', 'Firebase', 'Reverb', 'Sodium'],
    demoUrl: '',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.techoarts.app4myi',
    featured: false,
    gitVerified: true,
    status: 'working on it',
    projectType: 'app',
    category: 'Private Messaging',
    role: 'Full Stack & Mobile Developer',
    duration: 'In development',
    year: '2026',
    features: [
      'Private connection requests',
      'Locked chats',
      'Device-protected vault access',
      'Messages that expire after 24 hours',
      'Privacy-preserving notifications',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'ASCOMS Atishri',
    slug: 'ascoms-atishri',
    description:
      'Employee operations app for attendance, leave management, and location-aware office check-ins.',
    longDescription:
      'ASCOMS Atishri brings everyday employee tasks into a mobile workflow. The Google Play release supports attendance and punch tracking, leave management, and office check-ins, with updates focused on more reliable background attendance and battery-aware location polling.',
    technologies: ['Flutter', 'Dart', 'REST APIs'],
    demoUrl: '',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.atishri.hrms',
    featured: false,
    status: 'completed',
    projectType: 'app',
    category: 'HRMS & Employee Operations',
    role: 'Mobile App Developer',
    duration: 'Published app',
    year: '2026',
    features: [
      'Employee attendance and punch tracking',
      'Leave management',
      'Location-aware office check-ins',
      'Reliable background attendance with battery-aware location polling',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'Deal Panda',
    slug: 'deal-panda',
    description:
      'Local offers and coupon app for discovering participating businesses, purchasing deals, and redeeming offers.',
    longDescription:
      'Deal Panda connects customers with local businesses through in-app offers and coupons. Its Play Store release includes nearby deal discovery, coupon purchases, vendor and branch ratings, and distance-aware sorting.',
    technologies: ['Flutter', 'Dart', 'REST APIs'],
    demoUrl: '',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dealpanda.com',
    featured: false,
    status: 'completed',
    projectType: 'app',
    category: 'Local Deals & Coupons',
    role: 'Mobile App Developer',
    duration: 'Published app',
    year: '2026',
    features: [
      'Nearby offers from participating businesses',
      'In-app coupon purchasing',
      'Distance-aware deal and vendor sorting',
      'Ratings for vendors and branches after redemption',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'SK WEALTH GURU',
    slug: 'sk-wealth-guru',
    description:
      'Paperless wealth management app for reviewing investment and portfolio information.',
    longDescription:
      'SK WEALTH GURU is a finance app published on Google Play. The listing describes a paperless way to manage and invest, with portfolio and fund performance information available in one mobile experience.',
    technologies: ['Android'],
    demoUrl: '',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.skwealthguruu.app',
    featured: false,
    status: 'completed',
    projectType: 'app',
    category: 'Finance & Wealth Management',
    role: 'Mobile App Developer',
    duration: 'Published app',
    year: '2024',
    features: [
      'Paperless investment management',
      'Portfolio and fund performance views',
      'Family member portfolio summaries',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
  {
    title: 'Dogri Stickers',
    slug: 'dogri-stickers',
    description:
      'Dogri-language WhatsApp sticker app with 188 original stickers in eight packs and offline browsing.',
    longDescription:
      'Dogri Stickers brings Dogri-language sticker packs to WhatsApp. The current Google Play listing includes 188 stickers across eight packs, offline browsing, previews, and the ability to add individual packs to WhatsApp.',
    technologies: ['Android', 'WhatsApp Stickers'],
    demoUrl: '',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.technoarts.dogristickers.reborn',
    featured: false,
    status: 'completed',
    projectType: 'app',
    category: 'Language & Personalization',
    role: 'Mobile App Developer',
    duration: 'Published app',
    year: '2026',
    features: [
      '188 original Dogri stickers across eight packs',
      'Offline pack browsing',
      'Sticker previews before sharing',
      'Add individual packs to WhatsApp',
    ],
    challenges: [],
    image: null,
    gallery: [],
  },
]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null
}
