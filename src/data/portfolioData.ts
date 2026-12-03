export type ProjectFilter = 'All' | 'Full-Stack' | 'AI & NLP' | 'Python & Docker';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filters: Exclude<ProjectFilter, 'All'>[];
  featured?: boolean;
  image: string;
  imageAlt: string;
  stack: string[];
  summary: string;
  features: string[];
  workflowNote: string;
  repoUrl: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    category: string;
  }[];
}

export interface ExperienceItem {
  index: string;
  type: 'Internship' | 'Education';
  role: string;
  organization: string;
  meta: string;
  summary: string;
}

export interface AchievementItem {
  index: string;
  recognition: string;
  title: string;
}

export interface CertificationItem {
  issuer: string;
  title: string;
  note?: string;
}

export const PROFILE = {
  name: 'Prabhuram B',
  fullName: 'Prabhuram B',
  role: 'Computer Science and Engineering Student',
  subRole: 'Aspiring Software Developer',
  location: 'Salem, Tamil Nadu, India',
  email: 'bprabhuram532007@gmail.com',
  phone: '7010814972',
  githubUrl: 'https://github.com/itsPrabhu',
  githubHandle: 'github.com/itsPrabhu',
  linkedinUrl: 'https://linkedin.com/in/prabhuram-b-36b684374',
  linkedinHandle: 'linkedin.com/in/prabhuram-b-36b684374',
  hackerrankUrl: 'https://hackerrank.com/profile/its_prabhu_01',
  hackerrankHandle: 'hackerrank.com/profile/its_prabhu_01',
  education: {
    degree: 'BE Computer Science and Engineering',
    institution: 'Knowledge Institute of Technology',
    cgpa: '8.9'
  },
  languages: ['English', 'Tamil', 'Kannada'],
  heroImage: '/assets/aistudio/prabhu_image_proffsnl_d02b1b6e.jpeg',
  heroCaption: 'Prabhuram B · Computer Science & Engineering · Salem, Tamil Nadu',
  headline: 'Computer Science student building practical full-stack and AI web applications.',
  lead: 'BE Computer Science and Engineering student at Knowledge Institute of Technology (CGPA 8.9), focused on full-stack web development, PostgreSQL-backed systems, and applied machine learning.',
  aboutParagraphs: [
    'I am Prabhuram B, a BE Computer Science and Engineering student at Knowledge Institute of Technology with a CGPA of 8.9, based in Salem, Tamil Nadu, India.',
    'My work spans full-stack web development using React.js, Node.js, Express.js, FastAPI, and PostgreSQL alongside hands-on internship experience in Flutter development, web scraping, and machine learning.'
  ],
  heroStats: [
    {
      value: '8.9',
      label: 'BE CSE CGPA',
      context: 'Knowledge Institute of Technology'
    },
    {
      value: '3',
      label: 'Featured Projects',
      context: 'Full-stack web, NLP & workflow apps'
    },
    {
      value: '2',
      label: 'Industry Internships',
      context: 'IMAGECON INDIA & CYBERNAUT'
    },
    {
      value: 'Top 2',
      label: 'Academic Excellence',
      context: 'Plus National Math Competition Winner'
    }
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'social-media-analytics-platform',
    title: 'Social Media Analytics Platform',
    subtitle: 'Post and comment analysis with AI/NLP sentiment classification and responsive dashboards',
    categoryLabel: 'AI / NLP · Full-Stack',
    filters: ['Full-Stack', 'AI & NLP'],
    featured: true,
    image: '/assets/project-social-media-analytics.jpg',
    imageAlt: 'Concept illustration of a futuristic dark navy analytics dashboard with electric blue and purple sentiment trend curves and social network nodes',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'AI/NLP'],
    summary:
      'A full-stack analytics application built with React, Node.js, Express, PostgreSQL, and AI/NLP to process social media posts and comments, classify sentiment, and visualize trends through responsive dashboards.',
    features: [
      'Social media post and comment ingestion and structured analysis',
      'Automated AI/NLP sentiment classification across user conversations',
      'Responsive dashboards presenting engagement and sentiment breakdowns',
      'PostgreSQL relational storage backed by a Node.js and Express API'
    ],
    workflowNote:
      'Combines a React dashboard frontend with an Express/Node.js backend, PostgreSQL persistence, and AI/NLP sentiment analysis.',
    repoUrl: 'https://github.com/itsPrabhu'
  },
  {
    id: 'scholartrack-scholarship-platform',
    title: 'ScholarTrack – Scholarship Tracking Platform',
    subtitle: 'Scholarship discovery, deadline tracking, and automated source and deadline-change monitoring',
    categoryLabel: 'Python · Full-Stack',
    filters: ['Full-Stack', 'Python & Docker'],
    image: '/assets/project-scholartrack.jpg',
    imageAlt: 'Concept illustration of scholarship cards, academic cap emblem, and an electric blue and purple deadline calendar grid',
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Docker'],
    summary:
      'A scholarship discovery and tracking platform engineered with React, TypeScript, FastAPI, Python, PostgreSQL, and Docker to help students discover opportunities and stay alerted to deadline changes.',
    features: [
      'Centralized scholarship discovery with structured eligibility and listing views',
      'Personal deadline tracking so applicants never miss submission windows',
      'Automated source monitoring to keep scholarship listings up to date',
      'Deadline-change monitoring to flag updated closing dates reliably'
    ],
    workflowNote:
      'Built with a type-safe React + TypeScript interface, Python FastAPI services, PostgreSQL database, and Docker containerization.',
    repoUrl: 'https://github.com/itsPrabhu'
  },
  {
    id: 'smart-od-management-system',
    title: 'Smart OD Management System',
    subtitle: 'Multi-level institutional OD approval workflow with certificate uploads, tracking, and reports',
    categoryLabel: 'Full-Stack Workflow',
    filters: ['Full-Stack'],
    image: '/assets/project-smart-od-workflow.jpg',
    imageAlt: 'Concept illustration of a four-stage Student, Mentor, Class Advisor, and HOD approval workflow in dark navy, blue, and purple',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    summary:
      'An academic On-Duty (OD) management platform built with React, Node.js, Express, and PostgreSQL streamlining student requests through sequential faculty approvals, achievement records, and reporting.',
    features: [
      'Student On-Duty (OD) application submission portal',
      'Structured multi-tier approval workflow: Mentor → Class Advisor → HOD',
      'Certificate upload and student achievement tracking',
      'Automated notifications and institutional report generation'
    ],
    workflowNote:
      'Implements role-based approval routing from Mentor to Class Advisor to HOD on top of Node.js, Express, PostgreSQL, and React.',
    repoUrl: 'https://github.com/itsPrabhu'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'all',
    label: 'All Skills',
    description: 'Complete set of programming languages, web technologies, databases, and tools.',
    items: [
      { name: 'C', category: 'Programming Language' },
      { name: 'C++', category: 'Programming Language' },
      { name: 'Java', category: 'Programming Language' },
      { name: 'Python', category: 'Programming Language' },
      { name: 'JavaScript', category: 'Programming Language' },
      { name: 'HTML', category: 'Frontend' },
      { name: 'CSS', category: 'Frontend' },
      { name: 'React.js', category: 'Frontend Framework' },
      { name: 'Node.js', category: 'Backend Runtime' },
      { name: 'Express.js', category: 'Backend Framework' },
      { name: 'PostgreSQL', category: 'Database' },
      { name: 'Git', category: 'Version Control' },
      { name: 'GitHub', category: 'Collaboration & Hosting' },
      { name: 'VS Code', category: 'Development Environment' },
      { name: 'Figma', category: 'UI Design' },
      { name: 'Canva', category: 'Visual Design' }
    ]
  },
  {
    id: 'languages',
    label: 'Programming',
    description: 'Core languages used for software development, problem solving, and backend scripting.',
    items: [
      { name: 'C', category: 'Programming Language' },
      { name: 'C++', category: 'Programming Language' },
      { name: 'Java', category: 'Programming Language' },
      { name: 'Python', category: 'Programming Language' },
      { name: 'JavaScript', category: 'Programming Language' }
    ]
  },
  {
    id: 'web',
    label: 'Web & Backend',
    description: 'Frontend and backend technologies for full-stack web applications and relational storage.',
    items: [
      { name: 'HTML', category: 'Frontend' },
      { name: 'CSS', category: 'Frontend' },
      { name: 'React.js', category: 'Frontend Framework' },
      { name: 'Node.js', category: 'Backend Runtime' },
      { name: 'Express.js', category: 'Backend Framework' },
      { name: 'PostgreSQL', category: 'Database' }
    ]
  },
  {
    id: 'tools',
    label: 'Tools & Design',
    description: 'Version control, development workflows, and interface design tools.',
    items: [
      { name: 'Git', category: 'Version Control' },
      { name: 'GitHub', category: 'Collaboration & Hosting' },
      { name: 'VS Code', category: 'Development Environment' },
      { name: 'Figma', category: 'UI Design' },
      { name: 'Canva', category: 'Visual Design' }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01.',
    type: 'Internship',
    role: 'Flutter Development Intern',
    organization: 'IMAGECON INDIA PVT. LTD.',
    meta: 'Internship',
    summary:
      'Completed industry internship focused on Flutter mobile application development and practical cross-platform app building.'
  },
  {
    index: '02.',
    type: 'Internship',
    role: 'Project Intern — Web Scraping and Machine Learning',
    organization: 'CYBERNAUT',
    meta: 'Internship',
    summary:
      'Worked as a Project Intern focusing on automated web scraping pipelines and applied machine learning workflows.'
  },
  {
    index: '03.',
    type: 'Education',
    role: 'BE Computer Science and Engineering',
    organization: 'Knowledge Institute of Technology',
    meta: 'CGPA: 8.9',
    summary:
      'Pursuing Bachelor of Engineering in Computer Science and Engineering with an academic CGPA of 8.9 and Top 2 academic standing.'
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    recognition: 'Winner',
    title: 'National-Level Srinivasa Ramanujan Mathematical Competition'
  },
  {
    index: '02',
    recognition: 'Second Prize',
    title: 'Imagecon Engineers Day Contest'
  },
  {
    index: '03',
    recognition: 'Academic Excellence',
    title: 'Top 2 in Academics'
  },
  {
    index: '04',
    recognition: 'Top 10 Finalist',
    title: 'IBM AI Hackathon'
  },
  {
    index: '05',
    recognition: 'Leadership',
    title: 'ISTE Executive Member'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    issuer: 'HackerRank',
    title: 'Problem Solving (Basic)'
  },
  {
    issuer: 'HackerRank',
    title: 'C, Java (Basic) and Python (Basic)'
  },
  {
    issuer: 'NPTEL',
    title: 'Fundamentals of Manufacturing Processes',
    note: 'Elite Certificate'
  },
  {
    issuer: 'NPTEL',
    title: 'Social Networks'
  },
  {
    issuer: 'Mobile Development',
    title: 'Flutter Mobile App Development'
  },
  {
    issuer: 'Cybernaut',
    title: 'Cybernaut Tech Trio',
    note: 'Python (92%) · Java (95%) · C++ (95%)'
  }
];
