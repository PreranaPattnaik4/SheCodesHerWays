export type AcademyPhase =
  | 'Phase 1 – Foundation'
  | 'Phase 2 – Career & Independent Work'
  | 'Phase 3 – Entrepreneurship & Business Building'
  | 'Phase 4 – Advanced Growth';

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
  learningOutcomes: string[];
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

export interface FlagshipProgrammeDeliverable {
  title: string;
  departmentRef: string;
  tutorialId: string;
  summary: string;
}

export const PRIMARY_OUTCOMES = [
  {
    number: '01',
    id: 'career' as const,
    title: 'Career Development',
    summary:
      'Prepare women to enter organisations, build standout CVs and portfolios, crack interviews, and grow professionally.',
    departmentNums: 'Departments 01, 02, 03, 04',
  },
  {
    number: '02',
    id: 'business' as const,
    title: 'Entrepreneurship',
    summary:
      'Help women research ideas, design brands, build AI prototypes and products, and operate sustainable businesses.',
    departmentNums: 'Departments 02, 06, 07, 08, 09',
  },
  {
    number: '03',
    id: 'independent' as const,
    title: 'Independence & Leadership',
    summary:
      'Help women earn independently through freelancing and digital services, master money, and lead with confidence.',
    departmentNums: 'Departments 01, 03, 05, 09, 10',
  },
];

export const AI_BUSINESS_BUILDER_PROGRAMME = {
  eyebrow: 'Signature Flagship Programme',
  title: 'AI BUSINESS BUILDER',
  subtitle: 'From Idea to Enterprise',
  description:
    'An integrated practical learning programme to help women research, plan, build, launch and grow their own businesses using AI and emerging technologies.',
  connectedDepartmentsLabel: 'Connects Departments 02, 06, 07, 08, 09 & 10',
  deliverables: [
    {
      title: 'Business opportunity report',
      departmentRef: 'Dept 02 · AI & Emerging Tech',
      tutorialId: 'AI15',
      summary: 'Use AI market scanning to spot high-potential business problems and opportunities.',
    },
    {
      title: 'Market research',
      departmentRef: 'Dept 06 · Entrepreneurship',
      tutorialId: 'ENT04',
      summary: 'Combine customer discovery interviews with AI synthesis to validate real buyer demand.',
    },
    {
      title: 'Business model and business plan',
      departmentRef: 'Dept 06 · Entrepreneurship',
      tutorialId: 'ENT07',
      summary: 'Structure revenue streams, pricing, and lean execution inside a one-page Business Model Canvas.',
    },
    {
      title: 'Brand identity',
      departmentRef: 'Dept 07 · Branding & Marketing',
      tutorialId: 'MKT03',
      summary: 'Craft a distinct name, positioning, visual palette, and voice guide that customers trust.',
    },
    {
      title: 'Product or service concept',
      departmentRef: 'Dept 08 · Build & Create',
      tutorialId: 'PROD01',
      summary: 'Shape your digital tool, physical good, or service offer with clear user specifications.',
    },
    {
      title: 'Website or prototype',
      departmentRef: 'Dept 08 · Build & Create',
      tutorialId: 'TECH03',
      summary: 'Build a working AI-powered web prototype or landing page using vibe coding & no-code tools.',
    },
    {
      title: 'Financial plan',
      departmentRef: 'Dept 09 · Business Finance',
      tutorialId: 'FIN06',
      summary: 'Calculate unit economics, startup budget, margins, and 12-month cash flow clarity.',
    },
    {
      title: 'Marketing strategy',
      departmentRef: 'Dept 07 · Branding & Marketing',
      tutorialId: 'MKT20',
      summary: 'Launch an organic content, SEO, WhatsApp, and e-commerce customer acquisition plan.',
    },
    {
      title: 'Business launch plan',
      departmentRef: 'Dept 10 · Leadership & Scaling',
      tutorialId: 'ADV12',
      summary: 'Assemble SOPs, partnerships, and a 90-day enterprise launch roadmap.',
    },
  ] as FlagshipProgrammeDeliverable[],
};

export const THREE_JOURNEYS: JourneyPath[] = [
  {
    id: 'career',
    number: '01',
    title: 'Career Development',
    pillarLabel: 'Outcome 01 · Jobs & Organisational Growth',
    subtitle: 'Enter organisations, ace interviews, master AI & design tools, and advance confidently.',
    description:
      'Build workplace confidence, executive communication, ATS-ready CVs, LinkedIn visibility, technical/HR interview readiness, and AI + creative digital skills to thrive inside modern teams.',
    outcomes: [
      'Craft ATS-friendly resumes, LinkedIn profiles, and proof-of-work portfolios',
      'Master HR, behavioral, aptitude, group discussion & technical interviews',
      'Build practical AI literacy and Canva/Adobe digital productivity',
      'Transition smoothly into first jobs, internships, or return-to-work roles',
    ],
    recommendedDepartments: [
      'personality-communication',
      'ai-emerging-tech',
      'design-creative-tools',
      'career-development-job-readiness',
      'build-create-products',
      'advanced-scaling-leadership',
    ],
    starterTutorialIds: ['CAR01', 'CAR02', 'PERS13', 'AI10'],
  },
  {
    id: 'business',
    number: '02',
    title: 'Entrepreneurship',
    pillarLabel: 'Outcome 02 · Start & Operate Businesses',
    subtitle: 'Turn ideas into validated startups, compelling brands, live AI products, and profitable ventures.',
    description:
      'Move step-by-step from spotting opportunities and customer validation to Business Model Canvas, brand identity, vibe-coded prototypes, online stores, and sound financial management.',
    outcomes: [
      'Validate customer demand and build lean startup business plans',
      'Build AI-powered websites, prototypes, and digital/physical products',
      'Launch cohesive brands, content engines, and online stores',
      'Manage unit economics, startup budgets, cash flow, and launch strategy',
    ],
    recommendedDepartments: [
      'entrepreneurship-startups',
      'branding-marketing-ecommerce',
      'build-create-products',
      'financial-literacy-business-finance',
      'ai-emerging-tech',
      'advanced-scaling-leadership',
    ],
    starterTutorialIds: ['ENT01', 'ENT07', 'TECH03', 'MKT01'],
  },
  {
    id: 'independent',
    number: '03',
    title: 'Independence & Leadership',
    pillarLabel: 'Outcome 03 · Freelance, Finance & Lead',
    subtitle: 'Earn independently through remote work & digital services while mastering money and leadership.',
    description:
      'Achieve lasting financial and professional autonomy by turning design, content, and technical skills into freelance services, pricing profitably, and growing into a capable leader.',
    outcomes: [
      'Deliver client-ready design, content, and digital service packages',
      'Win international freelance contracts and remote work with strong pitches',
      'Master personal wealth, taxes, invoicing, and business financial clarity',
      'Scale teams, win fellowships, and lead with sustainable social impact',
    ],
    recommendedDepartments: [
      'freelancing-remote-work',
      'design-creative-tools',
      'financial-literacy-business-finance',
      'personality-communication',
      'advanced-scaling-leadership',
    ],
    starterTutorialIds: ['FREE01', 'DES01', 'FIN01', 'ADV01'],
  },
];

