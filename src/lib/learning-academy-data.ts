export type AcademyPhase =
  | 'Phase 1 – Foundation'
  | 'Phase 2 – Practical Skills'
  | 'Phase 3 – Advanced Learning';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface TutorialItem {
  id: string;
  title: string;
  departmentId: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  isPriorityLaunch?: boolean;
  priorityRank?: number;
  whyFirst?: string;
}

export interface Department {
  number: string;
  id: string;
  title: string;
  shortName: string;
  purpose: string;
  badgeNote?: string;
  phase: AcademyPhase;
  practicalLabel: 'Practical activities' | 'Practical projects';
  practicalSummary: string;
  journeyIds: ('career' | 'business' | 'independent')[];
  tutorials: TutorialItem[];
}

export interface JourneyPath {
  id: 'career' | 'business' | 'independent';
  number: string;
  title: string;
  pillarLabel: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  recommendedDepartments: string[];
  starterTutorialIds: string[];
}

export interface RealBrandItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  focusAreas: string[];
  developmentStage: string;
  deliverables: string[];
  caseStudyHighlights: {
    stage: string;
    lesson: string;
    takeaway: string;
  }[];
  practicalAssignment: {
    title: string;
    instructions: string[];
    deliverables: string[];
  };
}

export const THREE_JOURNEYS: JourneyPath[] = [
  {
    id: 'career',
    number: '01',
    title: 'Get Ready for a Career',
    pillarLabel: 'Grow · Careers',
    subtitle: 'Learn skills, prepare for interviews and become workplace-ready.',
    description:
      'Build technical and digital confidence from the ground up, craft an ATS-friendly resume and LinkedIn profile, practice mock interviews, and transition smoothly—even after a career break.',
    outcomes: [
      'Master everyday computer & AI productivity tools',
      'Build a job-ready resume, portfolio & LinkedIn presence',
      'Prepare for HR, technical, and remote interviews',
      'Develop workplace communication & leadership presence',
    ],
    recommendedDepartments: [
      'digital-literacy',
      'programming',
      'ai-tech',
      'career-development',
      'personality-development',
    ],
    starterTutorialIds: ['DL01', 'CAREER03', 'CAREER09', 'PD01'],
  },
  {
    id: 'business',
    number: '02',
    title: 'Build Your Own Business',
    pillarLabel: 'Build · Businesses',
    subtitle: 'Learn entrepreneurship, create products and launch startups.',
    description:
      'Turn ideas into real products and brands. Validate markets, design your brand identity, build no-code or AI prototypes, manage startup finances, and learn from real brand journeys.',
    outcomes: [
      'Validate ideas with market & competitor research',
      'Build MVPs, websites & AI-powered prototypes',
      'Create brand identity, packaging & e-commerce stores',
      'Study real brands: Bella Cult, Carmen & Essénora',
    ],
    recommendedDepartments: [
      'entrepreneurship',
      'branding-marketing',
      'build-create',
      'financial-literacy',
    ],
    starterTutorialIds: ['START01', 'START04', 'BUILD01', 'BRAND02'],
  },
  {
    id: 'independent',
    number: '03',
    title: 'Become Independent',
    pillarLabel: 'Learn · Knowledge',
    subtitle: 'Develop digital skills, freelance, create services and earn independently.',
    description:
      'Package your creative, technical, or consulting skills into freelance services and digital products. Learn pricing, client communication, invoicing, and personal financial planning.',
    outcomes: [
      'Package skills into clear freelance offerings',
      'Win clients with strong portfolios & proposals',
      'Create Canva designs, content & digital products',
      'Manage budgets, savings, invoicing & cash flow',
    ],
    recommendedDepartments: [
      'freelancing',
      'creative-skills',
      'financial-literacy',
      'women-leadership',
    ],
    starterTutorialIds: ['FREE01', 'CREATIVE02', 'FIN01', 'EMPOWER03'],
  },
];

