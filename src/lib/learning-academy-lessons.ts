import { Department, TutorialItem } from './learning-academy-data';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ShortAnswerQuestion {
  question: string;
  sampleAnswer: string;
}

export interface LessonModule {
  moduleNumber: number;
  title: string;
  concept: string;
  terminology?: { term: string; definition: string }[];
  steps: string[];
  example?: string;
  commonMistake?: string;
  tip?: string;
  tableData?: { headers: string[]; rows: string[][] };
}

export interface TutorialLessonContent {
  tutorialId: string;
  isFullCourse: boolean;
  overviewSummary: string;
  targetAudience: string;
  prerequisites: string[];
  learningObjectives: string[];
  introduction: string[];
  modules: LessonModule[];
  practicalDemonstration: {
    title: string;
    toolsRequired: string[];
    steps: string[];
    expectedOutput: string;
  };
  practicalExercise: {
    title: string;
    instructions: string[];
    deliverables: string[];
  };
  miniProject: {
    title: string;
    objective: string;
    steps: string[];
    deliverables: string[];
  };
  knowledgeCheck: {
    mcqs: QuizQuestion[];
    shortAnswers: ShortAnswerQuestion[];
  };
  resources: { title: string; type: string; description: string; availableNow: boolean }[];
  furtherLearningIds: string[];
  completionChecklist: string[];
}