export const DEPARTMENTS: Department[] = [
  {
    number: '01',
    id: 'personality-communication',
    title: 'Personality Development & Communication',
    shortName: 'Personality & Communication',
    purpose: 'Confidence, communication, professional presence and leadership foundations.',
    badgeNote: 'Phase 1 · Foundation',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical activities',
    practicalSummary:
      '60-second personal elevator pitch, mock STAR behavioral interview practice, vocal & camera confidence drills, assertive workplace boundary scripts, and a 5-minute leadership talk.',
    learningOutcomes: [
      'Speak clearly and project calm confidence in meetings, pitches, and interviews.',
      'Build emotional intelligence, active listening, and assertive communication habits.',
      'Deliver structured stories, executive presence, and everyday leadership.',
    ],
    journeyIds: ['career', 'business', 'independent'],
    tutorials: [
      { id: 'PERS01', title: 'Self-Awareness, Values & Discovering Your Core Strengths', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'PERS02', title: 'Building Lasting Self-Confidence & Overcoming Imposter Syndrome', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PERS03', title: 'Active Listening & Empathetic Communication in Teams', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'PERS04', title: 'Speaking Clearly & Structuring Your Thoughts Under Pressure', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PERS05', title: 'Body Language, Eye Contact, Posture & Vocal Modulation', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PERS06', title: 'Public Speaking & Storytelling Without Stage Anxiety', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'PERS07', title: 'On-Camera Confidence & Leading Effective Virtual Meetings', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'PERS08', title: 'Professional Emails, Chat Messages & Clear Workplace Writing', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PERS09', title: 'Emotional Intelligence: Self-Regulation, Resilience & Stress Habits', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PERS10', title: 'Assertive Communication: Setting Healthy Boundaries Gracefully', departmentId: 'personality-communication', difficulty: 'Intermediate', estimatedTime: '45 min' },
      { id: 'PERS11', title: 'Personal Branding & Delivering a Memorable 60-Second Elevator Pitch', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PERS12', title: 'Professional Networking, Mentorship Outreach & LinkedIn Etiquette', departmentId: 'personality-communication', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PERS13', title: 'Interview Mastery: Answering HR & Behavioral Questions Using STAR', departmentId: 'personality-communication', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'PERS14', title: 'Negotiating Salaries, Promotions & Freelance Rates Confidently', departmentId: 'personality-communication', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'PERS15', title: 'Giving & Receiving Constructive Feedback Without Tension', departmentId: 'personality-communication', difficulty: 'Intermediate', estimatedTime: '45 min' },
      { id: 'PERS16', title: 'Conflict Resolution & Collaborative Problem-Solving at Work', departmentId: 'personality-communication', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'PERS17', title: 'Executive Presence, Accountability & Everyday Leadership Habits', departmentId: 'personality-communication', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'PERS18', title: 'Capstone: Deliver & Review Your 5-Minute Leadership Presence Talk', departmentId: 'personality-communication', difficulty: 'Intermediate', estimatedTime: '60 min' },
    ],
  },
  {
    number: '02',
    id: 'ai-emerging-tech',
    title: 'Artificial Intelligence & Emerging Technologies',
    shortName: 'AI & Emerging Tech',
    purpose: 'AI literacy, AI assistants, prompt engineering and emerging technologies.',
    badgeNote: 'Phase 1 · Foundation',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Personal prompt playbook, NotebookLM research notebook, automated no-code AI workflow, custom GPT/Gem assistant, and a validated AI micro-product concept.',
    learningOutcomes: [
      'Use Gemini, ChatGPT, Claude, and NotebookLM for faster research and daily work.',
      'Write structured role-and-constraint prompts and verify AI accuracy responsibly.',
      'Design automated workflows and identify profitable AI business opportunities.',
    ],
    journeyIds: ['career', 'business', 'independent'],
    tutorials: [
      { id: 'AI01', title: 'AI Foundations in Plain English: How Modern AI Actually Works', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'AI02', title: 'Exploring Gemini, ChatGPT & Claude: Choosing the Right AI Partner', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'AI03', title: 'Prompt Engineering Essentials: Role, Context, Constraints & Examples', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'AI04', title: 'Smart Research, Study & Synthesis With NotebookLM & Gemini', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'AI05', title: 'Everyday AI Productivity: Emails, Meeting Notes, Summaries & Planning', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'AI06', title: 'AI Visuals & Presentations: Generating Images, Slides & Mockups', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'AI07', title: 'Building Custom AI Assistants & Gems for Repeated Workflows', departmentId: 'ai-emerging-tech', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'AI08', title: 'No-Code AI Automation With Zapier, Make & Google Workspace', departmentId: 'ai-emerging-tech', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'AI09', title: 'Multimodal AI: Voice, Audio, Video & Document Analysis Workflows', departmentId: 'ai-emerging-tech', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'AI10', title: 'AI for Career Transitions: Tailoring Resumes, Portfolios & Interview Prep', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'AI11', title: 'AI for Small Businesses: Customer Support, Content & Operations', departmentId: 'ai-emerging-tech', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'AI12', title: 'Spotting AI Hallucinations, Fact-Checking & Verification Habits', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'AI13', title: 'Responsible AI, Copyright, Bias & Data Privacy for Creators', departmentId: 'ai-emerging-tech', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'AI14', title: 'Emerging Tech Landscape: AI Agents, Cloud APIs, IoT & Spatial Tools', departmentId: 'ai-emerging-tech', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'AI15', title: 'AI Entrepreneurship: Spotting Profitable AI Micro-Product Ideas', departmentId: 'ai-emerging-tech', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'AI16', title: 'Capstone: Build & Present Your Personal AI Workflow or Micro-Tool', departmentId: 'ai-emerging-tech', difficulty: 'Advanced', estimatedTime: '75 min' },
    ],
  },
  {
    number: '03',
    id: 'design-creative-tools',
    title: 'Design, Digital Skills & Creative Tools',
    shortName: 'Design & Creative Tools',
    purpose: 'Canva, Adobe, graphic design, editorial art direction and digital productivity.',
    badgeNote: 'Canva, Adobe & Creative Systems',
    phase: 'Phase 1 – Foundation',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Canva brand kit, high-converting social graphic series, Adobe Photoshop & Illustrator assets, BELLA CULT-style editorial spread, presentation deck, and visual portfolio.',
    learningOutcomes: [
      'Apply typography, layout hierarchy, color harmony, and visual art direction.',
      'Produce clean visual assets across Canva, Adobe Photoshop, Illustrator, and Express.',
      'Design client-ready presentations, editorial spreads, and visual portfolios.',
    ],
    journeyIds: ['career', 'independent', 'business'],
    tutorials: [
      { id: 'DES01', title: 'Canva Fundamentals', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'DES02', title: 'Graphic Design Principles', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'DES03', title: 'Social Media Design', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'DES04', title: 'Adobe Photoshop', departmentId: 'design-creative-tools', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'DES05', title: 'Adobe Illustrator', departmentId: 'design-creative-tools', difficulty: 'Intermediate', estimatedTime: '65 min' },
      { id: 'DES06', title: 'Adobe Express', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'DES07', title: 'Presentation Design', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'DES08', title: 'Digital Content Creation & Visual Asset Systems', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'DES09', title: 'Portfolio Design', departmentId: 'design-creative-tools', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'CRE04', title: 'Real Brand Lab: Editorial Magazine Layout & Flat-Planning (BELLA CULT)', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CRE10', title: 'Art Direction, Moodboards & Visual Consistency Across Channels', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CRE11', title: 'Using AI as a Brainstorming & Creative Repurposing Co-Pilot Ethically', departmentId: 'design-creative-tools', difficulty: 'Beginner', estimatedTime: '45 min' },
    ],
  },
  {
    number: '04',
    id: 'career-development-job-readiness',
    title: 'Career Development & Job Readiness',
    shortName: 'Career & Job Readiness',
    purpose: 'Resume, LinkedIn, interviews, aptitude, portfolios and workplace readiness.',
    badgeNote: 'Key Employment Department',
    phase: 'Phase 2 – Career & Independent Work',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Targeted career roadmap, ATS-compliant CV & cover letter, optimised LinkedIn profile, 3-project career portfolio, mock HR + technical interview bank, and offer negotiation sheet.',
    learningOutcomes: [
      'Build ATS-optimized resumes, LinkedIn profiles, and verifiable work portfolios.',
      'Navigate aptitude tests, group discussions, HR interviews, and technical rounds calmly.',
      'Prepare confidently for internships, return-to-work transitions, and salary negotiations.',
    ],
    journeyIds: ['career'],
    tutorials: [
      { id: 'CAR01', title: 'Career Exploration & Strategic Career Planning', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAR02', title: 'Resume & ATS-Friendly CV Writing', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CAR03', title: 'LinkedIn Profile Development & Recruiter Visibility', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CAR04', title: 'Portfolio Development & Proof-of-Work Case Studies', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CAR05', title: 'Job Search Strategies, Referrals & Hidden Opportunities', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAR06', title: 'Interview Preparation Framework & Company Research', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAR07', title: 'HR Interview Questions & Behavioral Storytelling', departmentId: 'career-development-job-readiness', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'CAR08', title: 'Technical & Role-Based Interview Preparation', departmentId: 'career-development-job-readiness', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'CAR09', title: 'Aptitude, Logical Reasoning & Assessment Tests', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CAR10', title: 'Group Discussion Strategy & Collaborative Speaking', departmentId: 'career-development-job-readiness', difficulty: 'Intermediate', estimatedTime: '45 min' },
      { id: 'CAR11', title: 'Professional English & Clear Business Communication', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CAR12', title: 'Workplace Etiquette, Hybrid Teamwork & Professional Ethics', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CAR13', title: 'Salary Negotiation, Benefits Review & Offer Evaluation', departmentId: 'career-development-job-readiness', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'CAR14', title: 'Return-to-Work Preparation After a Career Break', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CAR15', title: 'Internship Readiness & First-90-Days Job Success', departmentId: 'career-development-job-readiness', difficulty: 'Beginner', estimatedTime: '50 min' },
    ],
  },
  {
    number: '05',
    id: 'freelancing-remote-work',
    title: 'Freelancing, Remote Work & Digital Services',
    shortName: 'Freelancing & Remote Work',
    purpose: 'Find clients, build portfolios, pitch services, monetize digital skills and work independently.',
    badgeNote: 'Independent Earning & Creator Services',
    phase: 'Phase 2 – Career & Independent Work',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Skill-to-service offer sheet, freelance portfolio, Upwork/Fiverr/LinkedIn profile setup, client proposal template, pricing matrix, brand media kit, and remote readiness toolkit.',
    learningOutcomes: [
      'Package design, writing, content, or tech abilities into sellable service offers.',
      'Write persuasive client proposals, set fair international rates, and manage scope cleanly.',
      'Build recurring freelance, digital goods, and global remote work income streams.',
    ],
    journeyIds: ['career', 'independent'],
    tutorials: [
      { id: 'FREE01', title: 'Introduction to Freelancing', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'FREE02', title: 'Identifying Marketable Skills', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FREE03', title: 'Building a Freelance Portfolio', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'FREE04', title: 'Finding Freelance Opportunities', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FREE05', title: 'Freelance Platforms', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FREE06', title: 'Client Communication', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FREE07', title: 'Writing Proposals and Pitches', departmentId: 'freelancing-remote-work', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'FREE08', title: 'Pricing Your Services', departmentId: 'freelancing-remote-work', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'FREE09', title: 'Personal Branding for Freelancers', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FREE10', title: 'Remote Job Preparation', departmentId: 'freelancing-remote-work', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'FREE11', title: 'Working with International Clients', departmentId: 'freelancing-remote-work', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'FREE12', title: 'Building a Sustainable Freelance Career', departmentId: 'freelancing-remote-work', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'CRE13', title: 'Freelance Content Services & Monetization: Brand Deals, Digital Goods & Memberships', departmentId: 'freelancing-remote-work', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'CRE14', title: 'Capstone: Publish Your Multi-Format Creator Showcase & Service Media Kit', departmentId: 'freelancing-remote-work', difficulty: 'Advanced', estimatedTime: '70 min' },
    ],
  },
  {
    number: '06',
    id: 'entrepreneurship-startups',
    title: 'Entrepreneurship & Startup Development',
    shortName: 'Entrepreneurship & Startups',
    purpose: 'Business ideas, market research, business models, validation and planning.',
    badgeNote: 'Core Entrepreneurship',
    phase: 'Phase 3 – Entrepreneurship & Business Building',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Problem-solution validation worksheet, 10 customer discovery interview summaries, one-page Lean Business Model Canvas, pricing & pilot launch plan, and a 7-slide founder pitch deck.',
    learningOutcomes: [
      'Spot urgent customer problems and validate ideas before investing capital.',
      'Build a complete Business Model Canvas, value proposition, and pricing strategy.',
      'Prepare lean operations, registration basics, and an investor-ready startup plan.',
    ],
    journeyIds: ['business', 'independent'],
    tutorials: [
      { id: 'ENT01', title: 'Entrepreneurial Mindset: Ownership, Initiative & Calculated Risk', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'ENT02', title: 'Finding Real Problems Worth Solving in Underserved Markets', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'ENT03', title: 'Evaluating Startup Ideas: Demand, Urgency & Founder Fit', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'ENT04', title: 'Customer Discovery Interviews: Asking Questions That Reveal Truth', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'ENT05', title: 'Defining Your Ideal Customer Profile & Sharp Value Proposition', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'ENT06', title: 'Competitor Mapping & Carving Out a Defensible Niche', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'ENT07', title: 'Completing Your One-Page Lean Business Model Canvas', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'ENT08', title: 'Business & Revenue Models: Services, Subscriptions & Physical Goods', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'ENT09', title: 'Validating Demand Without Capital: Smoke Tests & Waitlists', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'ENT10', title: 'Designing Your Minimum Viable Offer & Signing Your First Pilot', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'ENT11', title: 'Pricing Confidence: How to Price Products & Services for Margin', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'ENT12', title: 'Bootstrapping From Home: Launching Lean on a Small Budget', departmentId: 'entrepreneurship-startups', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'ENT13', title: 'Co-Founder Alignment, Equity Splits & Clear Founding Agreements', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'ENT14', title: 'Legal Basics: Business Structures, Registrations & Brand Protection', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'ENT15', title: 'Setting Up Lightweight Operations, Vendors & Quality Checklists', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'ENT16', title: 'Acquiring Your First 10 Paying Customers Through Trust & Networks', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'ENT17', title: 'Core Startup Metrics: Unit Economics, Retention & Monthly Profit', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'ENT18', title: 'Funding Options for Women Founders: Grants, Accelerators & Angels', departmentId: 'entrepreneurship-startups', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'ENT19', title: 'Building a Clear 7-Slide Startup Pitch Deck & Storytelling Flow', departmentId: 'entrepreneurship-startups', difficulty: 'Advanced', estimatedTime: '65 min' },
      { id: 'ENT20', title: 'Capstone: Present Your Validated Startup Blueprint & 90-Day Launch Plan', departmentId: 'entrepreneurship-startups', difficulty: 'Advanced', estimatedTime: '75 min' },
    ],
  },
  {
    number: '07',
    id: 'branding-marketing-ecommerce',
    title: 'Branding, Marketing & E-commerce',
    shortName: 'Branding, Marketing & Content',
    purpose: 'Brand identity, content creation, digital marketing, online stores and customer acquisition.',
    badgeNote: 'Includes Content, Video & Blogging',
    phase: 'Phase 3 – Entrepreneurship & Business Building',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Visual brand identity & voice guide, 30-day content calendar, blog/newsletter issue, short-form Reels/YouTube video edit, SEO map, WhatsApp funnel, and a live e-commerce store.',
    learningOutcomes: [
      'Build memorable brand identities, positioning, and trustworthy brand voices.',
      'Produce blogs, newsletters, podcasts, and video content that attract loyal buyers.',
      'Launch online stores, organic & paid campaigns, and repeatable sales funnels.',
    ],
    journeyIds: ['business', 'independent'],
    tutorials: [
      { id: 'MKT01', title: 'Brand Strategy 101: Positioning, Promise & Emotional Connection', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'MKT02', title: 'Brand Naming, Storytelling, Taglines & Distinct Brand Voice', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'MKT03', title: 'Creating a Visual Brand Identity Guide: Palette, Fonts & Lookbook', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'MKT04', title: 'Customer Psychology & Mapping Awareness-to-Purchase Journeys', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'MKT05', title: 'Organic Growth Playbook for Instagram, LinkedIn & Pinterest', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'MKT06', title: 'High-Retention Carousels, Reels Hooks & Community Engagement', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'MKT07', title: 'Persuasive Copywriting: Landing Pages, Headlines & Calls to Action', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'MKT08', title: 'SEO Basics: Ranking Product Pages & Blogs Organically on Google', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'MKT09', title: 'Email Newsletters & Lead Magnets That Turn Subscribers Into Buyers', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'MKT10', title: 'WhatsApp Business Catalogs & Conversational Commerce Funnels', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'MKT11', title: 'Micro-Influencer Collaborations, Seeding & Brand Partnerships', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'MKT12', title: 'Paid Advertising Basics: Meta & Google Campaigns on Small Budgets', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '65 min' },
      { id: 'MKT13', title: 'E-commerce Platforms Compared: Shopify, WooCommerce & Marketplaces', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'MKT14', title: 'Setting Up Your Online Store, Checkout & Secure Payment Gateways', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '70 min' },
      { id: 'MKT15', title: 'DIY Product Photography With Smartphone Lighting & Styling Props', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'MKT16', title: 'Writing Benefit-Driven Product Pages, FAQs & Social Proof Blocks', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'MKT17', title: 'Fulfillment, Packaging, Returns Policy & Memorable Unboxing', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'MKT18', title: 'Reading Store Analytics: Traffic, Conversion Rate, AOV & Repeat Buyers', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'MKT19', title: 'Launching Product Drops, Bundles & Seasonal Loyalty Offers', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'MKT20', title: 'Capstone: Complete Brand Kit + Live E-Commerce Launch Campaign', departmentId: 'branding-marketing-ecommerce', difficulty: 'Advanced', estimatedTime: '75 min' },
      { id: 'CRE01', title: 'Content Strategy: Discovering Your Niche & Authentic Brand Voice', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CRE02', title: 'Content Writing & Storytelling: Hooks, Arc & Reader Retention', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'CRE03', title: 'Blogging, Substack & Editorial Publishing That Builds Trust', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CRE07', title: 'Smartphone Filming Basics: Natural Light, Audio & Crisp Framing', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'CRE08', title: 'Video Editing With CapCut & Descript for Reels & YouTube', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'CRE09', title: 'Podcasting & Voice Content Creation From a Quiet Room', departmentId: 'branding-marketing-ecommerce', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'CRE12', title: 'Batch Creating a 30-Day Social Content Calendar Without Burnout', departmentId: 'branding-marketing-ecommerce', difficulty: 'Beginner', estimatedTime: '45 min' },
    ],
  },
  {
    number: '08',
    id: 'build-create-products',
    title: 'Build & Create – AI Prototypes, Apps & Products',
    shortName: 'Build & Create Products',
    purpose: 'Vibe coding, no-code tools, websites, applications, digital goods and physical MVP development.',
    badgeNote: 'Vibe Coding + Digital & Physical MVPs',
    phase: 'Phase 3 – Entrepreneurship & Business Building',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Startup landing page & waitlist, AI web prototype in Google AI Studio / Lovable / Bolt, no-code app, Figma wireframe, self-published digital products, and CARMEN / ESSÉNORA physical product labs.',
    learningOutcomes: [
      'Build websites, web apps, and AI-powered startup prototypes using vibe coding & no-code tools.',
      'Turn concepts into sellable digital templates, e-books, or tested physical consumer goods.',
      'Sync prototypes to GitHub, debug cleanly, and deploy live product demos.',
    ],
    journeyIds: ['career', 'business', 'independent'],
    tutorials: [
      {
        id: 'TECH01',
        title: 'Vibe Coding Fundamentals: Building Software With Natural Language',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '45–60 min',
        isPriorityLaunch: true,
        priorityRank: 1,
        whyFirst: 'Core vibe coding foundation without CS theory',
      },
      {
        id: 'TECH02',
        title: 'From Startup Idea to Clickable Prototype: Mapping User Flows',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '50 min',
        isPriorityLaunch: true,
        priorityRank: 2,
        whyFirst: 'Turns startup ideas into buildable screens fast',
      },
      {
        id: 'TECH03',
        title: 'Building Startup Prototypes in Google AI Studio & Firebase Studio',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '60–75 min',
        isPriorityLaunch: true,
        priorityRank: 3,
        whyFirst: 'Hands-on full-stack prototype generation',
      },
      {
        id: 'TECH04',
        title: 'Rapid UI & Web App Prototyping With v0, Lovable & Bolt.new',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '60 min',
        isPriorityLaunch: true,
        priorityRank: 4,
        whyFirst: 'Compare top multi-platform vibe coding tools',
      },
      {
        id: 'TECH05',
        title: 'No-Code & Visual Platforms: Framer, Webflow, Glide & FlutterFlow',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '60 min',
      },
      {
        id: 'TECH06',
        title: 'Prompt Specs for Vibe Coding: Writing Clear UI & Feature Prompts',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '55 min',
        isPriorityLaunch: true,
        priorityRank: 5,
        whyFirst: 'Prevents broken prompts and messy app outputs',
      },
      {
        id: 'TECH07',
        title: 'Iterating & Customizing Startup MVPs in Replit and Cursor',
        departmentId: 'build-create-products',
        difficulty: 'Intermediate',
        estimatedTime: '75 min',
      },
      {
        id: 'TECH08',
        title: 'Building High-Converting Startup Landing Pages & Waitlists',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '50 min',
        isPriorityLaunch: true,
        priorityRank: 6,
        whyFirst: 'Validate startup demand before full build',
      },
      {
        id: 'TECH09',
        title: 'Adding User Login, Profiles & Databases With Firebase & Supabase',
        departmentId: 'build-create-products',
        difficulty: 'Intermediate',
        estimatedTime: '75 min',
      },
      {
        id: 'TECH10',
        title: 'Connecting AI APIs, Forms & Payment Links to Your Prototype',
        departmentId: 'build-create-products',
        difficulty: 'Intermediate',
        estimatedTime: '70 min',
      },
      {
        id: 'TECH11',
        title: 'GitHub Essentials for Vibe Coders: Saving & Syncing Prototypes',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '45 min',
        isPriorityLaunch: true,
        priorityRank: 7,
        whyFirst: 'Protects working prototypes from accidental breaks',
      },
      {
        id: 'TECH12',
        title: 'Debugging & Fixing AI-Generated App Errors Confidently',
        departmentId: 'build-create-products',
        difficulty: 'Intermediate',
        estimatedTime: '60 min',
        isPriorityLaunch: true,
        priorityRank: 8,
        whyFirst: 'Essential skill for shipping real working apps',
      },
      {
        id: 'TECH13',
        title: 'Mobile Responsiveness, UI Polish & Real-User Prototype Testing',
        departmentId: 'build-create-products',
        difficulty: 'Intermediate',
        estimatedTime: '60 min',
      },
      {
        id: 'TECH14',
        title: 'Deploying Startup Prototypes Live on Vercel, Netlify & Firebase',
        departmentId: 'build-create-products',
        difficulty: 'Beginner',
        estimatedTime: '45 min',
        isPriorityLaunch: true,
        priorityRank: 9,
        whyFirst: 'Turns local builds into shareable live startup links',
      },
      {
        id: 'TECH15',
        title: 'From Prototype to Tech Career: Packaging Product Demos & Portfolios',
        departmentId: 'build-create-products',
        difficulty: 'Intermediate',
        estimatedTime: '60 min',
        isPriorityLaunch: true,
        priorityRank: 10,
        whyFirst: 'Turns shipped prototypes into career & founder proof',
      },
      { id: 'PROD01', title: 'Product Creation Roadmap: Digital Products vs. Physical Goods', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PROD02', title: 'Rapid Sketching: Mapping Screens & Product Experiences on Paper', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'PROD03', title: 'Figma Prototyping Basics: Wireframes, Flows & Clickable Demos', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '60 min' },
      { id: 'PROD04', title: 'Creating Sellable Digital Products: Notion Templates, Kits & Guides', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'PROD05', title: 'Building Directory & Marketplace Apps Without Code (Glide & Softr)', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '65 min' },
      { id: 'PROD06', title: 'Connecting Forms, Databases & Automations Into Working Web Tools', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'PROD07', title: 'Using AI App Builders to Prototype Interactive Utilities Fast', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'PROD08', title: 'Physical Product Development: Materials, Suppliers & MOQ Basics', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'PROD09', title: 'Real Brand Lab: Fragrance Concepting & Burn Testing (CARMEN Model)', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PROD10', title: 'Real Brand Lab: Skincare Formulation, INCI Labels & Safety (ESSÉNORA)', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'PROD11', title: 'Sustainable Packaging, Dielines & Landed Product Unit Costing', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'PROD12', title: 'Quality Assurance, Batch Logging & Product Safety Compliance', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'PROD13', title: 'Running Small-Batch Customer Beta Tests & Usability Sessions', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PROD14', title: 'Turning Early Customer Feedback Into Product Version 2.0', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'PROD15', title: 'Digital + Physical Hybrids: QR Onboarding & Companion Web Guides', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'PROD16', title: 'Writing Clear Product Briefs & Vendor Specifications', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'PROD17', title: 'Launch Readiness Checklist: Support Docs, Demos & Order Flow', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '50 min' },
      { id: 'PROD18', title: 'Capstone: Build & Showcase Your Working Digital or Physical Prototype', departmentId: 'build-create-products', difficulty: 'Advanced', estimatedTime: '80 min' },
      { id: 'CRE05', title: 'Digital Product Publishing: E-Books, Planners & Zines on Gumroad & KDP', departmentId: 'build-create-products', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'CRE06', title: 'Launching a Clean WordPress or No-Code Portfolio & Product Site', departmentId: 'build-create-products', difficulty: 'Beginner', estimatedTime: '60 min' },
    ],
  },
  {
    number: '09',
    id: 'financial-literacy-business-finance',
    title: 'Financial Literacy & Business Finance',
    shortName: 'Financial Literacy & Finance',
    purpose: 'Personal finance, budgeting, business pricing, bookkeeping and cash flow.',
    phase: 'Phase 3 – Entrepreneurship & Business Building',
    practicalLabel: 'Practical projects',
    practicalSummary:
      'Personal budget & emergency-fund tracker, separate business bookkeeping spreadsheet, product COGS & margin calculator, freelance tax buffer plan, and 12-month startup cash-flow model.',
    learningOutcomes: [
      'Take control of personal savings, safety nets, banking, and long-term compounding.',
      'Calculate COGS, gross margin, break-even targets, and profitable pricing.',
      'Maintain clean bookkeeping, tax buffers, invoicing, and 12-month cash flow forecasts.',
    ],
    journeyIds: ['career', 'business', 'independent'],
    tutorials: [
      { id: 'FIN01', title: 'Money Confidence for Women: Overcoming Financial Taboos', departmentId: 'financial-literacy-business-finance', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'FIN02', title: 'Personal Budgeting, Expense Clarity & Building a 6-Month Safety Net', departmentId: 'financial-literacy-business-finance', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FIN03', title: 'Smart Banking, Credit Scores, EMI Risks & Digital Payment Safety', departmentId: 'financial-literacy-business-finance', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FIN04', title: 'Wealth-Building Basics: SIPs, Index Funds & Long-Term Compounding', departmentId: 'financial-literacy-business-finance', difficulty: 'Beginner', estimatedTime: '55 min' },
      { id: 'FIN05', title: 'Separating Personal Money From Freelance & Business Accounts', departmentId: 'financial-literacy-business-finance', difficulty: 'Beginner', estimatedTime: '40 min' },
      { id: 'FIN06', title: 'Unit Economics 101: COGS, Gross Margin & Break-Even Calculations', departmentId: 'financial-literacy-business-finance', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'FIN07', title: 'Simple Bookkeeping & Profit-and-Loss Statements in Spreadsheets', departmentId: 'financial-literacy-business-finance', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'FIN08', title: 'Cash-Flow Management: Staying Liquid While Growing Sales', departmentId: 'financial-literacy-business-finance', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'FIN09', title: 'Professional Invoicing, Payment Milestones & Freelance Buffers', departmentId: 'financial-literacy-business-finance', difficulty: 'Beginner', estimatedTime: '45 min' },
      { id: 'FIN10', title: 'Income Tax, GST & Deductible Business Expenses Explained Simply', departmentId: 'financial-literacy-business-finance', difficulty: 'Intermediate', estimatedTime: '60 min' },
      { id: 'FIN11', title: 'Building a 12-Month Startup Financial Forecast & Runway Sheet', departmentId: 'financial-literacy-business-finance', difficulty: 'Intermediate', estimatedTime: '65 min' },
      { id: 'FIN12', title: 'Financing Growth Wisely: Bootstrapping, Grants, Debt vs. Equity', departmentId: 'financial-literacy-business-finance', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'FIN13', title: 'Capstone: Build Your Personal Wealth & Business Finance Dashboard', departmentId: 'financial-literacy-business-finance', difficulty: 'Advanced', estimatedTime: '70 min' },
    ],
  },
  {
    number: '10',
    id: 'advanced-scaling-leadership',
    title: 'Leadership, Scaling, Venture Readiness & Global Impact',
    shortName: 'Scaling & Global Impact',
    purpose: 'Team building, business scaling, funding, partnerships and global opportunities.',
    phase: 'Phase 4 – Advanced Growth',
    practicalLabel: 'Practical projects',
    practicalSummary:
      '90-day scaling roadmap, team delegation & SOP playbook, grant/accelerator pitch package, global consulting positioning brief, and final 12-month career or venture launch showcase.',
    learningOutcomes: [
      'Transition from solo contributor to an effective leader of projects and cross-functional teams.',
      'Build repeatable SOPs, B2B partnerships, and high-trust organizational systems.',
      'Prepare for fellowships, startup grants, venture funding, and global consulting.',
    ],
    journeyIds: ['career', 'business', 'independent'],
    tutorials: [
      { id: 'ADV01', title: 'From Individual Builder to Confident Team & Project Leader', departmentId: 'advanced-scaling-leadership', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'ADV02', title: 'Product Strategy & Roadmapping: Prioritizing High-Impact Features', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '60 min' },
      { id: 'ADV03', title: 'Hiring, Onboarding & Leading Cross-Functional Tech & Creative Teams', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '60 min' },
      { id: 'ADV04', title: 'Systems & SOPs: Automating Operations So Growth Doesn’t Burn You Out', departmentId: 'advanced-scaling-leadership', difficulty: 'Intermediate', estimatedTime: '55 min' },
      { id: 'ADV05', title: 'Strategic B2B Partnerships, Distribution Loops & Ecosystem Growth', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '60 min' },
      { id: 'ADV06', title: 'Winning Global Grants, Women-Tech Fellowships & Startup Accelerators', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '65 min' },
      { id: 'ADV07', title: 'Venture Capital, Cap Tables & Term Sheets Demystified', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '65 min' },
      { id: 'ADV08', title: 'Designing Ethical, Inclusive & Trust-Centered Organizations', departmentId: 'advanced-scaling-leadership', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'ADV09', title: 'Positioning for Global Remote Leadership & High-Value Consulting', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '60 min' },
      { id: 'ADV10', title: 'Thought Leadership: Keynote Talks, Panels & Media Interviews', departmentId: 'advanced-scaling-leadership', difficulty: 'Intermediate', estimatedTime: '50 min' },
      { id: 'ADV11', title: 'Tracking Social Impact, Career Outcomes & Sustainable Growth KPIs', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '55 min' },
      { id: 'ADV12', title: 'Final Academy Capstone: Live Launch Demo & 12-Month Impact Roadmap', departmentId: 'advanced-scaling-leadership', difficulty: 'Advanced', estimatedTime: '90 min' },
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
  { num: 1, title: 'Introduction', content: 'Why this practical skill matters right now' },
  { num: 2, title: 'Learning objectives', content: 'Exact outcome or project you will finish' },
  { num: 3, title: 'Prerequisites', content: 'Simple free tools & accounts needed first' },
  { num: 4, title: 'Concepts', content: 'Core ideas in plain, jargon-free language' },
  { num: 5, title: 'Step-by-step lessons', content: 'Actionable guided walkthrough modules' },
  { num: 6, title: 'Examples', content: 'Real startup, design, or career examples' },
  { num: 7, title: 'Practical exercise', content: 'Hands-on skill-building activity' },
  { num: 8, title: 'Mini project', content: 'Tangible portfolio or business deliverable' },
  { num: 9, title: 'Knowledge check', content: 'Practical quiz with clear explanations' },
  { num: 10, title: 'Resources', content: 'Templates, prompt specs & checklists' },
  { num: 11, title: 'Further learning', content: 'Recommended next department tutorials' },
  { num: 12, title: 'Completion', content: 'Readiness checklist & progress tracking' },
];

export const PRODUCTION_PIPELINE = [
  { step: 1, title: 'Select the topic', desc: 'Pick a practical career, design, startup, or tech skill with real-world impact.' },
  { step: 2, title: 'Generate the content', desc: 'Use the Master Prompt to draft clear modules, workflows, and examples.' },
  { step: 3, title: 'Verify with real tools', desc: 'Test every workflow in Canva, Adobe, AI Studio, Shopify, Figma, or Spreadsheets.' },
  { step: 4, title: 'Create learning materials', desc: 'Prepare prompt packs, templates, worksheets, checklists, and quizzes.' },
  { step: 5, title: 'Create demonstrations', desc: 'Walk through live step-by-step builds from blank page to finished artifact.' },
  { step: 6, title: 'Publish', desc: 'Release the verified tutorial inside its Learning Academy department.' },
  { step: 7, title: 'Review and improve', desc: 'Keep workflows updated as AI, design, and startup platforms evolve.' },
];

export const ACADEMY_PHASES: { phase: AcademyPhase; subtitle: string; focus: string; departments: string[] }[] = [
  {
    phase: 'Phase 1 – Foundation',
    subtitle: 'Build confidence and discover opportunities',
    focus:
      'Communication confidence, practical AI literacy, prompt engineering, and visual design & creative tools.',
    departments: [
      '01. Personality Development & Communication (18)',
      '02. Artificial Intelligence & Emerging Technologies (16)',
      '03. Design, Digital Skills & Creative Tools (12)',
    ],
  },
  {
    phase: 'Phase 2 – Career & Independent Work',
    subtitle: 'Prepare for employment and independent income',
    focus:
      'Job search readiness, resumes, interviews, workplace skills, freelancing, remote work, and client digital services.',
    departments: [
      '04. Career Development & Job Readiness (15)',
      '05. Freelancing, Remote Work & Digital Services (14)',
    ],
  },
  {
    phase: 'Phase 3 – Entrepreneurship & Business Building',
    subtitle: 'Turn ideas into real businesses',
    focus:
      'Venture validation, brand identity, content & e-commerce growth, AI prototypes & products, and business finance.',
    departments: [
      '06. Entrepreneurship & Startup Development (20)',
      '07. Branding, Marketing & E-commerce (27)',
      '08. Build & Create – AI Prototypes, Apps & Products (35)',
      '09. Financial Literacy & Business Finance (13)',
    ],
  },
  {
    phase: 'Phase 4 – Advanced Growth',
    subtitle: 'Lead, scale and create impact',
    focus:
      'Team leadership, systems scaling, partnerships, grants, venture readiness, and global remote positioning.',
    departments: [
      '10. Leadership, Scaling, Venture Readiness & Global Impact (12)',
    ],
  },
];

export const MASTER_PROMPT_TEMPLATE = `# MASTER PROMPT — SheCodesHerWay Learning Academy

Act as a Senior Practitioner, Startup Mentor, and Practical Educator for SheCodesHerWay.

## About SheCodesHerWay
SheCodesHerWay is a women-led learning, career development and entrepreneurship ecosystem founded by Prerana Kailash Pattnaik.
Our mission is to empower women to become skilled professionals, independent earners, entrepreneurs, and capable leaders.
Our tagline: Learn. Grow. Build. Lead.

## Focus: Actionable Skills, Real Outputs & Career/Founder Readiness
Department: [INSERT DEPARTMENT]
Tutorial topic: [INSERT TOPIC]
Target audience: [BEGINNER / INTERMEDIATE / ADVANCED]
Difficulty level: [LEVEL]

## Required Tutorial Structure

### 1. Tutorial Overview
- Tutorial title & practical goal.
- Who it is for (students, job seekers, career returners, freelancers, aspiring founders).
- Difficulty level & estimated time.
- Prerequisites (accessible tools & accounts, zero prior jargon required).
- Concrete outcomes & deliverables.

### 2. Introduction
Explain why this skill matters in plain, encouraging language. Focus on tangible confidence, employability, earning power, or building real products.

### 3. Learning Modules
Divide the lesson into practical workflow modules:
- Core concept in clear, everyday words.
- Exact step-by-step tool workflow or framework.
- Real career, freelance, or startup example.
- Common beginner pitfalls to avoid.
- Practical builder/practitioner tips.

### 4. Practical Demonstration
Provide a complete start-to-finish walkthrough using real tools relevant to the department (e.g., Google AI Studio, Canva, Adobe, Figma, Notion, Google Sheets, Shopify, or live interview drills).

### 5. Real-World Application
Explain how learners apply this work right away: landing organisational or remote roles, pitching freelance clients, validating a startup, or launching a brand.

### 6. Practical Assignment & Mini Project
Include an independent hands-on exercise and a portfolio-ready mini project with clear deliverables.

### 7. Knowledge Assessment & Completion Checklist
Create practical multiple-choice and reflection questions plus a clear completion checklist.

## Educational Standards
1. Prioritize real-world application over dry textbook theory.
2. Explain any essential industry term using simple, relatable examples.
3. Never invent tools, fake metrics, or non-existent features.
4. Keep every step actionable, beginner-safe, and portfolio-focused.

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