export const DEPARTMENTS: Department[] = [
  {
    number: '01',
    id: 'digital-literacy',
    title: 'Digital Literacy & Computer Fundamentals',
    shortName: 'Digital Literacy',
    purpose: 'Help beginners become confident using computers and digital tools.',
    badgeNote: 'Beginner friendly',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical activities',
    practicalSummary:
      'Create a professional document, prepare a spreadsheet, organise digital files and send a professional email.',
    journeyIds: ['career', 'independent'],
    tutorials: [
      { id: 'DL01', title: 'Computer Fundamentals for Beginners', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '60–75 min', isPriorityLaunch: true, priorityRank: 1, whyFirst: 'Supports absolute beginners' },
      { id: 'DL02', title: 'Understanding Hardware and Software', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'DL03', title: 'Windows Operating System Basics', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'DL04', title: 'Managing Files and Folders', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'DL05', title: 'Internet and Web Browsing', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'DL06', title: 'Email Writing and Management', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'DL07', title: 'Google Workspace Essentials', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'DL08', title: 'Microsoft Word, Excel and PowerPoint', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '90 min' },
      { id: 'DL09', title: 'Online Safety and Cybersecurity', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'DL10', title: 'Digital Productivity Tools', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'DL11', title: 'Cloud Storage and File Sharing', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'DL12', title: 'Essential Digital Skills for the Workplace', departmentId: 'digital-literacy', difficulty: 'Beginner', estimatedTime: '60 min' },
    ],
  },
  {
    number: '02',
    id: 'programming',
    title: 'Programming, Technology & Software Development',
    shortName: 'Programming',
    purpose: 'Help women enter technology careers and develop software.',
    phase: 'Phase 2 – Practical Skills',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Personal portfolio website, calculator, task manager, database application and a simple full-stack application.',
    journeyIds: ['career', 'business'],
    tutorials: [
      { id: 'TECH01', title: 'Introduction to Programming', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'TECH02', title: 'HTML for Beginners', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'TECH03', title: 'CSS and Website Styling', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '75 min' },
      { id: 'TECH04', title: 'JavaScript Fundamentals', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '90 min' },
      { id: 'TECH05', title: 'Python Programming', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '90 min' },
      { id: 'TECH06', title: 'Python Projects for Beginners', departmentId: 'programming', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'TECH07', title: 'SQL and Database Fundamentals', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '75 min' },
      { id: 'TECH08', title: 'Git and GitHub', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'TECH09', title: 'Data Structures and Algorithms', departmentId: 'programming', difficulty: 'Intermediate', estimatedTime: '120 min' },
      { id: 'TECH10', title: 'React.js Fundamentals', departmentId: 'programming', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'TECH11', title: 'API Development and Integration', departmentId: 'programming', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'TECH12', title: 'Backend Development with Python', departmentId: 'programming', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'TECH13', title: 'Web Application Development', departmentId: 'programming', difficulty: 'Intermediate', estimatedTime: '120 min' },
      { id: 'TECH14', title: 'Software Testing Fundamentals', departmentId: 'programming', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'TECH15', title: 'Deploying Your First Website', departmentId: 'programming', difficulty: 'Beginner', estimatedTime: '45 min' },
    ],
  },
  {
    number: '03',
    id: 'ai-tech',
    title: 'Artificial Intelligence & Emerging Technologies',
    shortName: 'AI & Technology',
    purpose: 'Make AI accessible to beginners, professionals and aspiring AI entrepreneurs.',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'AI content assistant, AI chatbot, image-generation project, business automation and an AI-powered prototype.',
    journeyIds: ['career', 'business', 'independent'],
    tutorials: [
      { id: 'AI01', title: 'Introduction to Artificial Intelligence', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'AI02', title: 'Understanding Machine Learning', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'AI03', title: 'Introduction to Generative AI', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'AI04', title: 'Prompt Engineering Fundamentals', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '60–75 min', isPriorityLaunch: true, priorityRank: 2, whyFirst: 'Useful across careers and businesses' },
      { id: 'AI05', title: 'ChatGPT for Everyday Productivity', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'AI06', title: 'Gemini and Google AI Tools', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'AI07', title: 'AI for Content Creation', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'AI08', title: 'AI Image Generation', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'AI09', title: 'AI for Presentations and Documents', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'AI10', title: 'Python for Machine Learning', departmentId: 'ai-tech', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'AI11', title: 'Introduction to NLP', departmentId: 'ai-tech', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'AI12', title: 'Building AI Applications', departmentId: 'ai-tech', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'AI13', title: 'Introduction to AI Agents', departmentId: 'ai-tech', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'AI14', title: 'No-Code AI Automation', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'AI15', title: 'AI for Small Business', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'AI16', title: 'Responsible AI and AI Ethics', departmentId: 'ai-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
    ],
  },
  {
    number: '04',
    id: 'career-development',
    title: 'Career Development & Job Readiness',
    shortName: 'Career Development',
    purpose: 'Prepare women to apply for jobs, join organisations and grow professionally.',
    badgeNote: 'Core department',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Create a resume, complete a mock interview, build a LinkedIn profile and prepare a professional portfolio.',
    journeyIds: ['career'],
    tutorials: [
      { id: 'CAREER01', title: 'Discover Your Strengths and Career Interests', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAREER02', title: 'How to Choose the Right Career', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAREER03', title: 'Creating a Professional Resume', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '60–90 min', isPriorityLaunch: true, priorityRank: 3, whyFirst: 'Immediate career value' },
      { id: 'CAREER04', title: 'Writing an Effective Cover Letter', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAREER05', title: 'Building a LinkedIn Profile', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'CAREER06', title: 'Creating a Professional Portfolio', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '75 min' },
      { id: 'CAREER07', title: 'Understanding Job Descriptions', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'CAREER08', title: 'How to Apply for Jobs', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAREER09', title: 'Interview Preparation Fundamentals', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '60–75 min', isPriorityLaunch: true, priorityRank: 5, whyFirst: 'Helps job seekers' },
      { id: 'CAREER10', title: 'Common HR Interview Questions', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CAREER11', title: 'Technical Interview Preparation', departmentId: 'career-development', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'CAREER12', title: 'Aptitude and Logical Reasoning', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'CAREER13', title: 'Group Discussion Preparation', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAREER14', title: 'Mock Interview Practice', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'CAREER15', title: 'Salary Negotiation Fundamentals', departmentId: 'career-development', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'CAREER16', title: 'Understanding Corporate Culture', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'CAREER17', title: 'Workplace Communication', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CAREER18', title: 'Remote Work Readiness', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAREER19', title: 'Career Restart After a Break', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'CAREER20', title: 'Returning to Work After Motherhood or Caregiving', departmentId: 'career-development', difficulty: 'Beginner', estimatedTime: '60 min' },
    ],
  },
  {
    number: '05',
    id: 'personality-development',
    title: 'Personality Development & Communication',
    shortName: 'Personality Development',
    purpose: 'Develop confidence, communication, professional presence and leadership.',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical activities',
    practicalSummary:
      'Daily speaking exercises, self-introduction practice, presentation recording and confidence-building challenges.',
    journeyIds: ['career', 'independent', 'business'],
    tutorials: [
      { id: 'PD01', title: 'From Self-Doubt to Self-Belief', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '50–60 min', isPriorityLaunch: true, priorityRank: 4, whyFirst: 'Builds confidence' },
      { id: 'PD02', title: 'Building Self-Confidence', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PD03', title: 'Developing a Positive Mindset', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PD04', title: 'Effective Communication Skills', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'PD05', title: 'Professional English for the Workplace', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'PD06', title: 'Public Speaking for Beginners', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'PD07', title: 'Presentation Skills', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'PD08', title: 'Body Language and Professional Presence', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PD09', title: 'Active Listening', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'PD10', title: 'Emotional Intelligence', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'PD11', title: 'Time Management', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PD12', title: 'Decision-Making Skills', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PD13', title: 'Problem-Solving Skills', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PD14', title: 'Conflict Resolution', departmentId: 'personality-development', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'PD15', title: 'Leadership Fundamentals', departmentId: 'personality-development', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'PD16', title: 'Personal Branding', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'PD17', title: 'Networking and Relationship Building', departmentId: 'personality-development', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PD18', title: 'Handling Workplace Challenges', departmentId: 'personality-development', difficulty: 'Intermediate', estimatedTime: '50 min' },
    ],
  },
  {
    number: '06',
    id: 'entrepreneurship',
    title: 'Entrepreneurship & Startup Fundamentals',
    shortName: 'Entrepreneurship',
    purpose: 'Help women turn ideas into businesses.',
    badgeNote: 'Core department',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Create a business concept, competitor research report, business model canvas, business plan and pitch deck.',
    journeyIds: ['business'],
    tutorials: [
      { id: 'START01', title: 'Introduction to Entrepreneurship', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '60 min', isPriorityLaunch: true, priorityRank: 7, whyFirst: 'Introduces entrepreneurship' },
      { id: 'START02', title: 'Finding Your First Business Idea', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'START03', title: 'Identifying Business Opportunities', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'START04', title: 'Market Research for Beginners', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '60–75 min', isPriorityLaunch: true, priorityRank: 8, whyFirst: 'Helps validate ideas' },
      { id: 'START05', title: 'Competitor Analysis', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'START06', title: 'Identifying Your Target Audience', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'START07', title: 'Understanding Business Models', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'START08', title: 'Creating a Business Plan', departmentId: 'entrepreneurship', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'START09', title: 'Validating Your Business Idea', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'START10', title: 'Starting a Business With a Small Budget', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'START11', title: 'Building a Minimum Viable Product (MVP)', departmentId: 'entrepreneurship', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'START12', title: 'Understanding Startup Costs', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'START13', title: 'Business Registration Fundamentals', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'START14', title: 'Finding Suppliers and Vendors', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'START15', title: 'Pricing Your Products and Services', departmentId: 'entrepreneurship', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'START16', title: 'Customer Acquisition', departmentId: 'entrepreneurship', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'START17', title: 'Building Customer Relationships', departmentId: 'entrepreneurship', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'START18', title: 'Startup Funding Fundamentals', departmentId: 'entrepreneurship', difficulty: 'Intermediate', estimatedTime: '65 min' },
      { id: 'START19', title: 'Pitch Deck Creation', departmentId: 'entrepreneurship', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'START20', title: 'Scaling Your Business', departmentId: 'entrepreneurship', difficulty: 'Advanced', estimatedTime: '90 min' },
    ],
  },
  {
    number: '07',
    id: 'branding-marketing',
    title: 'Branding, Marketing & E-commerce',
    shortName: 'Branding & Marketing',
    purpose: 'Teach women to create, position and promote their own brands.',
    phase: 'Phase 2 – Practical Skills',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Create a brand identity, design product packaging, plan a social media calendar and build a basic online store.',
    journeyIds: ['business', 'independent'],
    tutorials: [
      { id: 'BRAND01', title: 'How to Name Your Brand', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'BRAND02', title: 'Creating Brand Identity', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BRAND03', title: 'Logo Design Fundamentals', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'BRAND04', title: 'Understanding Brand Positioning', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'BRAND05', title: 'Creating a Brand Story', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'BRAND06', title: 'Colour Psychology in Branding', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'BRAND07', title: 'Packaging and Label Design', departmentId: 'branding-marketing', difficulty: 'Intermediate', estimatedTime: '65 min' },
      { id: 'BRAND08', title: 'Product Photography', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BRAND09', title: 'Canva for Business', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BRAND10', title: 'Social Media Marketing', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BRAND11', title: 'Instagram Marketing', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'BRAND12', title: 'LinkedIn Marketing', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'BRAND13', title: 'Content Marketing', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BRAND14', title: 'SEO Fundamentals', departmentId: 'branding-marketing', difficulty: 'Intermediate', estimatedTime: '70 min' },
      { id: 'BRAND15', title: 'Email Marketing', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'BRAND16', title: 'Building a Business Website', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '75 min' },
      { id: 'BRAND17', title: 'E-commerce Fundamentals', departmentId: 'branding-marketing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BRAND18', title: 'Online Store Setup', departmentId: 'branding-marketing', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'BRAND19', title: 'Influencer Marketing', departmentId: 'branding-marketing', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'BRAND20', title: 'Marketing Campaign Planning', departmentId: 'branding-marketing', difficulty: 'Intermediate', estimatedTime: '70 min' },
    ],
  },
  {
    number: '08',
    id: 'build-create',
    title: 'Build & Create – Prototypes, Apps and Products',
    shortName: 'Build & Create',
    purpose: 'Help women turn ideas into tangible digital and physical products.',
    phase: 'Phase 2 – Practical Skills',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Website prototype, mobile application prototype, AI chatbot, digital product and business MVP.',
    journeyIds: ['business', 'career'],
    tutorials: [
      { id: 'BUILD01', title: 'From Idea to Prototype', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '60–75 min', isPriorityLaunch: true, priorityRank: 10, whyFirst: 'Demonstrates practical building' },
      { id: 'BUILD02', title: 'Introduction to Design Thinking', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'BUILD03', title: 'Understanding UI and UX', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'BUILD04', title: 'Creating Wireframes', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BUILD05', title: 'Designing App Interfaces', departmentId: 'build-create', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'BUILD06', title: 'Figma for Beginners', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '75 min' },
      { id: 'BUILD07', title: 'Building No-Code Websites', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '60–75 min', isPriorityLaunch: true, priorityRank: 9, whyFirst: 'Helps careers and startups' },
      { id: 'BUILD08', title: 'Creating No-Code Applications', departmentId: 'build-create', difficulty: 'Intermediate', estimatedTime: '80 min' },
      { id: 'BUILD09', title: 'Building AI-Powered Prototypes', departmentId: 'build-create', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'BUILD10', title: 'Introduction to Firebase', departmentId: 'build-create', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'BUILD11', title: 'Creating a Website With AI', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'BUILD12', title: 'Developing an MVP', departmentId: 'build-create', difficulty: 'Intermediate', estimatedTime: '90 min' },
      { id: 'BUILD13', title: 'Product Testing', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'BUILD14', title: 'User Feedback and Iteration', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'BUILD15', title: 'Deploying Your First Application', departmentId: 'build-create', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'BUILD16', title: 'Creating Digital Products', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '65 min' },
      { id: 'BUILD17', title: 'Developing Physical Product Concepts', departmentId: 'build-create', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'BUILD18', title: 'Product Photography and Presentation', departmentId: 'build-create', difficulty: 'Beginner', estimatedTime: '55 min' },
    ],
  },
  {
    number: '09',
    id: 'freelancing',
    title: 'Freelancing & Independent Work',
    shortName: 'Freelancing',
    purpose: 'Help women earn independently through skills and services.',
    phase: 'Phase 2 – Practical Skills',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Build a freelance portfolio, craft 3 service packages, write a client proposal and prepare a sample invoice.',
    journeyIds: ['independent'],
    tutorials: [
      { id: 'FREE01', title: 'Introduction to Freelancing', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FREE02', title: 'Identifying Your Freelance Skills', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FREE03', title: 'Choosing a Freelance Niche', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FREE04', title: 'Creating a Freelance Portfolio', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '70 min' },
      { id: 'FREE05', title: 'Creating Service Packages', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FREE06', title: 'Setting Freelance Rates', departmentId: 'freelancing', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'FREE07', title: 'Finding Your First Client', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'FREE08', title: 'Writing Winning Proposals', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'FREE09', title: 'Client Communication', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FREE10', title: 'Managing Freelance Projects', departmentId: 'freelancing', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'FREE11', title: 'Invoicing and Payments', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FREE12', title: 'Building a Personal Brand', departmentId: 'freelancing', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'FREE13', title: 'Selling Digital Products', departmentId: 'freelancing', difficulty: 'Intermediate', estimatedTime: '70 min' },
      { id: 'FREE14', title: 'Starting an Online Consultancy', departmentId: 'freelancing', difficulty: 'Intermediate', estimatedTime: '75 min' },
    ],
  },
  {
    number: '10',
    id: 'financial-literacy',
    title: 'Financial Literacy & Business Finance',
    shortName: 'Financial Literacy',
    purpose: 'Build financial awareness for personal independence and entrepreneurship.',
    phase: 'Phase 2 – Practical Skills',
    practicalLabel: 'Practical activities',
    practicalSummary:
      'Create a monthly personal budget, calculate product unit cost and build a simple business cash-flow sheet.',
    journeyIds: ['independent', 'business', 'career'],
    tutorials: [
      { id: 'FIN01', title: 'Personal Finance Fundamentals', departmentId: 'financial-literacy', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FIN02', title: 'Creating a Monthly Budget', departmentId: 'financial-literacy', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FIN03', title: 'Saving and Emergency Funds', departmentId: 'financial-literacy', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FIN04', title: 'Understanding Banking', departmentId: 'financial-literacy', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FIN05', title: 'Understanding Credit and Loans', departmentId: 'financial-literacy', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FIN06', title: 'Introduction to Investing', departmentId: 'financial-literacy', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'FIN07', title: 'Financial Goal Planning', departmentId: 'financial-literacy', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FIN08', title: 'Business Budgeting', departmentId: 'financial-literacy', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'FIN09', title: 'Understanding Revenue and Expenses', departmentId: 'financial-literacy', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FIN10', title: 'Cash Flow Management', departmentId: 'financial-literacy', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'FIN11', title: 'Product Costing', departmentId: 'financial-literacy', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'FIN12', title: 'Profit and Loss Fundamentals', departmentId: 'financial-literacy', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'FIN13', title: 'Financial Planning for Startups', departmentId: 'financial-literacy', difficulty: 'Advanced', estimatedTime: '75 min' },
    ],
  },
  {
    number: '11',
    id: 'creative-skills',
    title: 'Creative Skills & Digital Content Creation',
    shortName: 'Creative Skills',
    purpose: 'Help women develop creative skills and explore creative careers.',
    phase: 'Phase 2 – Practical Skills',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Design a brand poster in Canva, edit a short-form reel, write an editorial blog post and storyboard a creative workflow.',
    journeyIds: ['independent', 'business'],
    tutorials: [
      { id: 'CREATIVE01', title: 'Graphic Design Fundamentals', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'CREATIVE02', title: 'Canva Design Masterclass', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '60–75 min', isPriorityLaunch: true, priorityRank: 6, whyFirst: 'Practical creative skill' },
      { id: 'CREATIVE03', title: 'Adobe Photoshop Basics', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '75 min' },
      { id: 'CREATIVE04', title: 'Adobe Illustrator Basics', departmentId: 'creative-skills', difficulty: 'Intermediate', estimatedTime: '75 min' },
      { id: 'CREATIVE05', title: 'Digital Illustration', departmentId: 'creative-skills', difficulty: 'Intermediate', estimatedTime: '80 min' },
      { id: 'CREATIVE06', title: 'Photography Fundamentals', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CREATIVE07', title: 'Video Editing', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '70 min' },
      { id: 'CREATIVE08', title: 'Reels and Short Video Creation', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CREATIVE09', title: 'Content Writing', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CREATIVE10', title: 'Storytelling Fundamentals', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CREATIVE11', title: 'Blogging for Beginners', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CREATIVE12', title: 'Podcast Creation', departmentId: 'creative-skills', difficulty: 'Intermediate', estimatedTime: '70 min' },
      { id: 'CREATIVE13', title: 'YouTube Channel Development', departmentId: 'creative-skills', difficulty: 'Intermediate', estimatedTime: '70 min' },
      { id: 'CREATIVE14', title: 'AI-Assisted Creative Workflows', departmentId: 'creative-skills', difficulty: 'Beginner', estimatedTime: '60 min' },
    ],
  },
  {
    number: '12',
    id: 'women-leadership',
    title: 'Women, Leadership & Personal Empowerment',
    shortName: 'Women & Leadership',
    purpose: 'Support personal growth, leadership and independence.',
    phase: 'Phase 3 – Advanced Learning',
    practicalLabel: 'Practical activities',
    practicalSummary:
      'Complete a personal strengths audit, build a 90-day independence plan and practice structured negotiation scenarios.',
    journeyIds: ['career', 'business', 'independent'],
    tutorials: [
      { id: 'EMPOWER01', title: 'Understanding Your Personal Strengths', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'EMPOWER02', title: 'Setting Personal and Professional Goals', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'EMPOWER03', title: 'Building Financial Independence', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'EMPOWER04', title: 'Leadership for Women', departmentId: 'women-leadership', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'EMPOWER05', title: 'Women in Technology', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'EMPOWER06', title: 'Women in Entrepreneurship', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'EMPOWER07', title: 'Negotiation Skills', departmentId: 'women-leadership', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'EMPOWER08', title: 'Building Professional Networks', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'EMPOWER09', title: 'Work-Life Integration', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'EMPOWER10', title: 'Managing Career and Family Responsibilities', departmentId: 'women-leadership', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'EMPOWER11', title: 'Mentoring and Supporting Other Women', departmentId: 'women-leadership', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'EMPOWER12', title: 'Becoming a Confident Decision-Maker', departmentId: 'women-leadership', difficulty: 'Intermediate', estimatedTime: '55 min' },
    ],
  },
];

export const REAL_BRANDS: RealBrandItem[] = [
  {
    id: 'bella-cult',
    name: 'BELLA CULT',
    tagline: 'Fashion, Beauty & Lifestyle Magazine',
    category: 'Editorial Media & Publishing',
    summary:
      'How to build a fashion, beauty and lifestyle magazine from editorial planning and cultural research to Canva layout design, publishing, and audience growth.',
    focusAreas: [
      'Magazine planning',
      'Editorial research',
      'Canva page design',
      'Publishing and marketing',
    ],
    developmentStage: 'Issue Concept, Editorial Grid & Launch Distribution',
    deliverables: [
      'Blog articles explaining the process',
      'Step-by-step tutorials',
      'Downloadable PDF guides',
      'Editable worksheets',
      'Business templates',
      'Practical assignments',
      'Lessons learned and case studies',
    ],
    caseStudyHighlights: [
      {
        stage: '01. Magazine Planning & Voice',
        lesson:
          'Define a clear reader persona and 4 recurring editorial columns (Culture, Style Notes, Voices, Visual Essays) before designing a single page.',
        takeaway: 'An issue flat-plan prevents layout chaos and keeps contributors aligned.',
      },
      {
        stage: '02. Editorial Research & Story Angles',
        lesson:
          'Pair trend observation with real interviews and primary moodboards so every feature feels original rather than generic.',
        takeaway: 'Strong editorial curation is built on verifiable sources and clear visual direction.',
      },
      {
        stage: '03. Canva Page Design & Typography',
        lesson:
          'Lock a 2-font editorial pairing (1 expressive serif + 1 clean sans-serif), consistent column margins, and generous whitespace across spreads.',
        takeaway: 'Restraint in typography and margin rhythm is what makes an indie magazine feel print-grade.',
      },
      {
        stage: '04. Publishing & Community Marketing',
        lesson:
          'Release teaser spreads 10 days before launch, offer an interactive digital flip-edition, and feature contributor spotlights.',
        takeaway: 'Every contributor and featured creator becomes an organic distribution partner.',
      },
    ],
    practicalAssignment: {
      title: 'Design a 4-Page Mini Editorial Spread',
      instructions: [
        'Choose a niche theme (e.g., Sustainable Campus Fashion or Women Creators in Tech).',
        'Create a flat-plan outline listing the cover, editor note, and 2-page feature spread.',
        'Build the spread in Canva using a 2-font hierarchy and consistent 16px+ outer margins.',
        'Draft 3 social teaser captions announcing the issue.',
      ],
      deliverables: [
        '1-page editorial flat-plan worksheet',
        '4-page exported PDF magazine sample',
        'Launch marketing checklist',
      ],
    },
  },
  {
    id: 'carmen',
    name: 'CARMEN',
    tagline: 'Premium Candle & Home Fragrance Brand',
    category: 'Artisanal Physical Product Brand',
    summary:
      'How to develop a premium candle and home fragrance brand—covering scent story concepting, wax & wick burn testing, label compliance, packaging, and unit economics.',
    focusAreas: [
      'Product concept',
      'Candle materials and testing',
      'Packaging',
      'Pricing and marketing',
    ],
    developmentStage: 'Formulation Testing, Packaging & Cost-to-Retail Pricing',
    deliverables: [
      'Blog articles explaining the process',
      'Step-by-step tutorials',
      'Downloadable PDF guides',
      'Editable worksheets',
      'Business templates',
      'Practical assignments',
      'Lessons learned and case studies',
    ],
    caseStudyHighlights: [
      {
        stage: '01. Product Concept & Scent Architecture',
        lesson:
          'Design a cohesive 3-scent launch collection (Calm Botanical, Warm Amber, Crisp Citrus) rather than 15 scattered scents.',
        takeaway: 'A focused collection reduces inventory risk and clarifies brand storytelling.',
      },
      {
        stage: '02. Materials, Wax Ratios & Burn Testing',
        lesson:
          'Log every test pour in a burn-test sheet: wax type (soy/coconut blend), fragrance load percentage (6%–10%), wick size, melt pool diameter at 2 hours, and hot throw.',
        takeaway: 'Consistent safety and clean burn performance come from documented batch testing.',
      },
      {
        stage: '03. Packaging & Unboxing Experience',
        lesson:
          'Select heat-safe amber vessels, moisture-resistant matte labels with mandatory CLP/safety icons, and recyclable corrugated inserts.',
        takeaway: 'Great packaging balances unboxing elegance with breakage protection during shipping.',
      },
      {
        stage: '04. Pricing, Margins & Launch Marketing',
        lesson:
          'Calculate landed COGS (wax + fragrance + jar + wick + label + box) and price at 3x–4x cost to support wholesale and marketing.',
        takeaway: 'Never set retail prices by guessing—unit costing protects profitability from day one.',
      },
    ],
    practicalAssignment: {
      title: 'Build a Product Concept & Unit Costing Sheet',
      instructions: [
        'Define 1 signature candle SKU including vessel size, wax blend, and top/middle/base scent notes.',
        'Create a batch testing log template tracking pour temperature, wick size, and burn time.',
        'Calculate total Cost of Goods Sold (COGS) and suggest both Direct-to-Consumer and Wholesale prices.',
      ],
      deliverables: [
        'Completed scent story & label checklist',
        'Batch burn-test log worksheet',
        'Unit costing & pricing breakdown',
      ],
    },
  },
  {
    id: 'essenora',
    name: 'ESSÉNORA',
    tagline: 'Skincare & Botanical Fragrance Brand',
    category: 'Beauty, Formulation & Compliance',
    summary:
      'How to develop a skincare and fragrance brand from beauty market research and positioning to packaging, ingredient labelling, and safety compliance.',
    focusAreas: [
      'Beauty market research',
      'Product positioning',
      'Packaging and labelling',
      'Product safety and compliance',
    ],
    developmentStage: 'Market Positioning, Label Compliance & Safety Documentation',
    deliverables: [
      'Blog articles explaining the process',
      'Step-by-step tutorials',
      'Downloadable PDF guides',
      'Editable worksheets',
      'Business templates',
      'Practical assignments',
      'Lessons learned and case studies',
    ],
    caseStudyHighlights: [
      {
        stage: '01. Beauty Market Research & Gap Analysis',
        lesson:
          'Map customer skin concerns, daily routines, and price tiers to discover underserved needs instead of copying crowded hero SKUs.',
        takeaway: 'Specificity (e.g., barrier-friendly daily mist for humid climates) beats broad generic claims.',
      },
      {
        stage: '02. Brand Positioning & Honest Claims',
        lesson:
          'Craft clear, benefit-led messaging while avoiding unverified medical claims that trigger regulatory violations.',
        takeaway: 'Trust in beauty is earned through transparent ingredient education, not exaggerated promises.',
      },
      {
        stage: '03. Packaging & INCI Labelling Standards',
        lesson:
          'Include full INCI ingredient list in descending order of concentration, net weight, batch code, manufacturing/expiry dates, usage instructions, and manufacturer contact.',
        takeaway: 'Compliant labelling is a legal foundation before selling a single bottle.',
      },
      {
        stage: '04. Product Safety, Stability & Compliance',
        lesson:
          'Work with certified formulation labs for microbial/preservative efficacy testing, stability checks, and local cosmetic licensing.',
        takeaway: 'Customer safety is non-negotiable—document every stability and patch-test record.',
      },
    ],
    practicalAssignment: {
      title: 'Draft a Compliant Skincare Product Brief & Label Checklist',
      instructions: [
        'Research 3 competing skincare or fragrance products and summarize their pricing and positioning.',
        'Draft a hero product brief specifying target skin/scent need, key ingredients, and safe marketing claims.',
        'Audit a mock front-and-back product label against essential compliance elements (INCI, batch code, net volume, warnings).',
      ],
      deliverables: [
        'Competitor positioning matrix',
        'Compliant product label checklist',
        'Safety & stability verification plan',
      ],
    },
  },
];

export const TUTORIAL_STANDARD_SECTIONS = [
  { num: 1, title: 'Introduction', content: 'What will the learner learn?' },
  { num: 2, title: 'Learning objectives', content: 'What will she be able to do?' },
  { num: 3, title: 'Prerequisites', content: 'What should she know first?' },
  { num: 4, title: 'Concepts', content: 'Explain the topic in simple language' },
  { num: 5, title: 'Step-by-step lessons', content: 'Detailed practical instructions' },
  { num: 6, title: 'Examples', content: 'Real-world examples' },
  { num: 7, title: 'Practical exercise', content: 'Activity to complete' },
  { num: 8, title: 'Mini project', content: 'Apply the knowledge' },
  { num: 9, title: 'Knowledge check', content: 'Quiz with answers and explanations' },
  { num: 10, title: 'Resources', content: 'PDFs, templates and useful links' },
  { num: 11, title: 'Further learning', content: 'Recommended next tutorials' },
  { num: 12, title: 'Completion', content: 'Summary and completion criteria' },
];

export const PRODUCTION_PIPELINE = [
  { step: 1, title: 'Select the topic', desc: 'Choose one tutorial from the 12-department catalogue.' },
  { step: 2, title: 'Generate the content', desc: 'Use the Master Prompt to draft the complete lesson modules.' },
  { step: 3, title: 'Verify the content', desc: 'Check technical accuracy, examples, ethics, and references.' },
  { step: 4, title: 'Create learning materials', desc: 'Prepare PDF guides, editable worksheets, slides, and quizzes.' },
  { step: 5, title: 'Create demonstrations', desc: 'Record walkthrough videos or step-by-step practical demos.' },
  { step: 6, title: 'Publish', desc: 'Add the verified tutorial to the corresponding department.' },
  { step: 7, title: 'Review and improve', desc: 'Update content, collect learner feedback, and add advanced follow-ups.' },
];

export const ACADEMY_PHASES: { phase: AcademyPhase; focus: string; departments: string[] }[] = [
  {
    phase: 'Phase 1 – Foundation',
    focus: 'Digital literacy, career development, personality development, AI fundamentals and entrepreneurship.',
    departments: [
      'Digital Literacy & Computer Fundamentals',
      'Career Development & Job Readiness',
      'Personality Development & Communication',
      'Artificial Intelligence & Emerging Technologies',
      'Entrepreneurship & Startup Fundamentals',
    ],
  },
  {
    phase: 'Phase 2 – Practical Skills',
    focus: 'Programming, marketing, design, freelancing, finance and prototype building.',
    departments: [
      'Programming, Technology & Software Development',
      'Branding, Marketing & E-commerce',
      'Build & Create – Prototypes, Apps and Products',
      'Freelancing & Independent Work',
      'Financial Literacy & Business Finance',
      'Creative Skills & Digital Content Creation',
    ],
  },
  {
    phase: 'Phase 3 – Advanced Learning',
    focus: 'AI engineering, advanced startup development, leadership, business scaling and real-brand case studies.',
    departments: [
      'Women, Leadership & Personal Empowerment',
      'Learn Through Real Brands (Bella Cult, Carmen, Essénora)',
    ],
  },
];

export const MASTER_PROMPT_TEMPLATE = `# MASTER PROMPT — SheCodesHerWay Learning Academy

Act as the Senior Instructional Designer, Educational Content Developer, Technical Educator and Curriculum Architect for SheCodesHerWay.

## About SheCodesHerWay
SheCodesHerWay is a women-led learning, career development and entrepreneurship ecosystem founded by Prerana Kailash Pattnaik.
Our mission is to empower women with accessible knowledge, practical skills, career resources, entrepreneurship guidance, mentorship and opportunities.
Our tagline: Learn. Grow. Build. Lead.

We support women who want to:
- Learn new skills.
- Enter the technology industry.
- Prepare for employment.
- Restart their careers after a break.
- Improve their personality and communication.
- Become freelancers.
- Start their own businesses.
- Develop products and prototypes.
- Build digital applications.
- Become independent entrepreneurs and leaders.

## Your Task
Create a complete, high-quality educational tutorial for the SheCodesHerWay Learning Academy.

Tutorial topic: [INSERT TOPIC]
Department: [INSERT DEPARTMENT]
Target audience: [BEGINNER / INTERMEDIATE / ADVANCED]
Difficulty level: [LEVEL]

## Required Tutorial Structure

### 1. Tutorial Overview
- Tutorial title.
- Short description.
- Target audience.
- Difficulty level.
- Estimated learning time.
- Prerequisites.
- Learning outcomes.

### 2. Introduction
Explain the topic in simple, beginner-friendly language.
Describe why this skill is important and how women can use it in real life, careers or businesses.

### 3. Learning Modules
Divide the tutorial into logical modules.
For each module:
- Explain the concept.
- Define important terminology.
- Provide step-by-step instructions.
- Include practical examples.
- Explain common mistakes.
- Provide useful tips.
- Include visual or diagram suggestions where appropriate.

### 4. Practical Demonstration
Provide a complete hands-on demonstration.
Include: Required tools, Setup instructions, Detailed steps, Expected output, Troubleshooting guidance.
For coding tutorials, provide working code, explain each important section and include expected results.

### 5. Real-World Application
Explain how the learner can use this skill: in a job, in a professional project, in freelancing, in a startup, and in everyday life.

### 6. Practical Assignment
Create an exercise that learners can complete independently. Provide instructions, expected deliverables and evaluation criteria.

### 7. Mini Project
Create one realistic project based on the tutorial. Include project objective, requirements, tools, implementation steps, final deliverables, and evaluation rubric.

### 8. Knowledge Assessment
Create: 5 multiple-choice questions, 3 short-answer questions, 2 practical questions. Provide correct answers and explanations.

### 9. Downloadable Resources
Suggest relevant PDF guides, checklists, worksheets, templates, reference sheets, calculators, and project files. Do not claim a downloadable file exists unless it has actually been created.

### 10. Further Learning
Recommend five related tutorials from the SheCodesHerWay Learning Academy. Explain what the learner should study next.

### 11. Completion Summary
Summarise the important concepts and skills gained. Provide a clear checklist of what the learner should now be able to accomplish.

## Educational Standards
1. Use simple, professional and encouraging language.
2. Make lessons beginner-friendly without sacrificing accuracy.
3. Explain every important technical concept.
4. Never invent tools, features, facts or references.
5. Use current documentation for technology tutorials when needed.
6. Provide practical and realistic examples.
7. Avoid unnecessary motivational filler.
8. Include safety, privacy, legal and ethical considerations where relevant.
9. Use original explanations and examples.
10. Make the tutorial useful for independent self-learning.

## Brand Voice
Professional, welcoming, empowering, practical, inclusive and encouraging.
Do not make women feel that they need prior technical knowledge to begin.
Every tutorial should help learners move from understanding to practical application.

Final objective: Help every woman learn something useful, practise it independently and apply it to her career, business or personal development.
SheCodesHerWay — Learn. Grow. Build. Lead.`;

export function getAllTutorials(): TutorialItem[] {
  return DEPARTMENTS.flatMap((d) => d.tutorials);
}

export function getPriorityLaunchTutorials(): TutorialItem[] {
  return getAllTutorials()
    .filter((t) => t.isPriorityLaunch)
    .sort((a, b) => (a.priorityRank || 99) - (b.priorityRank || 99));
}

export function getTutorialById(id: string): { tutorial: TutorialItem; department: Department } | null {
  const upperId = id.toUpperCase();
  for (const dept of DEPARTMENTS) {
    const found = dept.tutorials.find((t) => t.id.toUpperCase() === upperId);
    if (found) {
      return { tutorial: found, department: dept };
    }
  }
  return null;
}