export const FEATURED_LESSONS: Record<string, TutorialLessonContent> = {
  TECH01: {
    tutorialId: 'TECH01',
    isFullCourse: true,
    overviewSummary:
      'Learn how to build working software, startup tools, and interactive web prototypes using clear natural-language prompts (vibe coding)—without spending months memorizing computer science textbook syntax first.',
    targetAudience: 'Aspiring Women Tech Builders, Startup Founders & Career Switchers',
    prerequisites: [
      'Zero prior coding or computer science degree required.',
      'A modern web browser and a free account on Google AI Studio, Lovable, Bolt.new, or v0.',
    ],
    learningObjectives: [
      'Understand what vibe coding is and how startup teams use it to build software 10x faster.',
      'Turn a plain-English startup idea into a clean, working multi-screen web prototype.',
      'Know how to review, guide, and iterate AI-generated screens without getting lost in syntax.',
      'Distinguish between front-end UI, saved data, and live deployment in simple product terms.',
    ],
    introduction: [
      'Traditional programming classes force beginners through abstract math puzzles and dry memory drills before letting them build anything real. Vibe coding flips that model completely: you act as the Product Architect, describing what users should see and do in plain English while AI tools generate and wire the working application.',
      'Whether you are validating a startup idea this weekend, automating a community workflow, or building a live product portfolio to break into tech roles, vibe coding lets you ship tangible software from day one.',
    ],
    modules: [
      {
        moduleNumber: 1,
        title: 'What Is Vibe Coding (and Why It Beats Dry CS Theory for Builders)',
        concept:
          'Vibe coding means directing AI coding platforms with clear product intent, visual references, and iterative feedback—focusing on user value, layout, and behavior while letting the AI handle boilerplate syntax.',
        terminology: [
          { term: 'Vibe Coding', definition: 'Building and iterating software through conversational prompts, live previews, and product-level feedback.' },
          { term: 'Prototype / MVP', definition: 'An early, working version of a product built fast so real users can click, test, and give feedback.' },
          { term: 'Prompt Spec', definition: 'A structured short description of who the app is for, its screens, data fields, and visual style.' },
        ],
        steps: [
          'Start with the user problem and key screens—never start by asking AI to "build everything at once."',
          'Pick a browser-based vibe coding workspace (such as Google AI Studio, Lovable, Bolt.new, or v0) so you see live visual previews immediately.',
          'Prompt one feature at a time: Hero & Navigation first, core interactive screen second, saved data third.',
        ],
        example:
          'Instead of studying HTML tables for 3 weeks, a founder prompts: "Create a warm, clean mentor-booking web app for women in tech with mentor filter tags, availability slots, and a booking confirmation modal."',
        commonMistake:
          'Writing a massive 10-feature prompt in message #1, getting overwhelmed by bugs, and giving up instead of iterating step by step.',
        tip: 'Keep each prompt focused on 1 screen or 1 user action, then test the live preview before adding the next feature.',
      },
      {
        moduleNumber: 2,
        title: 'Choosing the Right Vibe Coding Platform for Your Goal',
        concept:
          'Different prototype platforms shine at different stages—from instant UI mockups and full-stack AI apps to mobile prototypes and interactive landing pages.',
        steps: [
          'Use Google AI Studio / Firebase Studio when you want integrated Gemini AI features, auth, and cloud deployment.',
          'Use Lovable or Bolt.new when building multi-screen SaaS prototypes and dashboards rapidly from prompts.',
          'Use v0 by Vercel for crisp React/Tailwind UI components, or Framer/Glide when visual design or mobile spreadsheets fit best.',
        ],
        tableData: {
          headers: ['Platform', 'Best For', 'Ideal Startup Use Case'],
          rows: [
            ['Google AI Studio / Firebase Studio', 'AI-powered full-stack web apps', 'Interactive coaches, smart directories, database MVPs'],
            ['Lovable / Bolt.new', 'Rapid multi-screen SaaS prototypes', 'Booking marketplaces, member portals, founder dashboards'],
            ['v0 by Vercel', 'Polished React UI & landing pages', 'Waitlists, pricing pages, clean interactive calculators'],
            ['Cursor / Replit', 'Customizing & scaling real codebases', 'Adding custom workflows, APIs, and production polish'],
          ],
        },
        commonMistake:
          'Thinking you have to stay locked inside one platform forever—modern vibe coding tools let you export clean code to GitHub anytime.',
        tip: 'Start in a visual browser builder to validate the idea in 60 minutes, then move to GitHub + Cursor/Replit only when you need custom logic.',
      },
      {
        moduleNumber: 3,
        title: 'The 4-Step Iterative Builder Loop',
        concept:
          'Great vibe coders don’t magically get a perfect app on prompt #1—they use a calm, repeatable loop: Prompt → Preview → Spot Gaps → Refine.',
        steps: [
          'Prompt: Describe layout, user actions, sample data, and tone ("Warm, minimal, sage green & white").',
          'Preview: Click every button on both desktop and mobile width inside the preview.',
          'Spot Gaps: Notice what feels clunky, missing, or confusing for a first-time visitor.',
          'Refine: Give specific surgical feedback ("Make the booking button fixed at the bottom on mobile and show a success toast").',
        ],
        commonMistake:
          'Saying "It looks bad, fix it" instead of naming the exact spacing, contrast, or button behavior you want changed.',
        tip: 'If something breaks after a prompt, roll back to the previous working checkpoint immediately rather than layering 5 broken fixes on top.',
      },
    ],
    practicalDemonstration: {
      title: 'Prompt-to-Prototype: Build a Startup Mentor Matcher App in 20 Minutes',
      toolsRequired: ['Web browser', 'Google AI Studio, Lovable, or Bolt.new'],
      steps: [
        'Open your chosen vibe coding platform and start a new web app project.',
        'Paste this starter prompt: "Build a clean, warm web prototype called SheMentor Connect. Include a top header, a search bar + 3 role filter pills (Product, Engineering, Startup Founder), a 3-column grid of 6 mentor cards with availability badges, and a modal to request a 20-minute coffee chat."',
        'Test clicking the filters and submitting the booking modal in the live preview.',
        'Send one refinement prompt: "Save submitted coffee-chat requests in localStorage and display a My Upcoming Chats section at the bottom."',
      ],
      expectedOutput: 'A working, interactive mentor-matching startup prototype ready to share with peers for feedback.',
    },
    practicalExercise: {
      title: 'Build Your First Mini Startup Tool via Vibe Coding',
      instructions: [
        'Pick one real everyday problem (e.g., freelance rate calculator, event RSVP tracker, or habit check-in app).',
        'Write a clear 5-line prompt spec defining the name, target user, 3 core features, and visual vibe.',
        'Generate the prototype, test every button, and run 2 refinement prompts to improve mobile layout and copy.',
      ],
      deliverables: ['Your 5-line prompt spec', 'Screenshots or live preview link of your working prototype'],
    },
    miniProject: {
      title: 'Weekend Startup Prototype v1',
      objective: 'Launch a clickable startup prototype solving one real user pain point using vibe coding.',
      steps: [
        'Define 1 core user journey (e.g., browse → filter → save or submit).',
        'Build the prototype using 3 focused sequential prompts.',
        'Deploy or share the preview link with 2 friends and write down their feedback.',
      ],
      deliverables: ['Working prototype link', '3-bullet user feedback summary'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: 'tech01-q1',
          question: 'What is the main goal of vibe coding in startup software development?',
          options: [
            'Memorizing sorting algorithms on paper before opening a browser',
            'Using clear natural-language prompts and rapid iteration to build and ship working prototypes fast',
            'Avoiding user feedback until next year',
            'Writing assembly code from scratch',
          ],
          correctIndex: 1,
          explanation: 'Vibe coding focuses on product intent, clear prompting, and rapid iteration so builders can ship real apps quickly.',
        },
        {
          id: 'tech01-q2',
          question: 'What is the smartest way to prompt an AI app builder when starting a new prototype?',
          options: [
            'Paste a vague 3-word request like "make an app"',
            'Start with a clear 1-screen core flow and build additional features step by step',
            'Ask for 25 unrelated features in a single message',
            'Never test the live preview',
          ],
          correctIndex: 1,
          explanation: 'Focused, incremental prompts produce cleaner layouts, fewer bugs, and faster troubleshooting.',
        },
        {
          id: 'tech01-q3',
          question: 'When a refinement prompt accidentally breaks a working screen, what should you do?',
          options: [
            'Delete your whole account',
            'Revert to the previous working checkpoint and give a clearer, smaller instruction',
            'Keep adding 10 contradictory prompts on top',
            'Stop building permanently',
          ],
          correctIndex: 1,
          explanation: 'Version checkpoints keep your prototype safe so you can step back cleanly and retry with better instructions.',
        },
      ],
      shortAnswers: [
        {
          question: 'Why does vibe coding help women enter tech careers and startup building faster than traditional CS tutorials?',
          sampleAnswer: 'It lets beginners create, test, and showcase real working products immediately while learning practical software concepts—UI flows, data, APIs, and deployment—through hands-on shipping.',
        },
      ],
    },
    resources: [
      { title: '5-Line Vibe Coding Prompt Spec Template', type: 'Prompt Blueprint', description: 'Fill-in-the-blank template for describing startup apps clearly.', availableNow: true },
      { title: 'Platform Picker Cheat Sheet', type: 'Reference Guide', description: 'Quick guide matching app ideas to Google AI Studio, Lovable, Bolt, v0, or Framer.', availableNow: true },
    ],
    furtherLearningIds: ['TECH02', 'TECH03', 'TECH04', 'TECH06', 'TECH14'],
    completionChecklist: [
      'I understand how vibe coding turns plain-English specs into working software.',
      'I built and tested an interactive prototype using step-by-step refinement prompts.',
      'I know how to compare major prototyping platforms for startup ideas.',
    ],
  },

  TECH03: {
    tutorialId: 'TECH03',
    isFullCourse: true,
    overviewSummary:
      'Build AI-enabled, database-backed startup prototypes inside Google AI Studio and Firebase Studio—moving seamlessly from a prompt to an interactive full-stack web application.',
    targetAudience: 'Startup Builders, Aspiring Product Engineers & Community Creators',
    prerequisites: [
      'Completed TECH01 or familiar with basic prompting.',
      'A free Google account to access Google AI Studio / Firebase Studio.',
    ],
    learningObjectives: [
      'Structure a full-stack startup prototype prompt tailored for Google AI Studio & Firebase Studio.',
      'Include real AI capabilities (like Gemini summaries, smart assistants, or content helpers) safely via server routes.',
      'Connect persistent storage (Firestore or local fallback) and clean user-friendly forms.',
      'Test, preview, and publish your prototype with a shareable URL.',
    ],
    introduction: [
      'Most prototype tools only generate pretty static mockups. When you are building a real startup—such as an AI study planner, a community job board, or a client intake portal—you need working interactivity, real AI responses, and data that stays saved.',
      'Google AI Studio and Firebase Studio make it possible for solo builders and small women-led teams to go from prompt to full-stack, AI-powered prototype in a single browser workspace.',
    ],
    modules: [
      {
        moduleNumber: 1,
        title: 'Designing Your Full-Stack Prompt for AI Studio',
        concept:
          'When building in Google AI Studio or Firebase Studio, describe both what the user sees (pages, cards, forms) and what happens behind the scenes (saving records, calling Gemini via a backend route).',
        steps: [
          'Name your brand/app, visual palette, and primary audience in the first 3 lines.',
          'List the exact interactive screens or tabs (e.g., "Browse Directory", "Submit Entry", "AI Helper").',
          'Specify what data should persist (e.g., saved bookmarks, form entries, user profiles).',
        ],
        example:
          '"Build SkillBridge, a clean sage-and-cream web app where women returning to tech log weekly project milestones and get an encouraging AI-generated next-step summary."',
        commonMistake:
          'Exposing API keys in browser code—always instruct the builder to keep Gemini/AI calls on a server route (`/api/*`).',
        tip: 'Ask the platform to use clean sample starter records only when empty, and persist user actions immediately.',
      },
      {
        moduleNumber: 2,
        title: 'Adding Gemini AI Features Without Overcomplication',
        concept:
          'The best startup prototypes use AI to solve one sharp friction point—like turning messy user notes into a crisp checklist or tailored feedback—rather than slapping a generic chatbot everywhere.',
        steps: [
          'Pick 1 focused AI micro-feature (e.g., Pitch Bio Polisher, Bug Explainer, or Study Plan Generator).',
          'Define structured inputs (2–3 form fields) so users never face a blank confusing prompt box.',
          'Render the AI output inside clean cards with a 1-click Copy or Save button.',
        ],
        commonMistake:
          'Building an open-ended blank chat box when a 3-field guided generator gives users 10x better results.',
        tip: 'Always include clear loading states and friendly error messages whenever calling an AI endpoint.',
      },
    ],
    practicalDemonstration: {
      title: 'Build an AI Startup Pitch & Bio Polisher in Google AI Studio',
      toolsRequired: ['Google AI Studio / Firebase Studio', 'Modern browser'],
      steps: [
        'Start a new project and prompt a 2-column layout: input form on the left (Product Name, Target User, Problem Solved) and live polished pitch output on the right.',
        'Add a "Save to My Drafts" button that persists saved pitches cleanly.',
        'Preview on mobile and desktop sizes to ensure buttons and cards stack cleanly.',
      ],
      expectedOutput: 'A live, interactive AI startup helper prototype ready to demo to cohort peers.',
    },
    practicalExercise: {
      title: 'Add a Persistent Tracker Tab to Your Prototype',
      instructions: [
        'Open your existing prototype and add a second tab or section showing saved user entries.',
        'Add a Delete/Archive button and a clean empty-state message when no items exist yet.',
      ],
      deliverables: ['Updated interactive prototype with working create + list + delete flow'],
    },
    miniProject: {
      title: 'Community Micro-SaaS Prototype',
      objective: 'Ship a complete 2-screen startup MVP built in Google AI Studio or Firebase Studio.',
      steps: [
        'Define 1 target user persona and 1 repetitive task your app simplifies.',
        'Generate the initial UI, add interactive forms/AI output, and polish typography & spacing.',
        'Publish or export to GitHub and capture a 60-second walkthrough note.',
      ],
      deliverables: ['Live prototype link or GitHub repo', 'Short feature & user-flow overview'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: 'tech03-q1',
          question: 'Why should Gemini or other private API keys always run on a backend route (`/api/*`)?',
          options: [
            'To make the website font bigger',
            'To keep private API keys secure and hidden from public browser inspection',
            'Because browsers cannot render buttons otherwise',
            'To slow down responses intentionally',
          ],
          correctIndex: 1,
          explanation: 'Running AI calls through server routes protects your API keys from being exposed in client-side browser code.',
        },
        {
          id: 'tech03-q2',
          question: 'Which AI UX pattern usually works best in a focused startup MVP?',
          options: [
            'A structured 2–3 field input form producing clean, actionable cards',
            'An unlabeled blank page with no instructions',
            'Hiding all buttons until the user writes SQL',
            'Requiring 12 setup screens first',
          ],
          correctIndex: 0,
          explanation: 'Guided input fields reduce user friction and produce much higher-quality, consistent AI results.',
        },
      ],
      shortAnswers: [
        {
          question: 'What is the advantage of building a prototype in Google AI Studio / Firebase Studio compared to a static image mockup?',
          sampleAnswer: 'Users can actually click buttons, submit data, test real AI workflows, and experience the live app in a browser rather than looking at static slides.',
        },
      ],
    },
    resources: [
      { title: 'AI Studio Full-Stack Prompt Checklist', type: 'Checklist', description: 'Verify security, responsive layout, empty states, and persistence before sharing.', availableNow: true },
    ],
    furtherLearningIds: ['TECH04', 'TECH09', 'TECH10', 'TECH12', 'TECH14'],
    completionChecklist: [
      'I can prompt an interactive, persistent startup prototype in Google AI Studio / Firebase Studio.',
      'I know how to keep AI API keys secure on server routes.',
      'I tested create, display, and mobile responsiveness in the live preview.',
    ],
  },

  TECH04: {
    tutorialId: 'TECH04',
    isFullCourse: true,
    overviewSummary:
      'Compare and build rapidly across leading AI web-prototyping platforms—v0 by Vercel, Lovable, and Bolt.new—so you can pick the fastest tool for landing pages, SaaS dashboards, and interactive demos.',
    targetAudience: 'Startup Founders, Product Designers & Aspiring Frontend Builders',
    prerequisites: [
      'Completed TECH01.',
      'Free tier accounts on at least one of v0.dev, Lovable, or Bolt.new.',
    ],
    learningObjectives: [
      'Understand the exact strengths and trade-offs of v0, Lovable, and Bolt.new.',
      'Generate crisp React + Tailwind UI layouts in v0 and full multi-page prototypes in Lovable/Bolt.',
      'Export, preview, and share prototypes with clients, teammates, or employers.',
    ],
    introduction: [
      'No single platform is best for every prototype. Knowing how to hop comfortably between v0 (for razor-sharp UI polish), Lovable (for fast SaaS + Supabase flows), and Bolt.new (for instant full-stack browser sandboxes) is a superpower for modern tech builders.',
      'Instead of getting stuck on one tool’s limits, you will learn how to test the exact same startup brief across platforms and pick the cleanest result in under an hour.',
    ],
    modules: [
      {
        moduleNumber: 1,
        title: 'v0 vs. Lovable vs. Bolt.new: When to Use Each Platform',
        concept:
          'Think of v0 as your elite UI designer, Lovable as your rapid SaaS co-builder, and Bolt.new as your instant browser code sandbox.',
        steps: [
          'Use v0 when you want polished landing pages, pricing sections, tables, or single-view interactive tools.',
          'Use Lovable when you want clean multi-page flows connected quickly to Supabase auth & tables.',
          'Use Bolt.new when you want live Node/Next/Vite full-stack editing right inside the browser tab.',
        ],
        commonMistake:
          'Expecting a UI component generator to manage complex database permissions without configuring your backend properly.',
        tip: 'Draft your hero section and design system in v0 first, then bring those visual patterns into your full app.',
      },
      {
        moduleNumber: 2,
        title: 'Cross-Platform Visual Consistency & Handoff',
        concept:
          'Include a compact "Design Rules" block at the top of your prompt—exact hex colors, border radius, typography mood, and no clutter—so every platform produces cohesive screens.',
        steps: [
          'Paste a 4-line brand style block into every project (Background color, Primary color, Text color, Card style).',
          'Prompt mobile responsiveness explicitly ("Ensure clean single-column stacking on mobile screens under 640px").',
          'Sync your finished prototype to GitHub so you own 100% of the source code.',
        ],
        example:
          '"Design Rules: Warm white (#FCFAF8) canvas, Sage Green (#5C9E7E) primary buttons, Charcoal (#1F1F1F) text, crisp 1px borders, generous whitespace, zero neon gradients."',
        commonMistake:
          'Leaving styling completely unspecified, resulting in generic purple-neon templates that look like every other AI demo.',
        tip: 'Always attach 1 screenshot or clear brand-color rule so your startup looks unmistakably yours.',
      },
    ],
    practicalDemonstration: {
      title: 'Run the Same Startup Brief in v0 and Bolt.new Side by Side',
      toolsRequired: ['v0.dev', 'Bolt.new or Lovable'],
      steps: [
        'Write a short 6-line brief for a "Freelance Project Estimator" tool.',
        'Paste the exact brief + Design Rules block into v0 and generate the UI.',
        'Paste the same brief into Bolt.new or Lovable and compare speed, layout polish, and interactivity.',
      ],
      expectedOutput: 'Two live interactive variations of the same startup tool, plus clarity on which platform fits your workflow best.',
    },
    practicalExercise: {
      title: 'Build a 3-Section Startup Landing + Interactive Calculator',
      instructions: [
        'Use v0, Lovable, or Bolt.new to create a landing page with a working interactive price or savings estimator.',
        'Refine button spacing and typography sizes so every description is readable on mobile.',
      ],
      deliverables: ['Live preview URL', 'Short 3-sentence note comparing the platform experience'],
    },
    miniProject: {
      title: 'Multi-Platform Startup Showcase Pair',
      objective: 'Create one marketing landing page (v0/Framer) linked to one interactive web app prototype (Lovable/Bolt/AI Studio).',
      steps: [
        'Build the landing page explaining your startup value and waitlist CTA.',
        'Build the interactive core app prototype on your second platform.',
        'Link the "Try Live Prototype" CTA between them and test end-to-end.',
      ],
      deliverables: ['Two connected prototype URLs ready for user demos'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: 'tech04-q1',
          question: 'How do you prevent different AI prototyping platforms from producing generic, mismatched designs?',
          options: [
            'Include a consistent 4-line Design Rules block (colors, spacing, card style) in your prompt',
            'Never mention colors or layout',
            'Ask the platform to pick random neon gradients',
            'Remove all headings',
          ],
          correctIndex: 0,
          explanation: 'A short, explicit Design Rules block keeps visual identity cohesive across platforms.',
        },
        {
          id: 'tech04-q2',
          question: 'Why should startup builders sync finished prototypes from Lovable or Bolt.new to GitHub?',
          options: [
            'So they own their code, track working versions, and deploy or edit anywhere later',
            'Because GitHub replaces web browsers',
            'To hide the project from themselves',
            'To delete all CSS files',
          ],
          correctIndex: 0,
          explanation: 'Syncing to GitHub ensures full code ownership, safe version history, and flexible deployment.',
        },
      ],
      shortAnswers: [
        {
          question: 'When might you choose v0 first vs. Lovable or Bolt.new?',
          sampleAnswer: 'Choose v0 when you want ultra-clean React/Tailwind UI sections or landing pages fast, and Lovable or Bolt.new when you need multi-screen app workflows and full-stack sandbox execution.',
        },
      ],
    },
    resources: [
      { title: 'Cross-Platform Design Rules Snippet', type: 'Prompt Template', description: 'Reusable brand palette & layout block for v0, Lovable, Bolt, and AI Studio.', availableNow: true },
    ],
    furtherLearningIds: ['TECH05', 'TECH06', 'TECH08', 'TECH11', 'TECH14'],
    completionChecklist: [
      'I tested prompting across multiple prototype platforms.',
      'I used an explicit Design Rules block for consistent startup branding.',
      'I know when to export prototypes to GitHub for next-stage iteration.',
    ],
  },
};

