export type PanelTab = 'experience' | 'projects' | 'skills' | 'systems' | 'contact';

export const RESUME_PROFILE = {
  name: 'Bala Sai Krishna',
  role: 'Python Backend Developer',
  phone: '+91 7680095091',
  email: 'balasaikrishna458@gmail.com',
  linkedin: 'https://www.linkedin.com/in/balakrishna-data',
  location: 'Hyderabad, India',
  resumePath: './Bala Sai Krishna Resume.pdf',
  summary:
    'Python Backend Developer with 1+ year of experience building RESTful APIs and backend applications using Python, FastAPI, MySQL, and SQLAlchemy. Experienced in JWT authentication, role-based access control, database optimization, background processing, and AWS S3 integration. Focused on developing secure, scalable, and maintainable backend services.',
};

export const RESUME_EXPERIENCE = [
  {
    role: 'Software Engineer',
    company: 'SecurXpert Technologies Pvt. Ltd.',
    period: 'Past Role • Started August 2025',
    bullets: [
      'Developed and maintained RESTful APIs using Python and FastAPI across multiple application modules.',
      'Designed MySQL schemas and optimized SQLAlchemy queries, joins, and indexes, improving API performance by 30%.',
      'Implemented JWT authentication and role-based access control (RBAC) to secure 20+ APIs.',
      'Integrated 3+ external APIs and reusable service modules, reducing backend development time by approximately 20%.',
      'Implemented FastAPI background tasks for email notifications, reducing email processing time by 40%.',
      'Refactored a 10,000+ line codebase to improve maintainability, response latency, and reliability.',
    ],
  },
];

export const RESUME_EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science Engineering',
    institution: 'Marri Laxman Reddy Institute of Technology & Management',
    period: 'March 2024',
    score: 'CGPA: 7.28/10',
  },
  {
    degree: 'Intermediate',
    institution: 'Sri Chaitanya Junior College, Hyderabad',
    period: '',
    score: '75%',
  },
  {
    degree: 'Secondary School Certificate (10th Standard)',
    institution: 'Dr. KKR Gowtham School',
    period: '',
    score: 'GPA: 9.0/10',
  },
];

export const RESUME_LANGUAGES = ['English', 'Hindi', 'Telugu'];

export const RESUME_PROJECTS = [
  {
    title: 'Recruitment and Onboarding System',
    role: 'Backend Developer',
    technologies: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'JWT', 'OAuth2', 'AWS S3'],
    metrics: ['-50% Onboarding', '-60% Screening', '1,000+ Transactions', '300+ Daily Alerts'],
    bullets: [
      'Developed candidate onboarding and profile APIs for skills, experience, education, projects, and certifications, reducing onboarding time by 50%.',
      'Integrated AWS S3 for resume uploads and updates with file validation and controlled access, supporting 100+ daily uploads of files up to 10 MB.',
      'Built skill-based job matching and ATS scoring using candidate profiles and resume keywords, reducing manual screening time by 60% across 200+ applications.',
      'Implemented role-based recruiter access, 3 subscription tiers, and credit-based resume downloads managing 1,000+ transactions.',
      'Developed multi-round interview scheduling, panel feedback, email notifications, and in-app alerts, automating 300+ daily notifications.',
    ],
  },
  {
    title: 'School Application Management System (SAMS)',
    role: 'Backend Developer',
    technologies: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'JWT', 'OAuth2'],
    metrics: ['5,000+ Students', '40+ RBAC APIs', '1,000+ Hostel Slots', '-60% Report Latency'],
    bullets: [
      'Developed CRUD APIs for student admissions, academics, hostel, transport, inventory, and fee management, supporting 5,000+ student records.',
      'Implemented JWT/OAuth2 authentication and RBAC for Admin, Teacher, Accountant, Hostel Warden, Store Manager, and Student roles across 40+ APIs.',
      'Built hostel and room allocation with occupancy, availability, and gender-based validation, supporting 1,000+ hostel allocations.',
      'Developed inventory workflows for stock-in, stock-out, vendor management, and low-stock alerts, reducing manual stock handling by 70%.',
      'Automated 500+ daily notifications for fees, exams, inventory, and hostel announcements; optimized database queries to reduce heavy-report execution time by 60%.',
    ],
  },
];

export const RESUME_SKILLS = [
  {
    group: 'Programming',
    items: ['Python', 'SQL'],
  },
  {
    group: 'Backend Development',
    items: ['FastAPI', 'RESTful APIs', 'SQLAlchemy', 'CRUD Operations', 'Background Tasks'],
  },
  {
    group: 'Database',
    items: ['MySQL', 'Schema Design', 'Query Optimization', 'Joins', 'Indexing'],
  },
  {
    group: 'Cloud & Security',
    items: ['AWS S3', 'JWT', 'OAuth2', 'RBAC'],
  },
  {
    group: 'Tools',
    items: ['Git', 'Postman', 'PyCharm', 'VS Code'],
  },
];

export const RESUME_SYSTEMS = [
  {
    endpoint: 'POST /api/v1/recruitment/candidates/match-score',
    title: 'ATS Keyword Vector Matching',
    latency: '18 ms',
    summary:
      'Scores candidate profiles and resume keywords against job descriptions, reducing manual screening time by 60% across 200+ applications.',
  },
  {
    endpoint: 'GET /api/v1/storage/resumes/presigned-url',
    title: 'AWS S3 Presigned Resume Pipeline',
    latency: '12 ms',
    summary:
      'Issues controlled S3 upload URLs with MIME and size validation (<= 10 MB), handling 100+ daily resume uploads.',
  },
  {
    endpoint: 'POST /api/v1/sams/hostel/allocate',
    title: 'SAMS Hostel & RBAC Engine',
    latency: '14 ms',
    summary:
      'Enforces 6-role JWT/OAuth2 RBAC across 40+ endpoints and validates occupancy, availability, and gender rules for 1,000+ allocations.',
  },
  {
    endpoint: 'GET /api/v1/analytics/db-performance',
    title: 'MySQL & SQLAlchemy Query Optimizer',
    latency: '9 ms',
    summary:
      'Composite indexing and optimized SQLAlchemy joins yielding +30% API performance and -60% heavy-report execution time.',
  },
];
