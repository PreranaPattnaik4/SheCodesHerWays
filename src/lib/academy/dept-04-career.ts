import { TopicBlueprint } from './blueprint-types';

export const DEPT_04_BLUEPRINTS: Record<string, TopicBlueprint> = {
  CAR01: {
    id: 'CAR01',
    audience: 'College students, recent grads, career switchers & returning women',
    priorKnowledge: 'Helpful alongside PERS01.',
    toolAlternatives: 'LinkedIn Job Explorer (free), Google Docs/Sheets.',
    introMeaning:
      'Strategic career exploration means researching real day-to-day roles, growth paths, and skill overlap intentionally—rather than picking job titles randomly from hearsay or applying blindly to everything.',
    whyMatters:
      'Many capable women stall out because they target overly vague goals ("any corporate job") or chase trendy titles without seeing how daily tasks match their strengths and lifestyle realities.',
    realLifeScenario:
      'You are torn between Product Operations, UX Design, Business Analytics, or Marketing and need a calm 7-day method to narrow down to 1–2 realistic target paths.',
    objectives: [
      'Analyse real job postings across 3 candidate roles to compare daily tasks and required skills.',
      'Separate role realities (remote vs hybrid, async vs meetings) from idealized myths.',
      'Identify transferable skills bridging your background into a chosen target role.',
      'Build a focused 90-Day Career Transition & Skill-Gap Roadmap.',
    ],
    concepts: [
      {
        title: 'The 3-Lens Role Fit Filter',
        meaning: 'Good career choices pass three checks: Skill Fit (what you enjoy doing daily), Market Demand (real open roles), and Life Fit (hours, flexibility, commute/remote realities).',
        howItWorks: 'Pick 2–3 candidate roles → Read 5 live job descriptions per role → Mark recurring daily responsibilities green (energizing) or red (draining).',
        example: 'Realizing Business Analyst roles spend 60% time in Sheets + stakeholder calls (fitting your strengths) while Software QA fits structured testing.',
        terms: [
          { term: 'Skill Adjacency', definition: 'Pivoting smoothly into a role using 60%+ skills you already possess while closing just 1–2 targeted gaps.' },
          { term: 'Target Role Clarity', definition: 'Focusing applications tightly on 1–2 job families rather than spraying 50 unrelated titles.' },
        ],
      },
      {
        title: 'Building a Realistic 90-Day Roadmap',
        meaning: 'A 12-week target beats vague 3-year resolutions: Weeks 1–4 core skill, Weeks 5–8 build 2 real proof projects, Weeks 9–12 CV + outreach.',
        howItWorks: 'Match every job-post skill gap to an exact Academy tutorial + 1 tiny tangible proof project.',
        example: 'Targeting Junior Content Marketing → Complete `DES03` + `MKT07` + ship 2 portfolio samples cleanly.',
        terms: [
          { term: 'Proof-of-Work Bridge', definition: 'One realistic mini project proving readiness faster than a generic certificate.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Pivot Without Starting From Zero',
      example:
        'A former schoolteacher didn’t "start from zero"—she mapped curriculum design, parent communication, and grading trackers straight into Customer Onboarding & Learning Operations roles.',
    },
    demo: {
      title: 'Run a 5-Posting Reality Audit on LinkedIn',
      tools: ['LinkedIn Jobs (free)', 'Google Sheets'],
      sampleInput: '2 curious roles (e.g., Operations Coordinator vs. Digital Marketing Associate).',
      steps: [
        'Open LinkedIn Jobs and read 5 real listings for Role A and 5 for Role B.',
        'Copy repeating required tools and daily verbs into a clean 2-column Sheet.',
        'Circle tools you already know, underline 2 gaps you can learn in 30 days, and score overall interest 1–10.',
      ],
      expectedOutput: 'Objective side-by-side decision scoring 2 candidate paths.',
      aiPrompt: 'Act as a senior career strategist. Here is my background [summary] and I am deciding between [Role A] and [Role B]. Compare daily realities, entry barriers, and my best 60-day transition bridge.',
      troubleshooting: 'Don’t get trapped researching forever! Pick ONE primary direction for 90 days—career exploration works fastest when paired with small real actions.',
    },
    activity: {
      title: 'Identify Your Skill Adjacency Bridge',
      objective: 'Spot valuable experience hiding inside your non-traditional background.',
      scenario: 'Preparing a career pivot or first-job launch.',
      actions: [
        'Write down 1 target job title.',
        'List 4 skills from your past studies, work, freelance, or home coordination that directly support that title.',
        'List 2 specific gaps you will close using SheCodesHerWay modules this month.',
      ],
      expectedOutput: '4 transferable strengths + 2 focused gap targets.',
      reflection: 'Which skill did you overlook before analyzing real job listings?',
    },
    mistakes: [
      { mistake: 'Applying randomly to 8 totally unrelated titles with the exact same CV', why: 'Signals zero focus and misses role keywords.', fix: 'Commit cleanly to 1–2 closely aligned target roles.' },
      { mistake: 'Picking careers purely off salary rumors without checking daily work reality', why: 'Leads to burnout within 6 months.', fix: 'Read real job duties and talk to 1 person doing the role.' },
    ],
    takeaways: [
      'Read 5–10 real job descriptions before committing months to a career track.',
      'Skill Adjacency lets you pivot smoothly without erasing your past history.',
      'Lock 1 primary direction + a 90-day skill & portfolio roadmap.',
    ],
    assignment: {
      title: '90-Day Target Career Plan',
      brief: 'Audit 5 job postings for your #1 role and write a concrete 90-day Skill & Proof-of-Work transition roadmap.',
      deliverable: '1-Page 90-Day Career Plan',
      submissionChecklist: ['5 real listings analyzed', 'Transferable skills mapped', '2 concrete proof projects scheduled'],
    },
    quiz: {
      mcqQuestion: 'What is "Skill Adjacency" during a career switch or return to work?',
      mcqOptions: [
        'Deleting your entire past resume and pretending to be 18 again',
        'Choosing a target role that leverages 60%+ of your existing strengths while closing 1–2 targeted gaps',
        'Only switching to completely unfamiliar industries blindly',
        'Waiting until you hold 4 degrees',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Adjacency builds speed and confidence by honoring transferable experience.',
      tfStatement: 'True or False: Reading real day-to-day responsibilities across 5 live job postings is a more reliable way to explore a career than guessing from social media trends.',
      tfIsTrue: true,
      tfExplanation: 'Live postings show exact tools, expectations, and daily realities.',
      scenarioQuestion: 'Anjali wants a role fast and applies to Data Analyst, Graphic Designer, HR Recruiter, and Sales Executive all with one generic resume. Why does she get zero callbacks?',
      scenarioOptions: [
        'Scattered focus prevents tailored keyword matching or credible role-specific proof',
        'Employers hate applicants',
        'PDFs don’t work online',
        'She needed neon colors',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Sharp focus on 1–2 clear target paths turns applications persuasive.',
      shortQuestion: 'What 3 lenses evaluate whether a target career truly fits you?',
      shortAnswer: 'Daily Skill Fit (enjoyment & competence), Market Demand (real open roles), and Life Fit (schedule/remote/income needs).',
    },
    externalKeys: ['linkedin', 'google_workspace'],
    relatedIds: ['PERS01', 'CAR02', 'CAR04'],
  },
  CAR02: {
    id: 'CAR02',
    audience: 'Every job seeker—freshers, career returners & experienced switchers',
    priorKnowledge: 'Helpful after CAR01.',
    toolAlternatives: 'Google Docs (clean single-column text-selectable PDF). Avoid graphics-heavy Canva resume tables for corporate ATS portals.',
    introMeaning:
      'An ATS-friendly resume is a clean, readable, single-column document organized around Action + Impact bullets so automated Applicant Tracking Systems parse every word cleanly and human recruiters spot your value in 6 seconds.',
    whyMatters:
      'Fancy multi-column Canva graphics with tiny skill progress bars often scramble inside corporate ATS parsers—causing qualified women to be filtered out before a human ever sees their name.',
    realLifeScenario:
      'Submitting your CV online to tech companies, MNCs, or startups and finally starting to hear back consistently.',
    objectives: [
      'Understand how Applicant Tracking Systems (ATS) read text-selectable single-column CVs.',
      'Rewrite weak "Responsible for..." duty lists into Action Verb + Context + Measurable/Clear Result bullets.',
      'Remove useless clutter (star ratings, decorative photos unless regionally expected, outdated clichés).',
      'Tailor your Summary and Skills cleanly to mirror a real job description ethically.',
    ],
    concepts: [
      {
        title: 'Clean ATS Formatting Rules That Never Break',
        meaning: 'Simplicity wins both software parsing and tired human eyes.',
        howItWorks: 'Single-column layout, standard font (Inter, Calibri, Georgia, Lato), crisp bold section headers (`Experience`, `Projects`, `Skills`, `Education`), exported as text-selectable PDF from Google Docs/Word.',
        example: 'Zero tiny "HTML: 4/5 stars" bars—list clean grouped keywords (`Tools: Canva, Figma, Google Sheets, Notion`).',
        terms: [
          { term: 'ATS (Applicant Tracking System)', definition: 'Software companies use to collect, scan, search, and manage job applications.' },
          { term: 'XYZ Bullet Formula', definition: 'Accomplished [X] as measured by [Y], by doing [Z].' },
        ],
      },
      {
        title: 'Upgrading Duties Into Impact Proof',
        meaning: 'Job ads list duties; great resumes prove what changed because you were there.',
        howItWorks: 'Turn "Managed Instagram page" → "Designed 24 Canva educational carousels across 8 weeks, increasing post saves and workshop link clicks."',
        example: 'Honest qualitative or numeric scope shows initiative without inventing fake percentages.',
        terms: [
          { term: 'Master Resume', definition: 'A complete private document containing all projects/roles from which you tailor crisp 1-page versions.' },
        ],
      },
    ],
    table: {
      headers: ['Weak Resume Habit', 'Why It Hurts', 'High-Impact Fix'],
      rows: [
        ['Multi-column graphic tables & star bars', 'ATS scrambles reading order; star bars mean nothing', 'Clean single-column text-selectable PDF'],
        ['"Responsible for handling client emails"', 'Passive duty listing zero personal ownership', '"Resolved 25+ daily client inquiries cleanly and built a 10-item FAQ sheet"'],
        ['Objective: "Seeking a challenging role to grow..."', 'Generic filler wasting top real estate', 'Specific Summary naming target role, core skills & 1 proof win'],
      ],
    },
    realWorldCase: {
      label: 'Fixing ATS Parse Failures',
      example:
        'A returning candidate switched from a 2-column pink template with icon charts to a crisp Google Docs single-column CV packed with honest project bullets—and got screened in week one.',
    },
    demo: {
      title: 'Rebuild & Upgrade 4 Bullets Into Clean ATS-Ready Format',
      tools: ['Google Docs (free)', 'Target Job Description'],
      sampleInput: '"Worked on college newsletter, helped with social media, made PPTs."',
      steps: [
        'Start a clean single-column Google Doc with standard 0.6–0.75 inch margins.',
        'Place Name, Phone, Email, City/Remote, LinkedIn URL, Portfolio Link cleanly at top.',
        'Upgrade each weak bullet using Strong Action Verb + Scope + Clear Outcome.',
        'Export via File → Download → PDF Document and verify you can highlight/copy every single word cleanly.',
      ],
      expectedOutput: '1-page (early career) crisp text-selectable ATS PDF.',
      aiPrompt: 'Rewrite these 3 rough task lines into punchy Action + Scope + Outcome resume bullets tailored cleanly to [Target Role]. Do NOT invent metrics—keep placeholders [X] only if missing: [paste lines].',
      troubleshooting: 'Check if you can highlight text with your mouse inside the final PDF—if it highlights as one giant frozen picture, ATS systems cannot read a single word!',
    },
    activity: {
      title: 'The 6-Second Recruiter & Copy-Paste Test',
      objective: 'Verify both bots and hurried humans read your CV smoothly.',
      scenario: 'Final resume check before applying.',
      actions: [
        'Select all text (`Ctrl/Cmd + A`) inside your exported PDF and paste into blank Notepad—does it read cleanly in logical order?',
        'Hand it to a friend for 6 seconds: can they name your target role and 1 top skill immediately?',
      ],
      expectedOutput: 'Passed copy-paste parse test + 6-second clarity confirmation.',
      reflection: 'Did switching from columns/icons to crisp single-column clarity make achievements stand out sharper?',
    },
    mistakes: [
      { mistake: 'Using fancy skill-bar ratings ("Communication: 90%")', why: 'Subjective self-grades mean zero to recruiters.', fix: 'Group crisp readable tools and prove soft skills inside project bullets.' },
      { mistake: 'Saving resumes as PNG/JPG images instead of selectable PDFs', why: 'Invisible to search and ATS text indexing.', fix: 'Always export clean text-selectable `.pdf`.' },
    ],
    takeaways: [
      'Single-column, clean headers, text-selectable PDFs beat flashy multi-column graphic templates on job portals.',
      'Start every bullet with a sharp Action Verb showing what YOU accomplished.',
      'Run the Copy-Paste Notepad test before sending any CV online.',
    ],
    assignment: {
      title: 'ATS-Compliant 1-Page Master Resume',
      brief: 'Build your updated single-column resume in Google Docs/Word aligned cleanly to 1 real target role.',
      deliverable: 'Clean ATS PDF + 3 upgraded XYZ bullets',
      submissionChecklist: ['Text copies cleanly in order', 'Zero star rating bars', 'Every bullet starts with action verb'],
    },
    quiz: {
      mcqQuestion: 'Which simple check confirms an ATS parser can likely read your exported PDF resume cleanly?',
      mcqOptions: [
        'Printing it in neon ink',
        'Highlighting all text in the PDF and pasting into plain text to verify clean, readable order',
        'Saving the resume as a PNG picture',
        'Adding 5 decorative borders',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'If plain copy-paste preserves clean readable order without garbled columns, ATS software parses it smoothly.',
      tfStatement: 'True or False: Self-rated skill percentage bars (like "Leadership: 85%") improve hiring chances inside modern resumes.',
      tfIsTrue: false,
      tfExplanation: 'Arbitrary bars confuse parsers and prove nothing; concrete accomplishments prove ability.',
      scenarioQuestion: 'Riya’s resume line says "Helped team with website." How does she turn this into strong proof?',
      scenarioOptions: [
        '"Built a 3-page responsive waitlist site in v0 & Canva and tested mobile checkout clarity with 5 users"',
        '"Website helper"',
        '"Expert website champion 100%"',
        'Delete the entire project',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Specific action, tools, and user verification make achievements tangible immediately.',
      shortQuestion: 'Why keep a "Master Resume" separate from the 1-page resume you submit?',
      shortAnswer: 'Your Master stores every project and story cleanly so you can pull the sharpest 1-page selection tailored to each role.',
    },
    externalKeys: ['google_workspace', 'linkedin'],
    relatedIds: ['AI10', 'CAR03', 'CAR14'],
  },
  CAR03: {
    id: 'CAR03',
    audience: 'Job seekers, freelancers, students & returning professionals',
    priorKnowledge: 'Helpful after CAR02 and PERS11.',
    toolAlternatives: 'LinkedIn (free core profile).',
    introMeaning:
      'LinkedIn optimization transforms your profile from a neglected online attendance sheet into a searchable digital storefront featuring a keyword-rich Headline, human About story, and clickable Featured portfolio proof.',
    whyMatters:
      'Recruiters actively search LinkedIn by keywords daily—AND almost every hiring manager clicks your LinkedIn link within 30 seconds of liking your CV.',
    realLifeScenario:
      'Wanting recruiters, mentors, and potential freelance clients to immediately understand your value and message you effortlessly.',
    objectives: [
      'Craft a searchable multi-part Headline beyond just "Student" or "Looking for opportunities".',
      'Write a conversational 3-paragraph About section telling your real story + skills.',
      'Populate the Featured section with clickable portfolio demos, PDFs, or case studies.',
      'Configure Open-to-Work, Custom URL, and crisp Skills alignment safely.',
    ],
    concepts: [
      {
        title: 'Headline = What You Do + Target Role + Core Proof/Skills',
        meaning: '"Aspiring Professional Seeking Job" wastes LinkedIn’s #1 searchable field.',
        howItWorks: 'Formula: `[Target Role / Identity] | [2–3 Key Tools/Skills] | [Mission or Proof]`.',
        example: '"Aspiring Product & AI Prototyper | Google AI Studio · Figma · User Flows | Building Accessible Digital Tools"',
        terms: [
          { term: 'Recruiter Boolean Search', definition: 'Hiring managers searching exact skill keywords inside headlines, skills, and About blocks.' },
          { term: 'Featured Section', definition: 'Visual showcase strip right near the top of LinkedIn pinning your proudest links, PDFs, or articles.' },
        ],
      },
      {
        title: 'Making Your About Section Sound Human, Not Third-Person',
        meaning: 'Write in warm first person ("I help..." / "I build...") rather than stiff third person ("She is a results-driven individual").',
        howItWorks: 'Paragraph 1 (Your focus & motivation) → Paragraph 2 (2 tangible projects/strengths) → Paragraph 3 (Skills & warm reach-out email).',
        example: 'Pinning your clean capstone or BELLA CULT/CARMEN project breakdown directly under Featured.',
        terms: [
          { term: 'Custom Vanity URL', definition: 'Editing messy profile URL (`linkedin.com/in/name-483920`) to a clean link (`linkedin.com/in/yourname`).' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Recruiter Visibility & Featured Proof',
      example:
        'Replacing "Unemployed / Gap" or "Fresher" headlines with clear skill-focused headlines plus 2 pinned Canva/prototype links immediately makes profiles discoverable.',
    },
    demo: {
      title: 'Overhaul Headline, Custom URL, About & Featured in 25 Minutes',
      tools: ['LinkedIn.com (free)'],
      sampleInput: 'Plain profile with default student headline and empty Featured box.',
      steps: [
        'Claim your clean Custom Public URL in top-right Settings.',
        'Replace your Headline using Role | Top Tools | Value formula.',
        'Draft and paste a crisp 3-paragraph first-person About block.',
        'Pin 1–2 real work links, PDF case studies, or Academy capstone summaries inside Featured.',
      ],
      expectedOutput: 'Searchable, approachable profile matching your updated CV.',
      aiPrompt: 'Draft 3 searchable LinkedIn Headlines and a warm 160-word first-person About section (zero buzzword clichés) based on my target role [Role] and these 2 real projects: [projects].',
      troubleshooting: 'Check LinkedIn Privacy settings before updating if employed privately—toggle "Share profile updates with network" off while polishing sections!',
    },
    activity: {
      title: 'The Mobile Profile First-Fold Check',
      objective: 'See what recruiters see in 3 seconds on mobile.',
      scenario: 'Opening your profile in mobile view.',
      actions: [
        'Open your profile in an incognito or mobile view.',
        'Verify your banner image, friendly sunlit headshot, Headline, and top Featured link are sharp.',
        'Add at least 10 accurate target-role skills inside the Skills section.',
      ],
      expectedOutput: 'Polished public top fold + 10 verified Skills.',
      reflection: 'Does your Headline tell a stranger clearly what problems you solve?',
    },
    mistakes: [
      { mistake: 'Headline reading only "Actively Looking for Job / Unemployed"', why: 'Recruiters search by role titles ("UI Designer", "Marketing Analyst"), never "Unemployed".', fix: 'Name your target role and top tools directly.' },
      { mistake: 'Leaving Featured empty when you have built projects', why: 'Hides visual evidence.', fix: 'Pin PDFs, demos, or clean GitHub/Notion portfolio links.' },
    ],
    takeaways: [
      'Your Headline is prime search real estate—name your target role, skills, and focus.',
      'Write About in warm human first-person and pin proof inside Featured.',
      'Ensure dates and titles stay consistent with your resume.',
    ],
    assignment: {
      title: 'LinkedIn Optimization Checklist & Copy',
      brief: 'Finalize your custom URL, 3-part Headline, warm About story, 10 Skills, and 1 pinned Featured work sample.',
      deliverable: 'Live Updated LinkedIn Profile + Copy Sheet',
      submissionChecklist: ['Custom clean URL claimed', 'Keyword-rich Headline set', '1+ Featured proof item pinned'],
    },
    quiz: {
      mcqQuestion: 'Which LinkedIn Headline helps recruiters actually find you in search?',
      mcqOptions: [
        '"Fresher Seeking Any Job Immediately"',
        '"Digital Marketing & Content Specialist | SEO · Canva · Email Campaigns | Helping Brands Grow Organically"',
        '"Open to opportunities anywhere"',
        '"Hardworking passionate graduate"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Exact role keywords + tools appear directly inside recruiter keyword searches.',
      tfStatement: 'True or False: Leaving your About section written in stiff third-person ("Ananya is a dedicated professional...") builds warmer connection than first-person ("I build...").',
      tfIsTrue: false,
      tfExplanation: 'LinkedIn is conversational; first-person ("I") feels genuine and approachable.',
      scenarioQuestion: 'Priya built a great AI micro-prototype and a 5-slide case deck, but recruiters only see plain job titles on her profile. Where should she showcase them visually?',
      scenarioOptions: [
        'Pin both links/PDFs directly inside LinkedIn’s Featured section',
        'Wait for recruiters to ask by email',
        'Hide them in a private folder',
        'Paste raw code into her birthday field',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Featured sits near the top of profiles and turns passive visitors into impressed leads.',
      shortQuestion: 'Why customize your LinkedIn profile URL before putting it on a CV?',
      shortAnswer: 'Removing trailing random numbers (`linkedin.com/in/yourname`) looks tidy, readable, and professional on resumes.',
    },
    externalKeys: ['linkedin', 'canva'],
    relatedIds: ['CAR02', 'CAR04', 'PERS12'],
  },
  CAR04: {
    id: 'CAR04',
    audience: 'Career starters, tech builders, writers, analysts & career returners',
    priorKnowledge: 'Helpful after CAR01.',
    toolAlternatives: 'Notion (free), GitHub/Vercel, Google Sites, or clean PDF.',
    introMeaning:
      'A Proof-of-Work portfolio showcases real tangible deliverables—spreadsheets, mini apps, writing samples, workflows, or product briefs—framed around Problems Solved rather than vague skill lists.',
    whyMatters:
      'Saying "I’m organized" means little; linking a clean clickable Notion tracker, deployed v0 calculator, or 1-page analysis proves instantly you can do the job on Monday morning.',
    realLifeScenario:
      'You lack 3 years of formal corporate titles in your new field and need concrete proof showing hiring managers what you can build today.',
    objectives: [
      'Understand why Proof-of-Work bridges "No Experience Needed Experience" gaps cleanly.',
      'Select 3 portfolio formats suited to non-coding, creative, business, or tech roles.',
      'Structure every entry around Context → Action Taken → Screenshot/Demo → Result/Insight.',
      'Host a zero-cost live portfolio link inside 45 minutes using Notion or web tools.',
    ],
    concepts: [
      {
        title: 'Proof-of-Work Exists for Every Career (Not Just Coders)',
        meaning: 'Analysts show clean cleaned Google Sheets dashboards; Marketers show 3-post campaign teardowns; Ops leads show SOP + tracking hubs; Tech builders show deployed links.',
        howItWorks: 'Pick 2–3 real problems → Build real sample fixes → Document your reasoning cleanly in 150 words + clear screenshots.',
        example: 'Even writing an honest teardown ("How I Would Improve Packaging & Onboarding for [Brand]") proves strategic skill immediately.',
        terms: [
          { term: 'Permissionless Proof', definition: 'Creating real portfolio samples independently without waiting for someone to hire you first.' },
          { term: 'Case Summary Card', definition: 'A tight Problem · Steps · Visual Output · Key Learning writeup per project.' },
        ],
      },
      {
        title: 'Zero-Friction Hosting Beats Overbuilding Your Portfolio Site',
        meaning: 'Spending 3 weeks tweaking animations on a blank portfolio site delays getting hired; shipping 3 strong case studies cleanly on Notion or a clean page gets interviews now.',
        howItWorks: 'Verify your live public URL loads smoothly in Incognito browser without asking visitors to request Google Drive access!',
        example: 'Always set Drive PDFs or Notion pages to "Anyone with link can VIEW" before sending.',
        terms: [
          { term: 'Access Permission Trap', definition: 'Sharing a portfolio or Drive folder locked private so recruiters see "Request Access" and close the tab.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Operations & Product Proof',
      example:
        'A returning admin coordinator published a Notion portfolio featuring 2 anonymized template projects (a Workshop Onboarding Hub and a Sample Vendor Tracker)—getting shortlisted over candidates with longer resumes but zero proof.',
    },
    demo: {
      title: 'Publish a 2-Project Notion Proof-of-Work Page',
      tools: ['Notion (free) or Google Sites', 'Screenshots of 2 Academy mini-projects'],
      sampleInput: 'Two completed Academy deliverables.',
      steps: [
        'Create 1 clean page titled "[Your Name] — Portfolio & Proof of Work".',
        'Add a 2-line Hero bio + clickable Email & LinkedIn.',
        'Create 2 Case Cards: Problem · What I Built · Tools Used · Live Screenshot/Link.',
        'Hit Publish/Share to Web and open that URL in an Incognito browser tab to confirm public visibility.',
      ],
      expectedOutput: 'Verified public portfolio URL ready for resumes and LinkedIn Featured.',
      aiPrompt: 'Turn these raw notes about my project into a crisp 120-word Case Card with 4 clean labels: Challenge, Approach, Tools, Outcome/Learnings: [paste notes].',
      troubleshooting: 'Test every Drive/Notion link inside an Incognito window! Private links quietly ruin dozens of strong job applications every week.',
    },
    activity: {
      title: 'Incognito Access Audit',
      objective: 'Guarantee zero friction for hiring managers.',
      scenario: 'Right before putting a link onto your CV.',
      actions: [
        'Assemble 2 real samples onto one simple page or single PDF.',
        'Open your final share URL in Chrome/Edge Incognito.',
        'Verify pages load without login walls and images appear sharp.',
      ],
      expectedOutput: 'Incognito-tested public portfolio URL.',
      reflection: 'Imagine how many candidates accidentally send "Access Denied" links—how reassuring does knowing yours works feel?',
    },
    mistakes: [
      { mistake: 'Forgetting to turn "Anyone with link can view" ON', why: 'Busy recruiters never click "Request Access".', fix: 'Always test final links in an Incognito window.' },
      { mistake: 'Writing giant 10-page academic essays instead of skimmable 150-word case summaries', why: 'Managers spend under 60 seconds scanning.', fix: 'Lead with clean screenshots + short structured bullets.' },
    ],
    takeaways: [
      'Permissionless Proof-of-Work builds credibility even when pivoting into a brand-new field.',
      'Every role—Ops, Finance, Design, Marketing, Tech—can show tangible visual artifacts.',
      'Always test portfolio links in an Incognito window so recruiters never hit permission walls.',
    ],
    assignment: {
      title: 'Live Proof-of-Work Portfolio Hub',
      brief: 'Host 2–3 real Academy or independent projects publicly (Notion/Vercel/PDF) using Problem–Process–Output cards.',
      deliverable: 'Public Portfolio URL tested in Incognito',
      submissionChecklist: ['2+ projects with screenshots', 'Problem–Process–Outcome structured', 'Loads cleanly in Incognito without sign-in'],
    },
    quiz: {
      mcqQuestion: 'Which check MUST happen right before adding a Notion or Google Drive portfolio link onto your resume?',
      mcqOptions: [
        'Open the link in an Incognito/Private browser window to verify strangers can view it without hitting a sign-in or access wall',
        'Ask your mom if the font looks nice',
        'Make the link neon pink',
        'Never click it yourself',
      ],
      mcqCorrectIndex: 0,
      mcqExplanation: 'Testing in Incognito catches locked permissions instantly before applications go out.',
      tfStatement: 'True or False: Only software engineers need portfolios; operations, marketing, and finance candidates cannot show proof-of-work.',
      tfIsTrue: false,
      tfExplanation: 'Every track shines with visible proof: dashboards, SOPs, campaign breakdowns, financial models, or pitch decks.',
      scenarioQuestion: 'Maya is switching from teaching into Junior Operations and has zero corporate titles yet. What portfolio project proves skill fastest?',
      scenarioOptions: [
        'Build a clean Notion SOP & Vendor Checklist Hub + an anonymized sample project timeline sheet showing exact coordination skill',
        'Wait 2 years silently',
        'Upload empty certificates only',
        'Claim she worked at a bank she didn’t',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Tangible artifacts demonstrate operational clarity immediately.',
      shortQuestion: 'What 4 elements make a crisp portfolio project summary?',
      shortAnswer: 'The Problem/Goal, What You Built/Did, Tools Used (with visual screenshot), and Concrete Result or Key Learning.',
    },
    externalKeys: ['notion', 'github_docs', 'canva'],
    relatedIds: ['DES09', 'CAR02', 'TECH15'],
  },
  CAR05: {
    id: 'CAR05',
    audience: 'Active job hunters, freshers & returning career women',
    priorKnowledge: 'Helpful after CAR02–CAR04.',
    toolAlternatives: 'Google Sheets Job Tracker, LinkedIn, company Career pages directly.',
    introMeaning:
      'Strategic job searching pairs high-signal referrals and direct outreach to hiring managers alongside targeted portal applications—instead of "Easy Applying" to 150 random listings blindly at midnight.',
    whyMatters:
      'Portals get flooded with hundreds of automated blasts within hours. Reaching out directly to real team leads alongside warm referrals boosts interview conversion rates dramatically.',
    realLifeScenario:
      'Applying online for weeks with zero response and wanting a calm, focused weekly system that actually opens interviews.',
    objectives: [
      'Compare "Spray-and-Pray Easy Apply" vs. targeted referral & direct-outreach pipelines.',
      'Locate real hiring managers and warm alumni/community connections politely.',
      'Apply directly on verified company career sites while tracking applications cleanly in Sheets.',
      'Identify common job-scam red flags immediately to stay safe online.',
    ],
    concepts: [
      {
        title: 'The 60/40 Focused Job Search Split',
        meaning: 'Spend ~40% time submitting sharply tailored direct applications on company sites, and ~60% researching teams, networking warmly, and sending brief 4-line value pitches.',
        howItWorks: 'Apply cleanly on company site → Find the team manager or recruiter on LinkedIn → Send a warm 3-sentence note sharing 1 relevant proof link.',
        example: 'attaching a crisp 2-minute Notion case study link relevant to the team’s current launch.',
        terms: [
          { term: 'Hidden Job Market', definition: 'Roles filled via employee referrals, internal recommendations, and direct pitches before or alongside public boards.' },
          { term: 'Application Tracker', definition: 'Simple spreadsheet tracking Company, Role, Date Applied, Contact Name, Status, and Follow-Up Date.' },
        ],
      },
      {
        title: 'Zero-Tolerance Job Scam Safety Rules',
        meaning: 'Legitimate employers NEVER charge registration fees, ask for bank OTPs, or hire strictly via mysterious Telegram tasks promising instant daily payouts.',
        howItWorks: 'Verify company official domain email, check official LinkedIn company pages, never pay "training deposits" or "laptop security fees" upfront.',
        example: 'Spot fake "Google/Amazon part-time Telegram rating" messages instantly and block.',
        terms: [
          { term: 'Advance-Fee Job Scam', definition: 'Fraudulent job offers demanding upfront cash for registration, software, equipment, or "verification".' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Warm Direct Notes Break Portal Noise',
      example:
        'Sending 10 sharply tailored applications paired with polite 4-line LinkedIn context notes to hiring leads beats hitting "Easy Apply" 100 times.',
    },
    demo: {
      title: 'Build Your Weekly Job Tracker + Direct Outreach Note',
      tools: ['Google Sheets (free)', 'LinkedIn'],
      sampleInput: 'Target list of 5 companies hiring for your role.',
      steps: [
        'Create a clean 6-column Google Sheet: Date | Company | Role | Portal Applied | Warm Contact Note Sent? | 7-Day Follow-Up.',
        'Pick 5 genuinely aligned open roles directly on companies’ verified `/careers` pages.',
        'For each, find 1 potential peer/manager and draft a zero-pressure 3-line message linking your portfolio.',
        'Check every listing carefully against scam red flags.',
      ],
      expectedOutput: 'Organized 5-target pipeline + respectful direct outreach scripts.',
      aiPrompt: 'Write a 65-word respectful LinkedIn note to a Marketing Manager after I just applied on their careers page, mentioning why their recent work resonated and sharing 1 relevant portfolio link without sounding pushy.',
      troubleshooting: 'Don’t treat silence as personal rejection—recruiters are busy; a calm 1-week follow-up frequently bumps your application cleanly to the top.',
    },
    activity: {
      title: 'Anti-Scam Audit & 3-Company Direct Apply',
      objective: 'Build safe, high-signal job hunting habits.',
      scenario: 'This week’s applications.',
      actions: [
        'Set up your 6-column Google Sheet Job Tracker.',
        'Pick 3 real target companies directly via their official careers pages.',
        'Write down 3 job-scam warning signs to share with a friend.',
      ],
      expectedOutput: 'Live Job Tracker + 3 direct researched targets.',
      reflection: 'Why does tracking 8 thoughtful targets feel calmer and more effective than random midnight clicking?',
    },
    mistakes: [
      { mistake: 'Paying any "registration, refundable kit, or training deposit fee" to get hired', why: 'Classic upfront job scam.', fix: 'Walk away immediately—real employers pay *you*.' },
      { mistake: 'Clicking "Easy Apply" 60 times with zero customization or follow-up', why: 'Buried instantly under thousands of generic PDFs.', fix: 'Apply selectively + send polite tailored contact notes.' },
    ],
    takeaways: [
      'Quality over volume: 8 tailored direct applications + warm contact notes beat 80 blind clicks.',
      'Real jobs NEVER charge candidate security deposits, onboarding fees, or WhatsApp-task payments.',
      'Track every lead calmly inside a 6-column Google Sheet with 7-day follow-up reminders.',
    ],
    assignment: {
      title: 'Targeted Job Pipeline Tracker & Referral Kit',
      brief: 'Build your live Job Application Tracker covering 5 verified target companies plus 2 tailored direct-manager outreach templates.',
      deliverable: 'Google Sheet Tracker + 2 Outreach Notes',
      submissionChecklist: ['Verified company official URLs', 'Scam-safe checks applied', 'Warm 3-line outreach drafted'],
    },
    quiz: {
      mcqQuestion: 'A "recruiter" messages you on WhatsApp/Telegram offering a high remote salary if you pay ₹2,500 upfront for "portal verification & kit registration." What is this?',
      mcqOptions: [
        'A completely normal hiring practice',
        'A classic Advance-Fee Job Scam—block and never pay',
        'Standard tax withholding',
        'A shortcut to promotion',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Legitimate employers never charge candidates fees to get hired or verified.',
      tfStatement: 'True or False: Reaching out politely with a 3-sentence context note to a team lead or alumni after applying on the official careers portal helps bypass crowded application noise.',
      tfIsTrue: true,
      tfExplanation: 'Thoughtful concise outreach shows initiative and lets managers spot your proof quickly.',
      scenarioQuestion: 'Meera clicks "1-Click Easy Apply" 90 times every Sunday with zero tailoring and receives zero replies. What adjustment shifts her results?',
      scenarioOptions: [
        'Drop to 8 well-matched applications per week with tailored keywords, direct portal submissions, and polite warm outreach notes',
        'Click Easy Apply 300 times',
        'Stop updating her resume',
        'Pay a random agency for fake referrals',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Focused precision consistently outperforms high-volume generic clicking.',
      shortQuestion: 'Name three red flags of fake job offers online.',
      shortAnswer: 'Requesting upfront deposits/fees, communicating solely on informal messaging apps using personal Gmail addresses, and promising huge pay for zero interview.',
    },
    externalKeys: ['linkedin', 'google_workspace'],
    relatedIds: ['PERS12', 'CAR03', 'CAR06'],
  },
  CAR06: {
    id: 'CAR06',
    audience: 'Candidates scheduled for screening or final interviews',
    priorKnowledge: 'Helpful after CAR02 and PERS13.',
    toolAlternatives: 'Company official About/Blog/Product pages, Google Docs Interview Prep Sheet.',
    introMeaning:
      'An Interview Preparation Framework organizes your pre-call research—mapping the company’s actual product/customers, aligning your top 3 proof stories, and writing sharp closing questions so interviews feel like mutual conversations rather than pop quizzes.',
    whyMatters:
      'Most candidates show up having skimmed only the job title. Doing 30 minutes of structured company research immediately sets you in the top 10% of applicants.',
    realLifeScenario:
      'You just got an email inviting you to an interview on Thursday and want a calm step-by-step prep routine.',
    objectives: [
      'Complete a focused 30-Minute Company & Product Research Checklist before any interview.',
      'Connect your 3 strongest STAR stories directly to the team’s top stated priorities.',
      'Draft 4 thoughtful, high-signal questions to ask interviewers at the end.',
      'Manage tech/logistics cleanly so you start calls calm and 5 minutes early.',
    ],
    concepts: [
      {
        title: 'The 30-Minute Company Research Grid',
        meaning: 'You don’t need a 40-page corporate report—you need 4 concrete insights proving genuine curiosity.',
        howItWorks: 'Check: 1) Who are their customers & how do they make money? 2) What recent product/blog/feature did they launch? 3) What 2 pains does this role solve in 90 days? 4) Who is interviewing you (check LinkedIn)?',
        example: 'Saying "I noticed your recent shift toward mobile self-serve onboarding—how does this coordinator role support those first-week users?"',
        terms: [
          { term: '90-Day Value Lens', definition: 'Thinking ahead about how your skills help the team succeed in its first three months.' },
        ],
      },
      {
        title: 'Smart Questions to Ask the Interviewer',
        meaning: 'Saying "No, I have no questions!" signals low curiosity; asking strategic questions reveals maturity.',
        howItWorks: 'Keep 3 go-to questions handy: Success metric ("What separates someone great from good at 90 days?"), Team rhythm, and Current top bottleneck.',
        example: 'Avoid asking things easily answered on Google in 5 seconds ("What does your company sell?").',
        terms: [
          { term: 'Closing Question', definition: 'Thoughtful candidate question evaluating role clarity, team culture, and 90-day success.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Standing Out Through Specific Curiosity',
      example:
        'Using the product or signing up for the company’s free trial before an interview lets a junior candidate give genuinely thoughtful observations managers remember fondly.',
    },
    demo: {
      title: 'Complete a 1-Page Pre-Interview Battle Card',
      tools: ['Google Docs', 'Company website + LinkedIn'],
      sampleInput: '1 real upcoming or target job interview.',
      steps: [
        'Spend 15 minutes reading the company’s homepage, pricing/product page, and 2 recent LinkedIn posts.',
        'List top 3 role requirements and map 1 STAR story beside each.',
        'Write 3 smart questions to ask at the end.',
        'Test webcam, mic, quiet corner, and water glass the evening prior.',
      ],
      expectedOutput: 'Calm, structured 1-page Cheat Sheet beside your screen.',
      aiPrompt: 'Act as a senior hiring coach. Based on this company website summary [paste] and job description [paste], give me: 1) Likely top 90-day team priorities, 2) 5 sharp interview questions they’ll ask, 3) 3 thoughtful questions I should ask them.',
      troubleshooting: 'Don’t hide stacks of scripts and read monotonically off-screen—use clean large-font 3-word memory triggers on a single clean note.',
    },
    activity: {
      title: 'Run a 30-Minute Company Deep Dive',
      objective: 'Experience confident preparation firsthand.',
      scenario: 'Pick any real company you admire.',
      actions: [
        'Visit their official site + LinkedIn page and try their free product/demo if available.',
        'Write down 2 genuine observations (1 strength you love, 1 curious user question).',
        'Pair those with 2 tailored questions for a hypothetical manager.',
      ],
      expectedOutput: '1-page Company Deep Dive Note.',
      reflection: 'How much calmer does an interview feel when you know what problem the team actually faces?',
    },
    mistakes: [
      { mistake: 'Asking "So what does your company actually do?" inside the interview', why: 'Signals zero baseline effort.', fix: 'Research website & recent news beforehand.' },
      { mistake: 'Saying "No questions, you covered everything!" at the end', why: 'Missed chance to show critical thinking and enthusiasm.', fix: 'Always ask at least 2 prepared questions.' },
    ],
    takeaways: [
      'Thirty minutes of sharp company & product research separates top candidates instantly.',
      'Test the company’s product or read their latest work before speaking with them.',
      'Prepare 3 thoughtful closing questions exploring 90-day expectations and team workflow.',
    ],
    assignment: {
      title: '1-Page Pre-Interview Prep Sheet',
      brief: 'Build a complete 1-page Interview Battle Card for one real target company and role.',
      deliverable: '1-Page Prep Sheet',
      submissionChecklist: ['Company product/users summarized', '3 STAR stories mapped to job priorities', '3 tailored closing questions written'],
    },
    quiz: {
      mcqQuestion: 'Which question at the end of an interview demonstrates strong strategic thinking?',
      mcqOptions: [
        '"When do I get vacation days?" on call #1',
        '"Looking ahead at the first 90 days in this role, what would make you say the hire was a clear success?"',
        '"What products does this company make?"',
        '"No questions, I’m good."',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Asking about 90-day success metrics shows genuine outcome orientation and maturity.',
      tfStatement: 'True or False: Trying out a company’s website, newsletter, or free app before interviewing gives you natural conversation insights.',
      tfIsTrue: true,
      tfExplanation: 'Hands-on familiarity shows sincere interest and sparks thoughtful dialogue.',
      scenarioQuestion: 'A video interview starts in 10 minutes and your browser prompts for an unexpected update. What habit prevents this chaos?',
      scenarioOptions: [
        'Testing meeting link, mic, lighting, and camera at least 2 hours early—and keeping backup phone data ready',
        'Joining 3 minutes late without warning',
        'Using an untested computer at minute zero',
        'Panicking without notifying anyone',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Early tech checks eliminate avoidable adrenaline spikes.',
      shortQuestion: 'List 3 quick places to check during a 30-minute company research sprint.',
      shortAnswer: 'The company’s official homepage/product page, recent official blog or LinkedIn updates, and the interviewer’s LinkedIn profile.',
    },
    externalKeys: ['linkedin', 'google_workspace'],
    relatedIds: ['CAR05', 'CAR07', 'PERS13'],
  },
  CAR07: {
    id: 'CAR07',
    audience: 'Candidates preparing for HR rounds, values interviews & panel calls',
    priorKnowledge: 'Helpful after PERS13 and CAR06.',
    toolAlternatives: 'Google Docs, voice recorder, AI mock interviewer.',
    introMeaning:
      'HR and behavioral interviews evaluate culture fit, resilience, collaboration, self-awareness, and honest communication—usually through open prompts like "Walk me through your background", "Why us?", and tricky behavioral scenarios.',
    whyMatters:
      'Technical skills pass screening; HR alignment often decides final offers or rejections when candidates ramble defensively about past jobs, gaps, or weaknesses.',
    realLifeScenario:
      'Answering "Why did you leave your last job?", "Why this company?", or "Tell me about a difficult teammate" calmly and authentically.',
    objectives: [
      'Deliver a tight 60-second "Walk me through your resume" opener cleanly.',
      'Craft an authentic "Why This Role & Company?" connecting your strengths to their work.',
      'Handle tough questions (career gaps, job switches, mistakes, conflict) without defensiveness.',
      'Practice speaking concise 90-second STAR stories naturally without memorizing scripts.',
    ],
    concepts: [
      {
        title: 'The "No Badmouthing, Forward Pivot" Rule',
        meaning: 'Never complain bitterly about past managers or toxic teams—even if they were awful—because interviewers quietly wonder how you’ll speak about them later.',
        howItWorks: 'Keep transition reasons neutral, truthful, and forward-focused: "I learned a lot supporting X; now I’m excited to step into a team focused deeply on Y."',
        example: 'Explaining a family career break cleanly in 1 calm sentence + immediately highlighting current upskilling projects.',
        terms: [
          { term: 'Forward Pivot', definition: 'Acknowledging a past change or break neutrally in 1 sentence before pointing directly to current readiness.' },
        ],
      },
      {
        title: 'Three Classic HR Traps Solved',
        meaning: '"Greatest weakness", "Why us?", and "Conflict story" test self-awareness, curiosity, and emotional steadiness.',
        howItWorks: 'Weakness = Real edge + active safeguard; Why us = Their specific mission/product + your matching proof; Conflict = SBI listen + collaborative outcome.',
        example: '"Early on I sometimes skipped confirming written timelines—so I built a quick 3-line post-call recap habit that solved misunderstandings."',
        terms: [
          { term: 'Culture-Add Framing', definition: 'Showing how your calm communication and reliability actively strengthen a team.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Confident Gap Framing in HR Screens',
      example:
        'A returning professional practiced a steady 20-second gap statement plus 1 fresh portfolio showcase—turning HR anxiety into immediate warmth.',
    },
    demo: {
      title: 'Practice Top 4 HR Questions Out Loud With Time Limits',
      tools: ['Phone stopwatch', 'Google Docs'],
      sampleInput: '"Walk me through your background" · "Why us?" · "Real mistake/growth area" · "Why the break/switch?"',
      steps: [
        'Write 3 short bullet triggers (never word-for-word paragraphs!) under each of the 4 questions.',
        'Record yourself answering all 4 in under 90 seconds each.',
        'Inspect tone for calm warmth, downward sentence endings, and zero complaints about old workplaces.',
      ],
      expectedOutput: 'Four confident natural HR answers ready for live conversation.',
      aiPrompt: 'Act as a thoughtful HR Manager interviewing me for [Role]. Ask me 4 realistic behavioral & fit questions ONE by ONE, wait for my reply, and highlight any defensiveness or long-winded tangents.',
      troubleshooting: 'Remember: HR interviews reward warmth and coachability just as strongly as technical facts—smile naturally while greeting.',
    },
    activity: {
      title: 'The 90-Second Story Trim',
      objective: 'Stop nervous over-talking in HR screens.',
      scenario: 'Mock interview check.',
      actions: [
        'Answer "Tell me about yourself" on timer right now.',
        'If it ran over 75 seconds, cut school trivia and focus cleanly on Present → 1 Proof → Why This Role.',
        'Record Take 2 comfortably inside 60 seconds.',
      ],
      expectedOutput: 'Sub-60-second opener recorded.',
      reflection: 'Did trimming early history make your recent value stand out immediately?',
    },
    mistakes: [
      { mistake: 'Venting angrily about former bosses or terrible past teammates', why: 'Raises red flags about team conflict instantly.', fix: 'State factual growth motivations cleanly instead.' },
      { mistake: 'Giving robotic 5-minute memorized essays', why: 'Kills natural connection.', fix: 'Speak conversationally from 3–4 bullet triggers.' },
    ],
    takeaways: [
      'Keep "Tell me about yourself" under 60 seconds focusing on Present, Proof, and Fit.',
      'Stay neutral and forward-looking on job transitions or career breaks.',
      'Keep behavioral stories concise (~90 seconds) centered on YOUR actions and results.',
    ],
    assignment: {
      title: '4-Question HR Readiness Card',
      brief: 'Draft bullet outlines + record natural sub-90s spoken answers for Background, Why Us, Real Weakness/Growth System, and Conflict/Challenge.',
      deliverable: 'Bullet Triggers Sheet + Spoken Practice Check',
      submissionChecklist: ['Opener under 60s', 'Zero negative past complaints', 'Authentic growth safeguard shared'],
    },
    quiz: {
      mcqQuestion: 'Which reply handles "Why did you leave your last role?" best in an HR interview?',
      mcqOptions: [
        '"My last manager was awful and disorganized and everyone hated meetings"',
        '"I enjoyed leading customer onboarding there and now I’m excited to grow within a digital product team building tools at larger scale"',
        '"I really don’t know"',
        'Refuse to answer',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Neutral appreciation paired with forward career focus reflects complete professionalism.',
      tfStatement: 'True or False: Confessing a real growth edge along with the concrete system you built to manage it builds trust faster than claiming "My only weakness is working too hard."',
      tfIsTrue: true,
      tfExplanation: 'Authentic self-awareness paired with improvement systems proves genuine coachability.',
      scenarioQuestion: 'Asked "Why do you want to work with us?", Priya replies "Honestly I just need any remote job right now." How should she improve this honestly?',
      scenarioOptions: [
        'Name 1 specific product, mission, or customer problem she admires about *this* company and connect it directly to her strengths',
        'Claim she’s dreamed of them since kindergarten',
        'Stay silent',
        'Repeat "Remote pay is nice"',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Connecting real curiosity about their mission to your skill fit wins HR enthusiasm.',
      shortQuestion: 'How long should "Walk me through your background" usually take at the start of an interview?',
      shortAnswer: 'Roughly 45–60 seconds—covering who you are professionally today, 1–2 highlights, and why this role excites you.',
    },
    externalKeys: ['linkedin', 'google_workspace'],
    relatedIds: ['PERS13', 'CAR06', 'CAR08'],
  },
  CAR08: {
    id: 'CAR08',
    audience: 'Candidates preparing for role-specific case, tech, design, or practical rounds',
    priorKnowledge: 'Helpful after CAR06.',
    toolAlternatives: 'Notebook/whiteboard, Figma/Google Docs/GitHub depending on track.',
    introMeaning:
      'Technical and role-based interviews test how you actually think through domain work live—whether debugging a prototype flow, critiquing a marketing campaign, auditing a spreadsheet formula, or scoping an operations bottleneck.',
    whyMatters:
      'Silently freezing when a question feels unfamiliar costs candidates offers—whereas thinking aloud calmly ("Here’s how I’d break down constraints first...") shows interviewers real senior problem-solving.',
    realLifeScenario:
      'Facing a live design critique, 48-hour practical assignment, coding screen, or operations scenario question.',
    objectives: [
      'Apply the 4-Step Think-Aloud Framework (Clarify → Structure → Execute → Verify) during live tasks.',
      'Ask 2 clarifying constraint questions before jumping into solving any case prompt.',
      'Handle unknown syntax or unfamiliar tools honestly without panicking or bluffing.',
      'Complete realistic take-home practical exercises cleanly without sloppy presentation.',
    ],
    concepts: [
      {
        title: 'Clarify Constraints Before Solving (Think Aloud)',
        meaning: 'Interviewers care far more about how you approach ambiguous problems than instant robotic perfection.',
        howItWorks: 'Step 1: Ask 1–2 clarifying questions ("Who is the main user? Mobile or desktop?"). Step 2: Outline your plan in 3 steps before diving in. Step 3: Solve clearly. Step 4: Check edge cases.',
        example: 'Instead of silently building 3 screens, asking first: "Should this prioritize quick guest booking or returning member tracking?"',
        terms: [
          { term: 'Thinking Aloud', definition: 'Narrating key reasoning steps calmly so interviewers understand *why* you chose each approach.' },
          { term: 'Honest Boundary', definition: 'Admitting neatly "I haven’t used [Tool X] yet, here’s how I solved similar logic in [Tool Y] and how I’d test it."' },
        ],
      },
      {
        title: 'Take-Home Practical Assignments Done Right',
        meaning: 'When given a 48-hour assignment, clean readable assumptions and a 3-bullet summary README elevate average submissions instantly.',
        howItWorks: 'Confirm exact deadline → Keep scope disciplined → Include a crisp 1-paragraph README explaining your assumptions, trade-offs, and next improvements.',
        example: 'Submitting a clean Google Sheet + short assumption note rather than raw unlabeled numbers.',
        terms: [
          { term: 'Assumptions Note', definition: 'Briefly listing constraints or choices made during an assignment so reviewers see strategic clarity.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Honest Recovery Over Bluffing',
      example:
        'When asked about an unfamiliar analytics platform, a candidate replied honestly while cleanly walking through how she solved conversion tracking in Google Analytics—and got hired for clear thinking and integrity.',
    },
    demo: {
      title: 'Practice a 10-Minute Live Think-Aloud Case Breakdown',
      tools: ['Google Docs or paper', 'Timer'],
      sampleInput: 'Role prompt (e.g., "Design a smoother onboarding flow for first-time learners" OR "Fix slow monthly expense reporting").',
      steps: [
        'Spend 90 seconds listing 2 clarifying assumptions ("Assuming mobile-first beginners...").',
        'Outline 3 clean building blocks aloud.',
        'Walk through concrete execution and finish by naming 1 potential risk or edge case.',
      ],
      expectedOutput: 'Calm structured narration showing real product/domain logic.',
      aiPrompt: 'Give me a realistic 15-minute practical role-based scenario question for a junior [Target Role]. Wait for my Clarifying Questions and Step-by-Step Plan before rating my thinking.',
      troubleshooting: 'Never guess wildly or make up fake technical answers when stumped—interviewers spot bluffing instantly and respect "I don’t recall exact syntax from memory, here’s the logic I’d verify..." infinitely more.',
    },
    activity: {
      title: 'Assumptions + Trade-Offs Exercise',
      objective: 'Build calm structured reasoning habits.',
      scenario: 'Simulating a practical hiring task.',
      actions: [
        'Pick 1 mini-problem from your target domain.',
        'Write 2 clarifying assumptions, 3 build steps, and 1 trade-off note.',
        'Practice narrating those 6 points out loud smoothly in under 3 minutes.',
      ],
      expectedOutput: 'Structured reasoning card + spoken 3-minute walkthrough.',
      reflection: 'Why do interviewers love candidates who verify assumptions before diving headfirst?',
    },
    mistakes: [
      { mistake: 'Going completely silent for 6 minutes during live technical tasks', why: 'Interviewers can’t nudge or see your sound logic.', fix: 'Keep brief steady signposting aloud as you think.' },
      { mistake: 'Bluffing confidently when you don’t know a term', why: 'Erodes trust instantaneously.', fix: 'State honestly what you know, bridge from adjacent knowledge, and explain how you verify.' },
    ],
    takeaways: [
      'Clarify → Outline → Execute → Edge-Check works across coding, design, ops, finance, and marketing rounds.',
      'Narrating your reasoning lets interviewers partner with you rather than guess.',
      'Never bluff—honest boundaries + strong logic win lasting respect.',
    ],
    assignment: {
      title: 'Role Case Study & Assumptions Brief',
      brief: 'Solve 1 realistic practical challenge for your target role cleanly, accompanied by a 1-page Assumptions & Trade-Offs README.',
      deliverable: 'Completed Mini Solution + Assumptions Note',
      submissionChecklist: ['2 clarifying assumptions explicit', 'Clear structured steps', '1 edge case or next tweak noted'],
    },
    quiz: {
      mcqQuestion: 'In a live role-based interview, an interviewer gives an open prompt ("Design an inventory tracker for a candle shop"). What should you do in the first 60 seconds?',
      mcqOptions: [
        'Stay completely silent and draw random squares for 10 minutes',
        'Ask 2 smart clarifying questions (e.g., scale of SKUs, mobile vs desktop) and outline your 3-step approach aloud',
        'Ask for an easier question',
        'Guess blindly without clarifying scope',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Clarifying constraints upfront proves disciplined real-world problem solving.',
      tfStatement: 'True or False: Guessing wildly and pretending you know an unfamiliar technical feature is safer than calmly explaining how you’d solve the logic and verify it.',
      tfIsTrue: false,
      tfExplanation: 'Bluffing destroys credibility immediately; grounded honesty paired with logical reasoning shows senior judgment.',
      scenarioQuestion: 'You finish a take-home marketing/tech assignment cleanly. What brief extra file immediately distinguishes top candidates?',
      scenarioOptions: [
        'A crisp 5-line README summarizing your core assumptions, trade-offs, and how you tested it',
        'No notes—just an unexplained zip dump',
        'A 20-page apology',
        'Unrequested animations everywhere',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'A clean README makes reviewers’ jobs effortless and reveals strategic clarity.',
      shortQuestion: 'What are the 4 stages of the live Think-Aloud Interview Framework?',
      shortAnswer: 'Clarify constraints, Structure/Outline your plan, Execute cleanly, and Verify edge cases.',
    },
    externalKeys: ['mdn', 'figma', 'github_docs'],
    relatedIds: ['CAR07', 'CAR09', 'TECH12'],
  },
  CAR09: {
    id: 'CAR09',
    audience: 'Graduates, campus placements, analyst roles & returning professionals',
    priorKnowledge: 'Basic school math and reading comprehension.',
    toolAlternatives: 'Free practice timers, Google Sheets/scratchpad.',
    introMeaning:
      'Aptitude and reasoning assessments measure clear logical deduction, quick numerical ratios (percentages, time/speed, data charts), and pattern recognition under strict clock pressure—common Round 1 filters at major companies.',
    whyMatters:
      'Talented candidates get eliminated in Round 1 screenings simply because they haven’t practiced timed ratio shortcuts or run out of minutes getting stubborn on 1 tricky puzzle.',
    realLifeScenario:
      'Sitting a 30-minute timed online hiring assessment featuring quantitative percentages, logical puzzles, and bar-chart interpretation.',
    objectives: [
      'Master essential mental ratios (percentages, profit/margin, averages, time & work) calmly.',
      'Triage logical deduction and data-interpretation tables cleanly without panic.',
      'Apply the Two-Pass Triage Rule so 1 hard question never steals points from 6 easy ones.',
      'Eliminate careless reading errors in multi-statement logic puzzles.',
    ],
    concepts: [
      {
        title: 'The Two-Pass Triage Rule Under Clocks',
        meaning: 'Almost all timed tests award equal marks per question; getting stubborn for 5 minutes on puzzle #4 costs you easy marks on #15–#20.',
        howItWorks: 'Pass 1: Solve every crystal-clear question under 45 seconds; flag long dense puzzles immediately. Pass 2: Return cleanly to flagged problems with saved buffer time.',
        example: 'Clearing 16 straightforward questions cleanly in 14 minutes leaves 16 relaxed minutes for tricky puzzles.',
        terms: [
          { term: 'Fraction-Percent Shortcuts', definition: 'Memorizing quick anchors (`1/4 = 25%`, `1/5 = 20%`, `1/8 = 12.5%`, `1/6 ≈ 16.67%`) to speed math cleanly.' },
          { term: 'Two-Pass Triage', definition: 'Scanning quick wins first and saving heavy calculation puzzles for Pass 2.' },
        ],
      },
      {
        title: 'Visual Tables & Sketching for Logical Reasoning',
        meaning: 'Trying to solve seating/scheduling logic entirely inside your head causes slip-ups; quick shorthand grids lock certainty.',
        howItWorks: 'Use tiny clean paper boxes (`A _ C D _`) or mini 2-column tables for every ordering or blood-relation puzzle.',
        example: 'Jotting `>` and `=` symbols quickly solves rank puzzles in 20 seconds without guessing.',
        terms: [
          { term: 'Elimination Scanning', definition: 'Ruling out obviously wrong extremes (e.g., answers 10x too large) using quick estimation.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Clearing Round 1 Screening Calmly',
      example:
        'Practicing just 20 minutes daily with a timer + Two-Pass Triage boosts assessment confidence dramatically for campus and analyst roles.',
    },
    demo: {
      title: 'Solve a 5-Question Timed Mini Drill Using Two-Pass Triage',
      tools: ['Paper & pen', 'Phone 5-minute countdown timer'],
      sampleInput: '5 mixed questions (2 fraction percentages, 2 ordering logic checks, 1 data ratio check).',
      steps: [
        'Write down key fraction shortcuts on top corner (`1/8 = 12.5%`, `1/3 = 33.3%`, `1/5 = 20%`).',
        'Set a 5-minute timer: if a question hasn’t clicked within 45 seconds, circle it and move straight to the next.',
        'Use estimation first ("Is answer roughly 20% or 80%?") before heavy multiplications.',
        'Review any flagged item cleanly in the final 90 seconds.',
      ],
      expectedOutput: 'Completed 5-question timed drill with calm accuracy.',
      aiPrompt: 'Generate 6 beginner-friendly timed aptitude & logical reasoning practice questions (2 percentage/ratio, 2 short data table checks, 2 ordering logic puzzles) with clean step-by-step solutions below a spoiler line.',
      troubleshooting: 'Always read the FINAL question line twice! Many mistakes happen when tests ask "Which is NOT true?" or "Find cost AFTER discount" and you solve the first step only.',
    },
    activity: {
      title: 'Error-Pattern Log',
      objective: 'Stop losing marks to silly traps.',
      scenario: 'During test prep.',
      actions: [
        'Complete 6 practice reasoning/math questions on timer.',
        'Classify every mistake honestly: Speed Trap, Formula Gap, or Misread Word ("NOT", units).',
        'Drill your #1 fraction table aloud 3 times.',
      ],
      expectedOutput: 'Error log identifying your fastest point wins.',
      reflection: 'Did skipping a stubborn puzzle after 45 seconds reduce overall test panic?',
    },
    mistakes: [
      { mistake: 'Spending 6 minutes fighting Question #3 until the timer expires', why: 'Ego stubbornness kills scores across the remaining 15 easy items.', fix: 'Force Pass-1 flagging at 45 seconds strictly.' },
      { mistake: 'Solving logic puzzles entirely in mental memory without quick scratch notes', why: 'Working memory drops details under ticking clocks.', fix: 'Sketch tiny tidy grids on paper.' },
    ],
    takeaways: [
      'Two-Pass Triage protects easy scores from stubborn time-sink puzzles.',
      'Quick benchmark fractions (`1/4`, `1/5`, `1/6`, `1/8`) plus rough estimation cut math time in half.',
      'Re-read the exact question target ("least", "NOT", "% increase vs total") before selecting.',
    ],
    assignment: {
      title: 'Aptitude Formula & Triage Practice Log',
      brief: 'Complete a 10-question timed practice set using Pass-1/Pass-2 triage and submit your Error-Pattern review.',
      deliverable: '10-Question Timed Drill + Error Log',
      submissionChecklist: ['45-second skip discipline used', 'Quick sketch grids applied on logic', 'Final question wording verified'],
    },
    quiz: {
      mcqQuestion: 'During a 25-question, 25-minute online assessment, Question 4 turns out to be a messy 6-step puzzle. What should you do after 45 seconds?',
      mcqOptions: [
        'Stare at it for 8 minutes determined not to lose',
        'Flag it cleanly and move ahead to collect fast points on easier questions in Pass 1, returning in Pass 2',
        'Submit blank answers for the rest',
        'Close the browser',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'All questions carry similar points; harvesting quick wins first maximizes total score cleanly.',
      tfStatement: 'True or False: Memorizing key fraction equivalents like `1/8 = 12.5%` and `1/5 = 20%` speeds up business and aptitude math dramatically.',
      tfIsTrue: true,
      tfExplanation: 'Instant fraction mental anchors replace slow long division.',
      scenarioQuestion: 'A product priced ₹800 gets marked up 25%, then discounted 20%. Without guessing, why does it NOT stay ₹800—and wait, what does it actually become?',
      scenarioOptions: [
        '25% of 800 = +200 → ₹1,000; 20% off ₹1,000 = -200 → ₹800 cleanly here, because different base amounts interact asymmetrically (e.g., +20% then -20% drops below start!)',
        'Always random',
        '₹1,200',
        '₹400',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Always compute percentages step-by-step on each new base (`800 * 1.25 = 1000`; `1000 * 0.8 = 800`, whereas `+20%` then `-20%` yields `960 * 0.8 = 768`!).',
      shortQuestion: 'Why should you always check the very last phrase of an aptitude prompt before picking option A–D?',
      shortAnswer: 'To verify exact units, whether it asks for "NOT true", or asks for the final difference rather than an intermediate step.',
    },
    externalKeys: ['google_workspace'],
    relatedIds: ['CAR08', 'CAR10', 'FIN06'],
  },
  CAR10: {
    id: 'CAR10',
    audience: 'Campus placement applicants, MBA/fellowship candidates & team collaborators',
    priorKnowledge: 'Helpful after PERS03 and PERS04.',
    toolAlternatives: 'Cohort study peers, voice notes.',
    introMeaning:
      'Group Discussions (GDs) do NOT reward whoever shouts the loudest; evaluators look for calm clarity, balanced structure, inviting quieter speakers in, and summarizing shared themes constructively.',
    whyMatters:
      'Many capable women stay quiet when loud voices talk over a GD table—losing visibility when simply bridging calmly or synthesizing the room in minute 6 earns instant top evaluator marks.',
    realLifeScenario:
      'Sitting in a 10-person placement Group Discussion or hackathon team brainstorming session.',
    objectives: [
      'Spot the difference between aggressive airtime grabbing and respected collaborative leadership.',
      'Use 3 high-impact GD entry roles (Clean Opener · Data/Perspective Bridge · Graceful Synthesizer).',
      'Enter noisy discussions politely without shouting over peers.',
      'Invite quieter participants gracefully while steering off-track tangents back to topic.',
    ],
    concepts: [
      {
        title: 'Four Quietly Powerful Ways to Shine in Any GD',
        meaning: 'You don’t need to open first or dominate 50% of time—3 sharp 30-second interventions win top marks.',
        howItWorks: '1) Structure Opener ("Let’s look at this across Economic, Practical, and Ethical lenses"); 2) Bridge ("Building on Riya’s point..."); 3) Inclusion ("We haven’t heard from this side yet—what’s your view?"); 4) Calm Summary at the end.',
        example: 'Saying "Building on both points about cost and speed, here’s a practical middle ground..." instantly shines above noisy repetition.',
        terms: [
          { term: 'Bridging Entry', definition: 'Acknowledging a previous speaker by name/idea before smoothly adding a fresh perspective.' },
          { term: 'Synthesizer Role', definition: 'Pulling scattered team ideas together into 2–3 clear shared conclusions near the end.' },
        ],
      },
      {
        title: 'Navigating Fish-Market Interruptions Gracefully',
        meaning: 'When 4 people shout simultaneously, evaluators cringe; staying composed and catching the tiny breath pause wins respect.',
        howItWorks: 'Never point fingers or say "Excuse me I was talking!"—wait half a beat, lean slightly forward with open hand gesture, raise calm clarity slightly, and make 1 punchy point in 20 seconds.',
        example: 'Addressing the group rather than staring solely at the evaluator.',
        terms: [
          { term: 'Fish-Market Trap', definition: 'Chaotic cross-talk where everyone yells simultaneously and evaluators score everyone poorly.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Winning Through Calm Synthesis',
      example:
        'A soft-spoken candidate spoke only 3 times in a loud 12-person GD—opening a clean 3-lens structure, bringing a quiet peer in once, and delivering a crisp 40-second balanced conclusion—clearing the round immediately.',
    },
    demo: {
      title: 'Draft & Practice 3 Versatile GD Entry Lines',
      tools: ['Google Docs', 'Timer'],
      sampleInput: 'GD Topic: "Should AI tools be allowed freely inside college assignments?"',
      steps: [
        'Write a 25-second Balanced Opener defining the key tension neutrally (Benefits vs. Learning Integrity).',
        'Write a 25-second Perspective Bridge adding an overlooked angle (e.g., rural accessibility or verification training).',
        'Write a 35-second Neutral Summary wrapping 2 pros, 1 guardrail, and 1 forward path.',
      ],
      expectedOutput: 'Three crisp sub-40-second GD contributions.',
      aiPrompt: 'Give me 3 balanced viewpoints (Economic, Practical, Ethical) on the Group Discussion topic: "[topic]" plus 2 polite bridging sentences to enter calmly.',
      troubleshooting: 'Don’t stare only at the judge while speaking! Make natural warm eye contact across the group circle—judges watch how teammates respond to you.',
    },
    activity: {
      title: '2-Minute Multi-Lens Topic Sprint',
      objective: 'Think rapidly from 3 balanced angles instead of repeating one shallow claim.',
      scenario: 'Prep drill on any current news or workplace topic.',
      actions: [
        'Pick 1 debate topic (e.g., "4-Day Workweek" or "Remote vs Hybrid").',
        'List 1 Benefit, 1 Hidden Risk, and 1 Practical Middle Solution in 90 seconds.',
        'Speak your 35-second balanced summary aloud.',
      ],
      expectedOutput: 'Balanced 3-angle GD card.',
      reflection: 'Why do balanced perspectives score higher with evaluators than stubborn one-sided arguing?',
    },
    mistakes: [
      { mistake: 'Speaking aggressively over peers or snapping "Let me finish!"', why: 'Signals poor teamwork instantaneously.', fix: 'Pause, bridge respectfully by acknowledging ideas, and share a crisp counter-view.' },
      { mistake: 'Staying completely silent for 12 minutes waiting for a magical quiet pause', why: 'Zero participation leaves evaluators nothing to score.', fix: 'Step into natural breath gaps early with a 25-second structured point.' },
    ],
    takeaways: [
      'GDs evaluate collaboration, clarity, and structure—not shouting volume.',
      'Three sharp 30-second turns (Structure, Bridge/Add New Angle, Summary) outperform noisy dominating.',
      'Eye contact belongs with the group circle, not staring nervously at the judge.',
    ],
    assignment: {
      title: 'GD Entry & 3-Lens Prep Toolkit',
      brief: 'Prepare 5 balanced 3-lens topic outlines plus your go-to Opener, Bridging, Inclusion, and Summary phrases.',
      deliverable: '5 Topic Cards + 4 Entry Scripts',
      submissionChecklist: ['Balanced pro/con/solution angles', 'Respectful bridging lines', 'Sub-40-second summary rehearsed'],
    },
    quiz: {
      mcqQuestion: 'Which behavior typically earns the HIGHEST marks from Group Discussion evaluators?',
      mcqOptions: [
        'Shouting loudest for 8 straight minutes without listening',
        'Offering a clear framework, building respectfully on others’ points, inviting quieter peers, and summarizing shared themes calmly',
        'Staring strictly at the floor silently',
        'Mocking a teammate’s accent or idea',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Evaluators select strong collaborative teammates and calm leaders, never bullies.',
      tfStatement: 'True or False: Repeating the same idea five times in different words helps prove your dominance in a GD.',
      tfIsTrue: false,
      tfExplanation: 'Adding one fresh dimension or structured synthesis moves the room forward clearly.',
      scenarioQuestion: 'Two group members are yelling loudly back and forth for 3 minutes while several peers haven’t spoken once. How can you lead gracefully?',
      scenarioOptions: [
        'Wait for a tiny pause and say calmly: "Both cost and speed points are valid—before deciding, let’s hear quick thoughts from Ananya and Neha on this side."',
        'Start shouting even louder at both',
        'Check your phone bored',
        'Walk out of the room',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Rescuing a stalled room cleanly by bringing quieter voices in demonstrates standout leadership.',
      shortQuestion: 'Where should your eye contact travel while speaking in a Group Discussion?',
      shortAnswer: 'Naturally around the group circle of fellow participants rather than staring solely at the evaluator.',
    },
    externalKeys: ['linkedin'],
    relatedIds: ['PERS03', 'PERS04', 'CAR09'],
  },
  CAR11: {
    id: 'CAR11',
    audience: 'Learners building workplace English fluency, global clarity & written polish',
    priorKnowledge: 'Basic everyday English.',
    toolAlternatives: 'Google Docs, Grammarly (free tier check), voice-readback.',
    introMeaning:
      'Professional English is NOT fancy dictionary vocabulary or outdated British colonial phrasing ("Kindly do the needful, esteemed sir"); it is crisp, modern, clear, polite, everyday wording everyone globally understands in one read.',
    whyMatters:
      'Women from non-English-medium schools often doubt themselves over grammar details while native speakers use simple plain words! Clarity always beats complex words in modern remote workplaces.',
    realLifeScenario:
      'Writing international client emails, documenting product guides, or leading calls comfortably in clear everyday English.',
    objectives: [
      'Replace archaic stiff phrases ("Kindly revert", "Prepone", "Respected Sir") with natural global workplace phrasing.',
      'Master Active Voice and short crisp sentence rhythms (~15–20 words max).',
      'Fix common preposition/tense slips cleanly using read-aloud checks.',
      'Build lasting fluency confidence without shame around accents.',
    ],
    concepts: [
      {
        title: 'Plain Modern English Beats Stiff Complexity',
        meaning: 'Modern teams write warmly and concisely: "Please let me know by Thursday" rather than "Kindly do the needful at your earliest convenience."',
        howItWorks: 'Swap 3 archaic habits today: "Kindly revert" → "Please reply"; "Do the needful" → "Please handle [exact task]"; "Good name?" → "May I ask your name?".',
        example: '"Thank you for sharing the draft—I’ll review and reply by 4 PM today."',
        terms: [
          { term: 'Active Voice', definition: 'Putting the doer clearly upfront ("Priya completed the sheet") instead of vague passive phrasing ("The sheet was completed").' },
          { term: 'Global Plain English', definition: 'Clear, polite modern phrasing easily understood across India, Europe, US, and remote teams.' },
        ],
      },
      {
        title: 'Clarity Over Accent Perfection',
        meaning: 'Every global professional has a regional accent; clear steady pace and enunciated key endings matter 100x more than imitating another country’s accent.',
        howItWorks: 'Slow down slightly on key nouns/numbers, pronounce final `-ed`/`-s` endings gently, and verify unfamiliar technical words cleanly.',
        example: 'Reading 1 short editorial article aloud 5 minutes daily builds natural spoken confidence rapidly.',
        terms: [
          { term: 'Read-Aloud Polish', definition: 'Reading emails out loud once—stumbling while reading means the sentence is too long and needs splitting.' },
        ],
      },
    ],
    table: {
      headers: ['Outdated / Confusing Phrase', 'Modern Global Workplace Alternative'],
      rows: [
        ['"Kindly revert back urgently"', '"Please share your reply by 3 PM today"'],
        ['"Please do the needful"', '"Could you approve the invoice link below?"'],
        ['"Myself Riya from Delhi"', '"I’m Riya, based in Delhi"'],
        ['"Let’s prepone the call"', '"Could we move the call earlier to Tuesday?"'],
      ],
    },
    realWorldCase: {
      label: 'Global Remote Client Trust',
      example:
        'Swapping dated email templates for crisp modern plain English makes international remote clients feel effortlessly clear on every milestone.',
    },
    demo: {
      title: 'Modernize a Stiff Workplace Message in 5 Minutes',
      tools: ['Google Docs', 'Voice readback'],
      sampleInput: '"Respected Sir, Myself Kavya, kindly revert back on the attached file and do the needful asap."',
      steps: [
        'Replace stiff greeting with warm normal name ("Hi Arjun,").',
        'Fix "Myself" → "I’m Kavya."',
        'Replace vague "do the needful / revert" with concrete clear action ("Could you review the attached draft and share edits by Thursday?").',
        'Read aloud slowly once to hear smooth modern cadence.',
      ],
      expectedOutput: 'Warm, confident, globally polished 3-line note.',
      aiPrompt: 'Check this email for outdated idioms, overly stiff phrasing, or minor grammar slips—keep my warm natural tone intact and explain any 2 tiny edits briefly: [paste draft].',
      troubleshooting: 'Don’t over-depend on complex thesaurus swaps! "Start" is clearer than "commence"; "Help" is warmer than "facilitate".',
    },
    activity: {
      title: '5-Minute Read-Aloud Rhythm Drill',
      objective: 'Build natural spoken comfort and catch clunky phrasing.',
      scenario: 'Daily confidence habit.',
      actions: [
        'Pick 2 short paragraphs from a clean editorial post or SheCodesHerWay guide.',
        'Read aloud slowly standing up, focusing on pausing cleanly at periods.',
        'Rewrite 2 archaic email phrases from your own sent folder into crisp modern English.',
      ],
      expectedOutput: '2 modernized sent messages + daily 5-min reading habit.',
      reflection: 'How much easier did reading your own rewritten short sentences aloud feel?',
    },
    mistakes: [
      { mistake: 'Using overly elaborate thesaurus words to try sounding "smart"', why: 'Makes simple points confusing and unnatural.', fix: 'Choose short, precise everyday English words.' },
      { mistake: 'Feeling ashamed of regional Indian or international accents', why: 'Accent reflects fluency across languages—clarity and steady pacing matter, not pretending to sound American/British.', fix: 'Speak warmly at steady calm speed.' },
    ],
    takeaways: [
      'Global business English values clarity, brevity, and warmth—not complex archaic formulas.',
      'Replace "revert back / do the needful / prepone" with exact clear verbs.',
      'Clarity of pace beats accent imitation every single time.',
    ],
    assignment: {
      title: 'Modern Workplace Phrase Upgrade Sheet',
      brief: 'Collect 5 stiff/outdated workplace sentences and write crisp modern active-voice replacements + read-aloud check.',
      deliverable: '5-Pair Phrase Upgrade Sheet',
      submissionChecklist: ['Active voice used cleanly', 'Specific actions replace vague idioms', 'Reads smoothly aloud'],
    },
    quiz: {
      mcqQuestion: 'Which email line communicates clearest in a global remote team?',
      mcqOptions: [
        '"Kindly revert back at your earliest and do the needful."',
        '"Hi Maya — could you review Slide 4 and confirm final edits by Wednesday 2 PM? Thanks!"',
        '"Myself writing regarding the needful work."',
        '"Prepone the requisite deliverable posthaste."',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Simple, warm, exact deadline wording avoids any ambiguity globally.',
      tfStatement: 'True or False: Using complex academic vocabulary inside daily workplace Slack messages makes teams understand you faster.',
      tfIsTrue: false,
      tfExplanation: 'Plain concise English speeds team alignment and avoids misunderstanding.',
      scenarioQuestion: 'A skilled analyst hesitates to speak on global Zoom calls because she worries about her regional accent. What encourages her accurately?',
      scenarioOptions: [
        'Slow down slightly, structure thoughts cleanly, and pause at periods—global teams value crisp clarity far above accent uniformity',
        'Never turn her mic on',
        'Type only 1-word answers forever',
        'Speak twice as fast to finish quickly',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Steady pacing and clear structure make any accent effortlessly easy to follow.',
      shortQuestion: 'Fix the common introduction slip: "Myself Sunita, working in Canva design."',
      shortAnswer: '"Hi, I’m Sunita—I work in Canva and digital content design."',
    },
    externalKeys: ['google_workspace'],
    relatedIds: ['PERS08', 'CAR12', 'FREE11'],
  },
  CAR12: {
    id: 'CAR12',
    audience: 'New hires, interns, hybrid/remote workers & career returners',
    priorKnowledge: 'None required.',
    toolAlternatives: 'Slack/Teams etiquette, shared calendar habits.',
    introMeaning:
      'Workplace etiquette and professional ethics cover the unwritten norms of reliable teamwork: async calendar hygiene, owning errors transparently, safeguarding confidential company data, and collaborating respectfully across cultures and time zones.',
    whyMatters:
      'Being technically brilliant cannot save a reputation damaged by silent missed deadlines, sharing private client files carelessly, or gossiping in team channels.',
    realLifeScenario:
      'Starting your first hybrid/remote job and navigating calendars, Slack threads, confidential docs, and constructive team disagreements smoothly.',
    objectives: [
      'Apply healthy async & calendar hygiene (RSVPs, quiet-hours respect, camera norms).',
      'Handle mistakes openly with repair plans rather than cover-ups.',
      'Maintain strict confidentiality, copyright respect, and zero workplace gossip.',
      'Navigate hybrid inclusion fairly so remote teammates aren’t left out of decisions.',
    ],
    concepts: [
      {
        title: 'Digital & Calendar Reliability Signals',
        meaning: 'In remote teams, small predictable habits broadcast trustworthiness.',
        howItWorks: 'Accept/Decline calendar invites properly, update Slack status when offline, reply inside existing message threads rather than cluttering main channels, and show up on time.',
        example: 'Dropping a crisp 2-line "Heads up: stepped out for doctor 2–3 PM, back online by 3:15 PM" builds massive team ease.',
        terms: [
          { term: 'Thread Etiquette', definition: 'Keeping replies neatly nested under original Slack/Teams messages rather than scattering noise.' },
          { term: 'Confidentiality Hygiene', definition: 'Keeping client files, salary data, and private product plans inside approved company folders—never personal USBs or public chats.' },
        ],
      },
      {
        title: 'Ethical Integrity Under Deadline Pressure',
        meaning: 'Never fake numbers, steal unlicensed assets, or blame juniors privately when things go wrong.',
        howItWorks: 'Flag errors immediately ("I spotted a formula error in tab 2—here is the corrected figure and a check preventing repeats"), credit contributors generously, and treat every role level respectfully.',
        example: 'Crediting an intern openly in front of directors builds huge ethical leadership karma.',
        terms: [
          { term: 'Psychological Safety', definition: 'Team trust where people feel safe flagging real risks early without fear of humiliation.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Trust Through Transparency',
      example:
        'When a junior hire caught her own accidental error on a live newsletter link within 10 minutes, notified her manager immediately with the corrected link ready, she earned deeper trust than before.',
    },
    demo: {
      title: 'Run a 5-Point Hybrid Onboarding Etiquette Audit',
      tools: ['Google Calendar / Slack checklist'],
      sampleInput: 'Day 1–14 inside a new remote/hybrid organization.',
      steps: [
        'Verify clear profile photo & pronunciation note in team chat.',
        'Respond to every calendar invite (`Yes`, `No`, or `Proposed New Time`).',
        'Check where approved files live (never download sensitive client sheets onto shared home computers).',
        'Practice drafting one transparent early risk flag ("Caught X early—fixing by Y").',
      ],
      expectedOutput: 'Zero awkward unwritten-norm missteps during probation.',
      aiPrompt: 'List 6 polite, thoughtful remote workplace habits for a first-time hybrid intern covering calendar RSVPs, async Slack threads, camera etiquette, and crediting teammates.',
      troubleshooting: 'Uncertain about a norm ("Cameras on or off? Smart casual or formal?")? Ask politely on Day 1: "Quick question so I follow team norms smoothly—do folks usually keep cameras on during stand-ups?"',
    },
    activity: {
      title: 'Spot & Upgrade One Etiquette Slip',
      objective: 'Build awareness of subtle professional trust signals.',
      scenario: 'Common team friction points.',
      actions: [
        'Notice 2 tiny friction habits (ignoring calendar invites, gossiping on private DMs, forwarding raw private screenshots).',
        'Write the clean ethical alternative for each.',
      ],
      expectedOutput: 'Personal Workplace Ethics Reminder Card.',
      reflection: 'Why does giving explicit public credit to quieter teammates make you look MORE confident, never smaller?',
    },
    mistakes: [
      { mistake: 'Taking screenshots of confidential company chats or client data to save privately', why: 'Severe security & ethics violation.', fix: 'Keep all proprietary material strictly inside approved team workspaces.' },
      { mistake: 'Hiding an honest mistake hoping nobody notices', why: 'Always surfaces worse later.', fix: 'Own it calmly within minutes alongside a clear fix.' },
    ],
    takeaways: [
      'Predictable calendar/thread communication creates effortless trust in remote teams.',
      'Own mistakes fast with solutions; credit teammates generously in public.',
      'Guard confidential client/company files with zero compromise.',
    ],
    assignment: {
      title: 'Hybrid Workplace Etiquette & Ethics Playbook',
      brief: 'Document your 8-point Day-One Reliability & Confidentiality Standard plus 2 sample transparent error-ownership updates.',
      deliverable: '8-Point Playbook Sheet',
      submissionChecklist: ['Calendar & async thread rules included', 'Data confidentiality guardrail included', 'Honest error recovery script drafted'],
    },
    quiz: {
      mcqQuestion: 'You spot an error inside a report you submitted 2 hours ago before the client meeting tomorrow. What shows highest professional ethics?',
      mcqOptions: [
        'Stay silent hoping nobody checks tab 3',
        'Notify your manager immediately, attach the fixed sheet, and briefly note how you’ll double-check next time',
        'Blame Excel automatically',
        'Call in sick tomorrow',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Immediate transparent correction minimizes damage and strengthens long-term credibility.',
      tfStatement: 'True or False: Uploading proprietary company customer spreadsheets into an unapproved personal AI account is fine as long as deadlines are tight.',
      tfIsTrue: false,
      tfExplanation: 'Confidential data must stay strictly inside company-approved secure tools.',
      scenarioQuestion: 'During a hybrid call, two teammates in the office conference room keep chatting quietly off-mic while 3 remote team members struggle to hear. What is respectful?',
      scenarioOptions: [
        'Politely bridge: "Could we pull the mic closer or recap that key decision for folks on Zoom?"',
        'Hang up silently',
        'Make sarcastic jokes later',
        'Ignore remote teammates completely',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Inclusive facilitation ensures hybrid teammates stay equally heard.',
      shortQuestion: 'Why does replying inside Slack/Teams threads instead of posting new top-level messages help busy teams?',
      shortAnswer: 'Threads keep related context organized cleanly without flooding everyone’s notifications.',
    },
    externalKeys: ['google_workspace', 'notion'],
    relatedIds: ['PERS07', 'PERS17', 'CAR15'],
  },
  CAR13: {
    id: 'CAR13',
    audience: 'Candidates holding job offers or preparing for annual performance reviews',
    priorKnowledge: 'Helpful after PERS14 and CAR06.',
    toolAlternatives: 'Google Sheets Offer Comparison Matrix.',
    introMeaning:
      'Evaluating job offers goes beyond comparing gross CTC numbers blindly—it inspects base take-home cash, variable bonuses, healthcare/insurance, remote flexibility, learning growth, and negotiating respectfully without risking good offers.',
    whyMatters:
      'Inflated "CTC" packages sometimes hide high deductions, zero mentorship, or toxic expectations, while calm 24-hour negotiation can improve base pay, joining flexibility, or skill stipends peacefully.',
    realLifeScenario:
      'You received a written offer letter and want to verify real monthly take-home pay plus decide whether and how to counter politely.',
    objectives: [
      'Break down Cost-to-Company (CTC) vs. real monthly In-Hand pay, bonuses, and ESOPs.',
      'Score competing offers or paths using a weighted Total-Value Matrix (Pay + Growth + Life Fit).',
      'Write a gracious 48-hour counter-offer email rooted in market data and excitement.',
      'Spot red flags inside offer letters (unfair bond clauses, missing notice terms, verbal-only promises).',
    ],
    concepts: [
      {
        title: 'Decoding CTC vs. Real Monthly Take-Home & Benefits',
        meaning: 'A headline ₹8L CTC might carry heavy contingent "variable performance pay" or employer contributions—making monthly take-home much smaller than expected.',
        howItWorks: 'Always request a full salary breakup sheet before accepting: Fixed Base, Provident Fund/Taxes, Contingent Bonus rules, Health Insurance coverage, Leave Policy, Notice Period.',
        example: 'Comparing Offer A (higher fixed cash + remote learning stipend) vs Offer B (higher paper CTC locked in 30% hard-to-reach sales bonus).',
        terms: [
          { term: 'Fixed Base Pay', definition: 'Guaranteed monthly salary before variable bonuses or stock options.' },
          { term: 'Written Confirmation Rule', definition: 'Never count verbal promises ("We’ll bump it in 3 months!") unless explicitly written inside the offer letter.' },
        ],
      },
      {
        title: 'Negotiating Warmly Without Burning Bridges',
        meaning: 'A respectful researched counter almost never causes an authentic company to rescind an offer—if they panic over polite conversation, check their culture!',
        howItWorks: 'Ask warmly for 48 hours → Express genuine excitement → Anchor 1–2 concrete reasons + clear target → Offer flexible options (Base OR Joining Bonus OR 6-month review).',
        example: '"Thank you for sharing the written breakup—given my shipped prototypes in [X], would there be flexibility to bring fixed base closer to [Target]?"',
        terms: [
          { term: 'Total Compensation', definition: 'The full package: Fixed Base, Insurance, Paid Leave, Stipends, Flexibility, and Learning Exposure.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Evaluating Package + Growth Realistically',
      example:
        'Using an Offer Comparison Sheet prevented a junior builder from picking a higher headline CTC requiring 4-hour daily commutes + unpaid weekend bonds over a balanced hybrid offer with strong mentorship.',
    },
    demo: {
      title: 'Build a 5-Factor Offer Evaluation & Breakup Sheet',
      tools: ['Google Sheets'],
      sampleInput: 'Hypothetical or real written offer letter.',
      steps: [
        'Separate Fixed Annual Base vs. Variable Bonus vs. Non-Cash Benefits cleanly.',
        'Check Notice Period, Probation length, Overtime/Weekend rules, and any training Bond clauses.',
        'Score 1–5 across: Monthly Cash Comfort, Mentorship/Manager Vibe, Skill Growth, Flexibility, Commute Cost.',
        'Draft a polite 5-line clarification/counter note asking respectfully for improved base or written 6-month review.',
      ],
      expectedOutput: 'Objective breakdown sheet protecting financial and personal peace.',
      aiPrompt: 'Act as a fair career advisor. Help me compare these two job offers across fixed cash, commute cost, learning growth, and contract risks without guessing missing laws: [paste anonymous details].',
      troubleshooting: 'Read notice periods and non-compete/bond clauses carefully! If any clause restricts leaving or demands cash penalties for resigning early, clarify carefully before signing.',
    },
    activity: {
      title: 'Verbal-to-Written Verification Check',
      objective: 'Protect yourself from forgotten recruiter promises.',
      scenario: 'Offer letter review.',
      actions: [
        'List 3 critical things that MUST appear in writing (Base Pay, Hybrid/Remote clause if promised, Start Date/Role Title).',
        'Practice drafting a super polite 2-line request asking HR to reflect an agreed remote day inside the written addendum.',
      ],
      expectedOutput: 'Offer verification checklist + polite addendum email.',
      reflection: 'Why does polite written clarification protect both you and future HR managers?',
    },
    mistakes: [
      { mistake: 'Comparing jobs strictly by total headline CTC without inspecting fixed base & commute expense', why: 'High commute costs and unachievable bonuses erase paper raises.', fix: 'Calculate true Net Take-Home minus commute costs.' },
      { mistake: 'Relying on spoken "We’ll revise pay at 3 months" promises omitted from writing', why: 'Managers change roles and verbal promises evaporate.', fix: 'Request explicit written review terms neatly before signing.' },
    ],
    takeaways: [
      'Inspect Fixed Base, variable rules, commute costs, and bond/notice clauses before signing.',
      'Polite, enthusiastic, data-backed counters are normal professional conversation.',
      'Anything promised verbally ("hybrid Fridays", "6-month salary review") belongs cleanly in writing.',
    ],
    assignment: {
      title: 'Offer Comparison & Counter-Email Checklist',
      brief: 'Create your reusable Google Sheets Offer Breakup Calculator + 1 polished counter/clarification email draft.',
      deliverable: 'Offer Breakup Sheet + Counter Email Template',
      submissionChecklist: ['Fixed vs Variable split', 'Contract risks checked (bonds/notice)', 'Gracious counter draft ready'],
    },
    quiz: {
      mcqQuestion: 'Which compensation detail matters MOST when estimating dependable monthly bills and savings?',
      mcqOptions: [
        'Inflated paper bonus projections',
        'Guaranteed Fixed Monthly Base take-home pay minus commuting costs',
        'Office snack budget',
        'Verbal rumors of huge raises',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Fixed cash flow pays bills reliably regardless of discretionary bonus cycles.',
      tfStatement: 'True or False: If a hiring manager verbally promises a hybrid remote schedule, it is polite and wise to ask for it to be included clearly in the written offer letter.',
      tfIsTrue: true,
      tfExplanation: 'Written records protect alignment cleanly even if leadership changes months later.',
      scenarioQuestion: 'Offer A pays ₹50,000 more per year on paper, but adds 3 hours daily exhausting travel costing ₹4,500/month and zero mentorship, while Offer B is hybrid with a strong supportive manager. Which lens helps decide wisely?',
      scenarioOptions: [
        'Calculate net hourly pay (including commute time/cost) and weigh 12-month skill compounding',
        'Pick strictly the biggest headline integer without calculating travel costs',
        'Flip a coin',
        'Reject both without checking',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Evaluating net time, travel cash cost, and mentorship growth exposes true value immediately.',
      shortQuestion: 'Name two contract clauses in an offer letter you should read extra carefully before signing.',
      shortAnswer: 'Notice period duration / exit terms and any financial training bond or restrictive non-compete clauses.',
    },
    externalKeys: ['linkedin', 'google_workspace'],
    relatedIds: ['PERS14', 'CAR07', 'FIN02'],
  },
  CAR14: {
    id: 'CAR14',
    audience: 'Women returning to paid work after parenting, caregiving, health, or relocation breaks',
    priorKnowledge: 'Helpful after PERS02, CAR02, and CAR03.',
    toolAlternatives: 'LinkedIn, returnship programs, Google Docs.',
    introMeaning:
      'Return-to-work preparation helps women re-enter organizations with dignity and practical readiness—reframing real life management skills, closing modern AI/tool gaps cleanly in 60 days, and addressing career gaps openly without apology.',
    whyMatters:
      'Too many brilliant women apologize endlessly for 2-to-8 year caregiving pauses or accept roles far below capability because technology evolved while they were away. Modern tools can be picked up cleanly in weeks; maturity and resilience last forever.',
    realLifeScenario:
      'Returning after 4 years raising children or caring for family and feeling intimidated by LinkedIn headlines, AI buzzwords, and fresh graduates.',
    objectives: [
      'Translate caregiving, volunteering, and household leadership honestly into genuine operational strengths.',
      'Write a calm 2-sentence Career Break Explanation for resumes, LinkedIn, and interviews.',
      'Close 1–2 modern digital/AI tool gaps visibly with fresh dated portfolio projects.',
      'Target returnships, remote-friendly teams, and flexible companies actively welcoming returners.',
    ],
    concepts: [
      {
        title: 'Reframing the Gap Without Over-Apologizing',
        meaning: 'A planned pause for family, health, or relocation is a normal human chapter—not a guilty secret to hide.',
        howItWorks: 'State the reason neutrally in 1 phrase → Pivot immediately to current readiness and fresh proof: "Took a planned family sabbatical (2022–2025) while completing practical AI & Canva projects; now fully available and excited to contribute in Operations."',
        example: 'LinkedIn even supports a dedicated "Career Break" experience entry cleanly!',
        terms: [
          { term: 'Returnship', definition: 'Structured paid internship/re-entry cohort designed specifically for professionals returning after a 2+ year break.' },
          { term: 'Fresh Timestamp Proof', definition: 'Adding dated 2026 mini-projects at the top of a resume so employers see current capability right away.' },
        ],
      },
      {
        title: 'Closing the "Tools Changed" Fear in 30 Days',
        meaning: 'Core thinking, writing, organization, and empathy didn’t vanish—only interfaces updated. Building 2 fresh projects proves current speed fast.',
        howItWorks: 'Pick 2 Academy mini-projects (e.g., an AI Workflow + clean Google Sheets/Canva asset) and date them `2026` near the top of your CV under `Recent Projects`.',
        example: 'Showing a live deployed micro-tool or modern ATS template cancels "out-of-touch" worries instantaneously.',
        terms: [
          { term: 'Functional-Chronological Hybrid', definition: 'Highlighting fresh recent projects and core skills right above older pre-break roles.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Confident Re-Entry Through Fresh Proof',
      example:
        'Using the SheCodesHerWay guide and building 2 dated modern portfolio artifacts turned a 5-year gap from an insecurity into a crisp strength story during returnship screens.',
    },
    demo: {
      title: 'Draft Your 20-Second Break Statement + Fresh Project Highlight',
      tools: ['Google Docs', 'LinkedIn Career Break feature'],
      sampleInput: '4-year career pause after prior work in marketing/admin.',
      steps: [
        'Write 1 calm neutral sentence naming your break season without shame or excessive private detail.',
        'Write 1 energized sentence naming 2 fresh current projects you completed this quarter.',
        'Place `Recent Projects (2026)` cleanly near the top half of your resume before older roles.',
        'Speak your 20-second statement calmly in a voice memo.',
      ],
      expectedOutput: 'Poised, warm break narrative + refreshed resume hierarchy.',
      aiPrompt: 'Help me craft a calm, dignified 2-sentence explanation for a [X]-year family career break to use on my resume and HR interviews, pivoting straight into my fresh 2026 projects in [skill area].',
      troubleshooting: 'Don’t volunteer sensitive family stress or apologize repeatedly ("Sorry I’m old and rusty!")—recruiters mirror *your* self-perception.',
    },
    activity: {
      title: 'Spot 3 Returner Advantages + 1 Fresh Project',
      objective: 'Rebuild calm self-belief before applying.',
      scenario: 'Preparing re-entry.',
      actions: [
        'Write 3 real strengths matured during your break (calm crisis prioritization, budget discipline, empathetic negotiation).',
        'Pick 1 Academy mini-project you will finish and date `2026` on your CV within 14 days.',
        'Search 3 organizations offering paid women returnship programs.',
      ],
      expectedOutput: '3 strengths + 1 committed 2026 project + 3 returnship leads.',
      reflection: 'Read Knowledge Hub’s "Returning to Work After a Career Break" article—which mindset reframe clicked deepest?',
    },
    mistakes: [
      { mistake: 'Apologizing timidly or claiming "I forgot everything and I’m behind kids half my age"', why: 'Convinces interviewers to under-level you.', fix: 'Lead with calm maturity plus 2 visible current skills.' },
      { mistake: 'Leaving old 2018 tools as your most recent CV items with nothing dated 2025/2026', why: 'Signals stagnation unfairly.', fix: 'Ship and date 2 fresh modern projects right away.' },
    ],
    takeaways: [
      'A career break is a life chapter, not an apology—frame it neutrally in 1 sentence and pivot forward.',
      'Dating 2 fresh modern projects prominently proves current digital agility instantaneously.',
      'Explore dedicated Women Returnship cohorts alongside supportive remote-friendly teams.',
    ],
    assignment: {
      title: 'Career Re-Entry Kit (Break Script + Hybrid CV)',
      brief: 'Draft your 20-second spoken Break Script, add a Recent Projects (`2026`) section to your resume, and log 3 returnship or target leads.',
      deliverable: 'Updated Hybrid Resume + Break Script + 3 Target Leads',
      submissionChecklist: ['Neutral confident break phrasing', 'Recent dated proof placed prominently', 'No self-diminishing apologies'],
    },
    quiz: {
      mcqQuestion: 'How should a woman returning after a 4-year caregiving break handle updating her resume?',
      mcqOptions: [
        'Hide the dates or apologize for 2 whole paragraphs',
        'Note the sabbatical cleanly, highlight 2 fresh dated 2026 skills/projects prominently at the top, and connect prior transferable impact',
        'Accept only unpaid forever without skills',
        'Delete all prior education',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Pairing neutral transparency with visible fresh projects proves both maturity and current readiness.',
      tfStatement: 'True or False: Dedicated Returnship programs offer structured onboarding, upskilling, and pathways back into mid-level roles for professionals returning from breaks.',
      tfIsTrue: true,
      tfExplanation: 'Many progressive tech, finance, and creative organizations run structured paid returnships.',
      scenarioQuestion: 'An interviewer asks: "What have you been doing over the last 3 years?" What tone works strongest?',
      scenarioOptions: [
        '"I stepped back to manage family responsibilities, stayed curious by building two recent AI and design projects you can see on my portfolio, and I’m excited to bring that steady focus full-time now."',
        '"Nothing useful, I’m super nervous I forgot how computers work."',
        '"That’s none of your business!"',
        'Talk for 12 minutes about private medical drama',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Calm ownership + fresh proof earns instant respect.',
      shortQuestion: 'Why does adding a `Recent Projects (2026)` section near the top help returning professionals pass initial CV screens?',
      shortAnswer: 'It gives recruiters immediate visible evidence of current tool fluency right before they read pre-break career history.',
    },
    externalKeys: ['linkedin', 'google_workspace'],
    relatedIds: ['PERS02', 'CAR02', 'CAR04'],
  },
  CAR15: {
    id: 'CAR15',
    audience: 'Interns, fresh hires & first-90-day cohort graduates',
    priorKnowledge: 'Helpful alongside CAR12.',
    toolAlternatives: 'Notion/Docs Brag Document & 30-60-90 Plan.',
    introMeaning:
      'Internship & First-90-Days Success turns anxious new starters into prized hires—using a clear 30-60-90 learning cadence, asking smart bundled questions instead of constant interrupts, and keeping a weekly Impact Log.',
    whyMatters:
      'Many internships fail to convert into full-time offers simply because interns wait passively for instructions or disappear in silence without documenting contributions.',
    realLifeScenario:
      'Starting your first internship or remote job next Monday and wanting a clear playbook to earn an enthusiastic full-time recommendation.',
    objectives: [
      'Execute a structured 30-60-90 Onboarding Plan (Learn → Contribute → Own).',
      'Ask high-signal "Tried X & Y, Suspect Z" questions that save mentors’ time.',
      'Maintain a weekly Brag / Impact Document logging every task, metric, and praise.',
      'Request a thoughtful mid-point check-in ensuring zero end-of-internship surprises.',
    ],
    concepts: [
      {
        title: 'The 30-60-90 Rhythm (Listen · Ship · Own)',
        meaning: 'Days 1–30 focus on listening, reading existing docs, and shipping tiny wins; Days 31–60 on steady independent execution; Days 61–90 on spotting 1 small improvement nobody asked for.',
        howItWorks: 'Schedule a 15-minute alignment chat with your manager in Week 1: "What are the top 2 things I should master in Month 1?"',
        example: 'Cleaning up a confusing onboarding glossary after experiencing it fresh on Week 2.',
        terms: [
          { term: 'Brag Document', definition: 'A private weekly log noting finished tasks, solved problems, metrics, and positive feedback—fuel for performance reviews & future CVs.' },
          { term: '15-Minute Rule', definition: 'Try solving a blocker thoughtfully for 15–20 minutes, note what you tried, then ask cleanly before wasting half a day stuck.' },
        ],
      },
      {
        title: 'Asking Smart Manager Questions (Bundled & Solution-Checked)',
        meaning: 'Managers love engaged learners and dislike two extremes: pinging every 4 minutes OR struggling silently for 3 days.',
        howItWorks: 'Bundle 3 non-urgent questions cleanly into 1 message/sync; write "I checked Docs X and tried Y—between Option A and B, which aligns best?"',
        example: 'Turning messy pings into sharp 5-minute mentorship breakthroughs.',
        terms: [
          { term: 'Mid-Point Feedback Check', definition: 'Asking halfway through an internship: "What 1 habit would take my work from good to standout in the second half?"' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Converting Internships Into Offers',
      example:
        'Using the SheCodesHerWay Brag Document + a helpful Week-6 check-in turns uncertain internships into strong return offers and glowing LinkedIn recommendations.',
    },
    demo: {
      title: 'Set Up Your 30-60-90 Onboarding & Weekly Brag Doc',
      tools: ['Google Docs or Notion'],
      sampleInput: 'Upcoming internship or first 90 days in a role.',
      steps: [
        'Create 3 headings: First 30 Days (Learn & Ship Tiny), Days 31–60 (Own Core Tasks), Days 61–90 (Improve 1 Process).',
        'Write 3 smart Day-1 manager alignment questions.',
        'Create a simple 4-column Weekly Brag Table: Week | Completed Output | Blocker Overcome | Feedback Earned.',
      ],
      expectedOutput: 'Complete First-90-Days system ready to launch on Monday.',
      aiPrompt: 'Draft 5 thoughtful Week-1 alignment questions an intern should ask their new manager to clarify expectations, communication channels, and early wins without sounding overwhelming.',
      troubleshooting: 'Ask before Friday Week 1 how your manager prefers status updates (daily Slack thread vs Friday 5-bullet email)—aligning to their rhythm makes life effortless.',
    },
    activity: {
      title: 'Practice the "What I Tried" Question Upgrade',
      objective: 'Ask senior teammates sharper, time-respecting questions.',
      scenario: 'Stuck on a spreadsheet formula, design alignment, or broken code link.',
      actions: [
        'Rewrite `"Help this is broken"` into: Goal + What I Tried + Specific Question.',
        'Start a personal Brag Log today recording 2 things you finished this week in Academy!',
      ],
      expectedOutput: '1 sharp question template + live Brag Document started.',
      reflection: 'Why do mentors enjoy answering "I tested A and B—here’s where it breaks" far more than "It doesn’t work"?',
    },
    mistakes: [
      { mistake: 'Struggling silently for 3 days out of fear of looking "dumb"', why: 'Delays projects massively when a 2-minute hint unblocks everything.', fix: 'Use the 20-Minute Stuck Rule—try thoughtfully, then ask cleanly.' },
      { mistake: 'Forgetting all accomplishments by the final week when updating your CV', why: 'Memories fade fast across 12 busy weeks.', fix: 'Spend 5 minutes every Friday logging wins inside your Brag Doc.' },
    ],
    takeaways: [
      'Align expectations in Week 1, bundle non-urgent questions, and document every win Fridays.',
      'Follow the 20-Minute Stuck Rule: test calmly first, then ask cleanly showing what you tried.',
      'Ask for candid mid-point feedback while you still have weeks to act on it.',
    ],
    assignment: {
      title: 'First-90-Days Onboarding & Brag Doc Template',
      brief: 'Create your personalized 30-60-90 checklist + Week-1 Alignment Questions + Brag Document starter sheet.',
      deliverable: '30-60-90 Checklist & Brag Template',
      submissionChecklist: ['Week-1 alignment prompts ready', '20-min question protocol clear', 'Friday Brag table set up'],
    },
    quiz: {
      mcqQuestion: 'Which Slack question from a new intern saves a busy senior teammate the most time?',
      mcqOptions: [
        '"Nothing works, fix please"',
        '"Hey! Trying to export the mobile menu—I checked the layout doc and verified padding in Figma, but text still wraps at 360px. Should I shorten the label or drop size 2px?"',
        '"Call me right now"',
        'Saying nothing for 4 days',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Showing exact context, checks already done, and 2 concise options lets mentors unblock you in 20 seconds.',
      tfStatement: 'True or False: Keeping a private Friday Brag Document helps both performance reviews and accurate future resume bullets.',
      tfIsTrue: true,
      tfExplanation: 'Recording real wins weekly prevents forgetting valuable numbers and impacts months later.',
      scenarioQuestion: 'At Week 5 of a 10-week internship, you want to maximize chances of a return offer. What smart step helps most?',
      scenarioOptions: [
        'Schedule a 15-minute mid-point check-in asking what 1 habit or skill would elevate your final 5 weeks',
        'Wait silently until final day goodbye',
        'Skip stand-ups to read blogs',
        'Ask for a raise on Day 3',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Mid-point feedback shows hunger to grow and gives you time to demonstrate visible improvement.',
      shortQuestion: 'What is the "20-Minute Stuck Rule"?',
      shortAnswer: 'Try troubleshooting calmly on your own for 15–20 minutes, record what you tested, and then ask a concise question before losing half a day.',
    },
    externalKeys: ['notion', 'linkedin', 'google_workspace'],
    relatedIds: ['PERS17', 'CAR12', 'PERS15'],
  },
};