interface DepartmentToolkit {
  tools: string[];
  setupStep: string;
  workflowStep: string;
  applyOutcome: string;
  deliverableType: string;
  mcqWrongOption: string;
  mcqRightOption: string;
  mcqExplanation: string;
}

const DEPARTMENT_TOOLKITS: Record<string, DepartmentToolkit> = {
  'personality-communication': {
    tools: ['Voice memo / smartphone video recorder', 'Google Docs for STAR stories & pitch scripts'],
    setupStep: 'Write a 3-point outline of what you want to say clearly before speaking or drafting your message.',
    workflowStep: 'Record a 2-minute practice run, review posture, pacing, and clarity, then refine one specific habit.',
    applyOutcome: 'Lead meetings, ace HR/behavioral interviews, negotiate fairly, and communicate with calm authority.',
    deliverableType: 'Polished script & self-reviewed practice recording',
    mcqWrongOption: 'Waiting until you feel 100% fearless before ever speaking up in meetings or interviews',
    mcqRightOption: 'Practicing structured communication (like STAR stories and clear boundaries) in small repeatable steps',
    mcqExplanation: 'Confidence and executive presence grow through structured repetition and active listening, not overnight perfection.',
  },
  'ai-emerging-tech': {
    tools: ['Free Google Gemini / ChatGPT / Claude account', 'Google NotebookLM & Docs'],
    setupStep: 'Open Gemini, NotebookLM, or your chosen AI workspace and clarify your goal, context, and constraints.',
    workflowStep: 'Run a structured prompt workflow, fact-check outputs critically, and save your reusable prompt template.',
    applyOutcome: 'Accelerate research, work productivity, career prep, and AI-enabled micro-product ideation responsibly.',
    deliverableType: 'Tested prompt playbook & AI workflow artifact',
    mcqWrongOption: 'Copy-pasting unverified AI text blindly without reading or checking facts',
    mcqRightOption: 'Using structured prompts, verifying accuracy, and protecting private data while iterating',
    mcqExplanation: 'Accessible, effective AI use combines clear prompting with human verification and responsible privacy habits.',
  },
  'design-creative-tools': {
    tools: ['Canva (Free)', 'Adobe Photoshop, Illustrator & Adobe Express', 'Google Slides / Pitch'],
    setupStep: 'Set up your canvas dimensions, 2-font typographic hierarchy, and cohesive brand color palette.',
    workflowStep: 'Design clean visual variations, refine alignment and whitespace, and export print/web-ready files.',
    applyOutcome: 'Build an agency-ready visual portfolio covering social posts, presentations, editorial spreads, and brand kits.',
    deliverableType: 'Exported design asset & presentation/portfolio sheet',
    mcqWrongOption: 'Crowding 8 mismatched fonts and neon gradients into a layout with no visual hierarchy',
    mcqRightOption: 'Applying clean typographic hierarchy, consistent spacing, and purposeful brand contrast',
    mcqExplanation: 'Strong graphic design relies on clarity, hierarchy, balanced whitespace, and consistent visual systems.',
  },
  'career-development-job-readiness': {
    tools: ['Google Docs ATS Resume Template', 'LinkedIn Profile & Job Tracker Sheet', 'STAR Interview Prep Workbook'],
    setupStep: 'Review target role descriptions, highlight 5 core employer skills, and gather your measurable achievements.',
    workflowStep: 'Draft tailored resume bullets, optimize LinkedIn/portfolio proof, or rehearse structured HR/technical answers.',
    applyOutcome: 'Pass ATS screening, stand out to hiring managers, ace interviews, and succeed in internships or full-time roles.',
    deliverableType: 'Tailored CV/portfolio sheet & interview readiness script',
    mcqWrongOption: 'Sending the exact same generic resume everywhere without preparing STAR examples or researching the company',
    mcqRightOption: 'Tailoring proof-backed resumes, optimizing LinkedIn, and practicing structured HR and role-specific answers',
    mcqExplanation: 'Employers shortlist candidates who align measurable proof-of-work with company needs and communicate clearly.',
  },
  'freelancing-remote-work': {
    tools: ['Upwork, Fiverr & LinkedIn profiles', 'Notion, Loom, Slack & Google Workspace', 'Proposal & Pricing Rate Sheet'],
    setupStep: 'Define your marketable skill offer, ideal client problem, and structured portfolio proof links.',
    workflowStep: 'Draft a tailored client proposal or remote job application with clear scope, pricing, and communication rhythm.',
    applyOutcome: 'Pitch international clients confidently, price services sustainably, and earn independently through remote work.',
    deliverableType: 'Freelance offer brief, proposal template & rate card',
    mcqWrongOption: 'Sending generic copy-paste pitches to every listing and underpricing work without clear scope',
    mcqRightOption: 'Researching client goals, sending tailored proof-backed proposals, and setting clear scope and rates',
    mcqExplanation: 'Clients and remote hiring teams choose reliable communicators who understand their goals and present clear value.',
  },
  'entrepreneurship-startups': {
    tools: ['Google Docs / Notion Lean Canvas template', 'Google Forms for customer discovery notes'],
    setupStep: 'Write down the exact customer problem and your riskiest assumption before building or spending money.',
    workflowStep: 'Talk to real target users or complete the Lean Canvas, validate willingness to pay, and refine your offer.',
    applyOutcome: 'Turn raw ideas into validated startup models ready for first customers, pilots, or pitch decks.',
    deliverableType: 'Completed validation worksheet / Lean Canvas',
    mcqWrongOption: 'Spending 6 months and savings building in secret before talking to a single customer',
    mcqRightOption: 'Validating customer pain points early through discovery interviews and lean low-risk tests',
    mcqExplanation: 'Successful founders test real customer demand first so every rupee and hour goes toward what buyers want.',
  },
  'branding-marketing-ecommerce': {
    tools: ['Canva Brand Kit, CapCut & Google Docs', 'Instagram / LinkedIn / Substack / WhatsApp Business / Shopify'],
    setupStep: 'Define your target buyer, core brand promise, and single measurable content, marketing, or store goal.',
    workflowStep: 'Draft benefit-first copy or video stories, pair with consistent brand visuals, and test your conversion flow.',
    applyOutcome: 'Attract organic audiences through content and social media, convert buyers, and grow online stores.',
    deliverableType: 'Brand/content plan & conversion-ready campaign asset',
    mcqWrongOption: 'Posting random promotions every day with zero brand consistency or customer journey focus',
    mcqRightOption: 'Aligning brand voice, authentic storytelling, and simple conversion funnels around customer needs',
    mcqExplanation: 'Sustainable branding, content marketing, and e-commerce growth come from trust, clarity, and repeatable journeys.',
  },
  'build-create-products': {
    tools: ['Google AI Studio, Lovable, Bolt.new, v0, Framer & Figma', 'GitHub, Notion/Glide OR physical product costing sheet'],
    setupStep: 'Write a focused 4-line prompt spec or product brief defining the user flow and core outcome.',
    workflowStep: 'Build and test v1 (AI web app, website, digital kit, or physical batch log), verify usability, and refine cleanly.',
    applyOutcome: 'Ship clickable AI prototypes, websites, digital downloads, or safe, costed physical products.',
    deliverableType: 'Live prototype URL / digital product or test specification log',
    mcqWrongOption: 'Skipping user testing, version control, or safety/unit costing before launching to buyers',
    mcqRightOption: 'Iterating in small testable loops, tracking versions or batch quality, and validating with real users',
    mcqExplanation: 'Modern product builders combine rapid vibe coding and prototyping with disciplined testing and quality checks.',
  },
  'financial-literacy-business-finance': {
    tools: ['Google Sheets / Excel spreadsheet', 'Simple calculator & separate bank-tracking log'],
    setupStep: 'Gather your real monthly income, fixed expenses, or product unit costs into a clean tracking sheet.',
    workflowStep: 'Plug numbers into formulas (net margin, break-even, or 50/30/20 allocation) and spot action levers.',
    applyOutcome: 'Build personal emergency savings, price freelance/business offers profitably, and manage cash flow calmly.',
    deliverableType: 'Working financial tracker / pricing calculator sheet',
    mcqWrongOption: 'Mixing personal spending with business cash and guessing prices without checking COGS',
    mcqRightOption: 'Separating personal and business accounts, calculating unit margins, and tracking cash flow weekly',
    mcqExplanation: 'Financial clarity protects both personal peace of mind and business survival from day one.',
  },
  'advanced-scaling-leadership': {
    tools: ['Notion / Google Docs for SOPs & 90-day roadmaps', 'Pitch deck & impact metrics tracker'],
    setupStep: 'Audit your current bottlenecks—time, team delegation, funding readiness, or positioning—and pick one priority.',
    workflowStep: 'Draft a repeatable system, SOP, partnership brief, or venture roadmap with clear 30/60/90-day milestones.',
    applyOutcome: 'Lead teams effectively, win grants or global remote consulting roles, and scale ventures sustainably.',
    deliverableType: 'Scaling playbook / roadmap or venture brief',
    mcqWrongOption: 'Trying to manually handle every tiny operational task yourself forever as you grow',
    mcqRightOption: 'Documenting repeatable SOPs, delegating clearly, and tracking sustainable impact metrics',
    mcqExplanation: 'Scaling requires clear systems, empowered teams, and strategic focus rather than solo overwork.',
  },
};

export function getLessonContent(tutorial: TutorialItem, department: Department): TutorialLessonContent {
  if (FEATURED_LESSONS[tutorial.id]) {
    return FEATURED_LESSONS[tutorial.id];
  }

  const toolkit = DEPARTMENT_TOOLKITS[department.id] || DEPARTMENT_TOOLKITS['build-create-products'];

  const sameDeptIndex = department.tutorials.findIndex((t) => t.id === tutorial.id);
  const nextTutorials = [
    ...department.tutorials.slice(sameDeptIndex + 1, sameDeptIndex + 4),
    ...department.tutorials.slice(0, Math.max(0, 3 - (department.tutorials.length - sameDeptIndex - 1))),
  ]
    .filter((t) => t.id !== tutorial.id)
    .slice(0, 3)
    .map((t) => t.id);

  return {
    tutorialId: tutorial.id,
    isFullCourse: false,
    overviewSummary: `Hands-on ${tutorial.difficulty.toLowerCase()} lesson in ${department.shortName}: "${tutorial.title}". Built around practical action steps, real templates, and tangible portfolio or business outputs.`,
    targetAudience: `${tutorial.difficulty} learners, women career starters, freelancers & aspiring founders`,
    prerequisites: [
      tutorial.difficulty === 'Beginner'
        ? `No prior experience required in ${department.shortName}—we start with plain-English foundations.`
        : `Completed earlier foundational tutorials in Department ${department.number} (${department.shortName}).`,
      `Access to basic free tools: ${toolkit.tools.join(' · ')}.`,
    ],
    learningObjectives: [
      `Understand and apply "${tutorial.title}" to real-world career, freelance, or startup scenarios.`,
      'Follow a repeatable step-by-step workflow rather than memorizing dry theory.',
      'Spot and avoid common beginner mistakes while producing your own work sample.',
      `Finish with a tangible deliverable (${toolkit.deliverableType}) you can keep or showcase.`,
    ],
    introduction: [
      `Department ${department.number} (${department.title}) exists with a clear purpose: ${department.purpose}`,
      `In "${tutorial.title}", you will move smoothly from core concept to practical execution so you build real confidence and immediately usable skills.`,
    ],
    modules: [
      {
        moduleNumber: 1,
        title: `Core Concept & Setup for ${tutorial.title}`,
        concept: `Grasp the "why" and "how" behind ${tutorial.title} using clear everyday examples without intimidating jargon.`,
        steps: [
          `Clarify the single real-world goal you want to accomplish with ${tutorial.title}.`,
          toolkit.setupStep,
          'Gather 1–2 strong reference examples to benchmark quality before you begin.',
        ],
        tip: 'Keep your scope focused on one finished draft—done and reviewed beats overplanned and unfinished.',
      },
      {
        moduleNumber: 2,
        title: 'Step-by-Step Practical Workflow',
        concept: `Follow the repeatable practitioner workflow used across ${department.shortName} to create clean, reliable results.`,
        steps: [
          toolkit.workflowStep,
          'Review your draft using a quick user/client lens: Is it clear, accurate, and easy to understand?',
          'Make 2 targeted refinements based on clarity, structure, and real-world usability.',
        ],
        commonMistake: 'Skipping the review step or trying to copy complex advanced styles before mastering clean fundamentals.',
      },
      {
        moduleNumber: 3,
        title: 'Real-World Application & Portfolio Proof',
        concept: `Connect "${tutorial.title}" directly to opportunities: ${toolkit.applyOutcome}`,
        steps: [
          `Package your completed output as a neat ${toolkit.deliverableType}.`,
          'Write a 2-sentence summary explaining what problem you solved and what result you achieved.',
        ],
      },
    ],
    practicalDemonstration: {
      title: `Guided Walkthrough: ${tutorial.title}`,
      toolsRequired: toolkit.tools,
      steps: [
        `Open your workspace and define a clear mini-brief for ${tutorial.title}.`,
        toolkit.setupStep,
        toolkit.workflowStep,
      ],
      expectedOutput: `A complete, practical ${toolkit.deliverableType} demonstrating ${tutorial.title}.`,
    },
    practicalExercise: {
      title: `Hands-On Activity: ${tutorial.title}`,
      instructions: [
        `Apply the workflow from "${tutorial.title}" to a real personal, freelance, or startup scenario of your choice.`,
        'Share or review your work against clarity, formatting, and practical usefulness.',
      ],
      deliverables: [
        `Completed ${toolkit.deliverableType}`,
        '3-bullet reflection on what worked and what you improved',
      ],
    },
    miniProject: {
      title: `${department.shortName} Mini Project: ${tutorial.title}`,
      objective: `Produce a portfolio-ready or business-ready output demonstrating mastery of ${tutorial.title}.`,
      steps: [
        'Pick one clear audience, client, or user need.',
        `Execute the full workflow cleanly using ${toolkit.tools[0]}.`,
        'Review with a mentor, peer, or self-checklist and finalize your deliverable.',
      ],
      deliverables: [toolkit.deliverableType, 'Short 2-sentence project summary for your portfolio'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: `${tutorial.id}-q1`,
          question: `What is the best approach when practicing "${tutorial.title}" in ${department.shortName}?`,
          options: [
            toolkit.mcqWrongOption,
            toolkit.mcqRightOption,
            'Never finishing a practical draft or test',
            'Ignoring real-world feedback completely',
          ],
          correctIndex: 1,
          explanation: toolkit.mcqExplanation,
        },
        {
          id: `${tutorial.id}-q2`,
          question: 'Why does every tutorial in the SheCodesHerWay Learning Academy include a tangible mini project?',
          options: [
            'To make lessons feel like homework exams',
            'So learners build real proof-of-work and confidence they can use in careers, freelancing, or startups',
            'So templates stay unused',
            'To avoid practical skills',
          ],
          correctIndex: 1,
          explanation: 'Real artifacts build lasting confidence and serve as concrete proof for jobs, clients, and ventures.',
        },
      ],
      shortAnswers: [
        {
          question: `How can you apply "${tutorial.title}" this week in your career, freelance work, or business idea?`,
          sampleAnswer: `I can apply "${tutorial.title}" immediately to create a real ${toolkit.deliverableType}, refine it through practical feedback, and add it to my growing portfolio.`,
        },
      ],
    },
    resources: [
      {
        title: `${tutorial.id} Practice Guide & Master Prompt Sheet`,
        type: 'Master Prompt Ready',
        description: `Open the Master Prompt Studio on the Academy page and pick Department ${department.number} (${department.shortName}) to generate a full custom study & workshop script.`,
        availableNow: true,
      },
    ],
    furtherLearningIds: nextTutorials.length > 0 ? nextTutorials : ['CAR01', 'AI01', 'TECH01'],
    completionChecklist: [
      `I completed the step-by-step workflow for "${tutorial.title}".`,
      `I created a finished ${toolkit.deliverableType}.`,
      `I know how to apply this skill to my career, freelance path, or business idea.`,
    ],
  };
}
