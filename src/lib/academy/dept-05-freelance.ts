import { TopicBlueprint } from './blueprint-types';

export const DEPT_05_BLUEPRINTS: Record<string, TopicBlueprint> = {
  FREE01: {
    id: 'FREE01',
    audience: 'Students, stay-at-home mothers, career switchers & aspiring independent earners',
    priorKnowledge: 'None required—written for complete first-timers.',
    toolAlternatives: 'Google Docs, Gmail, Canva/Google Workspace.',
    introMeaning:
      'Freelancing means operating as a nimble micro-business selling specific outcomes (design kits, landing pages, writing, automation, VA ops) directly to clients—on flexible timelines instead of fixed single-employer employment.',
    whyMatters:
      'Freelancing unlocks location independence, flexible schedules around caregiving or study, global currency earning potential, and real commercial skills before or alongside startups.',
    realLifeScenario:
      'Wanting legitimate flexible income from your laptop without quitting responsibilities—starting cleanly with 1 starter service.',
    objectives: [
      'Understand how independent freelancing differs operationally from salaried jobs.',
      'Identify the 3 common freelance starter pillars (Delivery Skill, Client Trust, Clear Scope).',
      'Spot unrealistic overnight-income myths vs. realistic 60-day first-client timelines.',
      'Set up your basic Freelancer Starter Workspace in 30 minutes.',
    ],
    concepts: [
      {
        title: 'Freelancers Sell Outcomes, Not Random Hours',
        meaning: 'Clients hire freelancers to solve one concrete headache reliably ("Design my 8-slide deck", "Clean up my product copy") rather than babysit another employee.',
        howItWorks: 'Frame every offer around a neat deliverable + clear timeline + obvious business benefit.',
        example: '"I build mobile-ready Canva social launch kits for boutique founders in 5 days" outperforms "I am a hard-working designer."',
        terms: [
          { term: 'Productized Service', definition: 'A fixed-scope, clear-priced freelance offer (e.g., 5-page Notion Hub or 10-post Starter Pack).' },
          { term: 'Retainer', definition: 'Ongoing monthly recurring freelance work providing steadier income.' },
        ],
      },
      {
        title: 'Treating Yourself Like a Small Business From Client #1',
        meaning: 'Even earning ₹5,000 on project one deserves clean written scope, professional invoices, and reliable communication.',
        howItWorks: 'Use simple written scope agreements, 50% upfront milestone deposits for new clients, and separate cash logs.',
        example: 'Sending a crisp 1-page Scope Confirmation before touching Canva or code.',
        terms: [
          { term: 'Milestone Deposit', definition: 'A 40%–50% advance payment protecting your hours before starting client work.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Starting Small With Local & Boutique Leads',
      example:
        'Instead of waiting months on crowded global bid sites, a beginner helped 2 local women-owned bakeries build clean Instagram launch packs and WhatsApp catalogs—turning both into ongoing monthly referrals.',
    },
    demo: {
      title: 'Draft Your Freelancer Readiness & Starter Workspace Sheet',
      tools: ['Google Docs', 'Google Drive'],
      sampleInput: '10 weekly hours available; interest in design/writing/no-code.',
      steps: [
        'Write down realistic weekly available hours (e.g., 12 hrs/wk) so you never overpromise deadlines.',
        'Set up 3 Drive folders: `01_Portfolio_Samples`, `02_Client_Proposals`, `03_Invoices_Finance`.',
        'Pick 1 realistic first goal: land 2 clear small portfolio builds before raising rates.',
      ],
      expectedOutput: 'Organized freelancer folder hub + realistic weekly capacity statement.',
      aiPrompt: 'Act as a practical freelance mentor. I have [X] hours per week and skills in [skills]. Suggest a calm 30-day roadmap to package 1 clear service and approach my first 5 potential clients safely.',
      troubleshooting: 'Don’t spend months building fancy websites and business cards before getting Client #1! Simple clear Google Docs proposals + 2 strong samples get you paid fast.',
    },
    activity: {
      title: 'Reality Check & Weekly Hours Lock',
      objective: 'Commit only realistic reliable delivery capacity.',
      scenario: 'Balancing home, work, or study alongside freelancing.',
      actions: [
        'Audit your week honestly to find 8–15 steady uninterrupted hours.',
        'Draft your 1-sentence "What I Deliver" statement.',
      ],
      expectedOutput: 'Locked weekly hours + clear 1-sentence service statement.',
      reflection: 'Why does promising 5-day delivery cleanly beat promising "tomorrow!" and missing due to family commitments?',
    },
    mistakes: [
      { mistake: 'Spending 3 months perfecting logos and stationery before talking to a single buyer', why: 'Procrastination disguised as prep.', fix: 'Build 2 proof samples cleanly and pitch early.' },
      { mistake: 'Starting full work for a stranger without written scope or deposit', why: 'Invites ghosting and endless unpaid scope changes.', fix: 'Confirm scope in writing + collect deposit upfront.' },
    ],
    takeaways: [
      'Clients buy clear problem-solving outcomes, not vague "I can do anything" lists.',
      'Start with realistic weekly hours, clean folders, written scope, and upfront milestone deposits.',
      'Two focused proof samples plus outreach beat months of hidden perfectionism.',
    ],
    assignment: {
      title: 'Freelance Starter Workspace & Capacity Plan',
      brief: 'Create your 3-folder Freelance Drive, weekly capacity calendar, and 1-sentence outcome pitch.',
      deliverable: 'Workspace Setup + 1-Page Readiness Plan',
      submissionChecklist: ['Weekly hours calculated honestly', '3 operational folders ready', 'Clear deliverable pitch drafted'],
    },
    quiz: {
      mcqQuestion: 'Which mindset shift helps a new freelancer land clients fastest?',
      mcqOptions: [
        'Advertising "I do absolutely everything super cheap!"',
        'Packaging one clear outcome ("Mobile-ready 5-slide launch carousel in 4 days") with solid proof',
        'Waiting passively 6 months after uploading 1 profile photo',
        'Skipping written scope to look friendly',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Clear outcome-based offers remove buyer guesswork immediately.',
      tfStatement: 'True or False: Beginners should spend at least 3 months designing business cards and registered websites before contacting potential first clients.',
      tfIsTrue: false,
      tfExplanation: 'Two sharp samples, an honest pitch, and simple scope confirmation get you earning and learning far faster.',
      scenarioQuestion: 'A stranger online asks you to redesign 15 screens urgently over the weekend, refusing to put scope in writing or pay a starter milestone deposit. What is smart?',
      scenarioOptions: [
        'Politely require a clear written scope + 50% starter milestone deposit before starting',
        'Work all night on trust alone',
        'Share passwords first',
        'Argue emotionally',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Legitimate serious clients respect standard deposit and scope terms.',
      shortQuestion: 'What are the 3 pillars every beginner freelance operation needs from Day 1?',
      shortAnswer: 'A packaged delivery skill, reliable communication/proof, and basic business protections (written scope + milestone deposits).',
    },
    externalKeys: ['upwork', 'fiverr', 'google_workspace'],
    relatedIds: ['FREE02', 'PERS10', 'FIN05'],
  },
  FREE02: {
    id: 'FREE02',
    audience: 'Beginners unsure what freelance services people actually pay for today',
    priorKnowledge: 'Helpful after FREE01.',
    toolAlternatives: 'Upwork/Fiverr market browse (free research), Google Docs.',
    introMeaning:
      'Identifying marketable skills means matching what you already do cleanly (or can master in 30 days) with urgent recurring problems businesses actually pay freelancers to solve right now.',
    whyMatters:
      'Beginners often pick overly crowded low-value tasks ("typing PDFs") or vague labels ("social media") instead of higher-trust specialties buyers struggle to fill reliably.',
    realLifeScenario:
      'Looking at your design, writing, spreadsheet, or prototype skills and choosing 1 sharp service niche to lead with.',
    objectives: [
      'Audit real freelance marketplaces (Upwork/Fiverr) to verify live client demand and budgets.',
      'Rank your current skills along the Skill × Demand × Speed matrix.',
      'Convert broad vague abilities ("good at Excel/Canva") into high-value client service offers.',
      'Avoid "commodity traps" where thousands race to $5 bottom pricing.',
    ],
    concepts: [
      {
        title: 'Escaping the $5 Commodity Trap',
        meaning: 'Generic "data entry" or "basic logo for $5" attracts ultra-low-budget price shoppers; specialized business outcomes ("Shopify Product Description Pack + FAQ Setup") attract fair budgets.',
        howItWorks: 'Combine 1 Skill + 1 Business Context ("Canva Carousel Design for Wellness Founders" or "Notion SOP Hubs for Busy Agencies").',
        example: 'Renaming "Content Writing" → "SEO Blog Posts & Substack Newsletters for Women-Led Brands".',
        terms: [
          { term: 'Skill Stacking', definition: 'Combining two approachable abilities (e.g., Canva + Copywriting, or Spreadsheets + AI) to look 5x rarer.' },
          { term: 'Demand Proof', definition: 'Live job listings with real client budgets actively hiring that exact skill this week.' },
        ],
      },
      {
        title: 'Using Marketplace Research Properly',
        meaning: 'Browse Upwork & Fiverr strictly as free market research: what phrases do buyers use in pain-filled job posts?',
        howItWorks: 'Search 10 open client listings in your zone → note exact tool names, common complaints ("previous person ghosted/missed mobile view"), and going rate ranges.',
        example: 'Noticing 6 of 10 founders ask specifically for "mobile-friendly checkout + clean WhatsApp FAQ setup".',
        terms: [
          { term: 'Service Niche', definition: 'Pairing a clear deliverable with a specific type of buyer so referrals compound.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Skill Stacking Into Higher Value',
      example:
        'Combining `DES01` Canva + `MKT07` clear copywriting turned a crowded ₹500 banner gig into a ₹6,000 "Complete Launch Social Pack + Captions" productized offer.',
    },
    demo: {
      title: 'Run a 20-Minute Live Market Demand Scan on Upwork & Fiverr',
      tools: ['Upwork.com / Fiverr.com (browse free)', 'Google Docs'],
      sampleInput: '2–3 candidate skills (e.g., AI workflows, Shopify setup, Canva presentation decks, Notion systems).',
      steps: [
        'Search 2 skill phrases cleanly on Upwork/Fiverr.',
        'Read 8 active listings/gigs noting: exact buyer words, typical price range, and recurring deliverables.',
        'Draft 1 "Skill + Niche Outcome" service sentence combining two complementary strengths.',
      ],
      expectedOutput: 'Verified target freelance service backed by real market listings.',
      aiPrompt: 'I have starter skills in [Skill 1] and [Skill 2]. Suggest 4 focused, non-commodity freelance service packages businesses actively pay for, listing Exact Deliverable, Target Client Type, and Key Value.',
      troubleshooting: 'Don’t panic if a niche already has other freelancers! Competition proves real buyer demand—reliability and clear niche focus win easily against flaky competition.',
    },
    activity: {
      title: 'Package Your 1st Productized Offer',
      objective: 'Turn abstract skill into an unmistakable buyable offer.',
      scenario: 'Preparing to build your freelance portfolio.',
      actions: [
        'Pick 1 winning Skill Stack from your demand scan.',
        'Define Exact Deliverables (e.g., "5 custom templates + copy + 1 revision round"), Turnaround Time, and Ideal Client.',
        'Verify at least 5 real businesses actively hire for that outcome.',
      ],
      expectedOutput: '1 clear Productized Service Sheet.',
      reflection: 'Why does bundling Canva design + crisp captions beat selling blank Canva templates alone?',
    },
    mistakes: [
      { mistake: 'Chasing generic data-entry/copy-paste listings riddled with bots & low pay', why: 'Zero barrier to entry pushes pay near zero.', fix: 'Stack communication, design, organization, or AI workflows for real value.' },
      { mistake: 'Refusing to narrow down ("Wait—what if picking a niche loses unrelated clients?")', why: 'Niche focus actually attracts *more* referrals while still allowing custom flexibility.', fix: 'Lead publicly with 1–2 crisp flagship offers.' },
    ],
    takeaways: [
      'Stack two accessible skills (Design + Copy, AI + Ops, Prototypes + UX) to escape price wars.',
      'Study live Upwork & Fiverr briefs to mirror exact words buyers use.',
      'Competition indicates healthy market demand—dependable execution sets you apart.',
    ],
    assignment: {
      title: 'Demand-Backed Freelance Offer Definition',
      brief: 'Document 8 researched marketplace listings and define your flagship 1-page Productized Service Brief.',
      deliverable: 'Demand Scan Notes + 1 Service Offer Brief',
      submissionChecklist: ['Backed by live listings', 'Skill stack applied cleanly', 'Clear deliverables & turnaround stated'],
    },
    quiz: {
      mcqQuestion: 'Which freelance positioning avoids low-paid $5 price wars best?',
      mcqOptions: [
        '"I do data entry, typing, and literally anything"',
        '"I build clean 7-slide investor/sales decks in Canva + structured persuasive copy for early-stage brands"',
        '"Cheapest designer online"',
        '"Send work first, rate later"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Skill stacking (Visual design + Persuasive structuring) solves real business value worth strong fees.',
      tfStatement: 'True or False: Seeing other freelancers offering a service proves the market is dead and you shouldn’t enter it.',
      tfIsTrue: false,
      tfExplanation: 'Active sellers and buyers prove healthy commercial demand; reliable communication easily stands out.',
      scenarioQuestion: 'Sunita knows Canva basics (`DES01`) and spreadsheet finance (`FIN06`). What creative niche offer combines both cleanly?',
      scenarioOptions: [
        'Designing clean automated pricing/quote trackers and branded PDF proposal decks for boutique product vendors',
        'Deleting both skills',
        'Offering vague $3 icon clicks',
        'Waiting 5 years for another degree',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Combining aesthetic polish with clear business math solves immediate problems for small founders.',
      shortQuestion: 'What can beginners learn simply by reading 10 active job posts on Upwork?',
      shortAnswer: 'Exact deliverables clients ask for repeatedly, common pain frustrations with past hires, and realistic market budgets.',
    },
    externalKeys: ['upwork', 'fiverr', 'linkedin'],
    relatedIds: ['FREE01', 'FREE03', 'FREE08'],
  },
  FREE03: {
    id: 'FREE03',
    audience: 'New freelancers ready to prove capability before landing Client #1',
    priorKnowledge: 'Helpful after FREE02 and DES09/CAR04.',
    toolAlternatives: 'Notion (free), Canva Website, Framer, or crisp PDF Deck.',
    introMeaning:
      'A freelance portfolio removes buyer fear in 30 seconds by displaying 3 sharp, niche-matched mini projects showing Client Problem → Your Execution → Tangible Result—even when starting cleanly with zero past paying clients.',
    whyMatters:
      'Clients rarely gamble budgets on empty text promises ("I’m creative and dedicated!"). Showing 2–3 high-craft concept samples (transparently labeled!) gives clients instant confidence to hire you today.',
    realLifeScenario:
      'Building your first portfolio when you haven’t signed a paying client yet.',
    objectives: [
      'Select 3 high-signal portfolio pieces matching your exact target freelance niche.',
      'Build ethical Concept Case Studies (never faking paid logos!) proving real execution.',
      'Frame deliverables around business value rather than purely artistic commentary.',
      'Add crisp testimonials (peers/practice demos) + zero-friction booking/contact link.',
    ],
    concepts: [
      {
        title: 'Creating Ethical "Starter Proof" When Starting at Zero',
        meaning: 'How do you break "no clients without portfolio, no portfolio without clients"? Build 2 self-initiated concept projects PLUS 1 tiny discounted/community build for a real local business or NGO.',
        howItWorks: 'Example: Redesign 5 messy website hero sections for real local cafes (labeled Concept Redesign), OR build 1 free clean WhatsApp catalog + flyer kit for a neighbor’s home brand in exchange for an honest testimonial.',
        example: 'Building a crisp CARMEN-inspired packaging & social showcase clearly labeled Concept Study alongside 1 real local shop makeover.',
        terms: [
          { term: 'Practice Testimonial Exchange', definition: 'Delivering 1 bounded starter mini-project ethically to earn a genuine real client review + real screenshot.' },
          { term: 'Buyer-Lens Copy', definition: 'Writing case notes highlighting saved hours, cleaner mobile conversion, or clarity—what clients buy.' },
        ],
      },
      {
        title: 'Keep Your Freelance Portfolio Friction-Free',
        meaning: 'Busy founders read on mobile between meetings—1 crisp scrollable page beats a complex 12-page maze.',
        howItWorks: 'Hero ("What I deliver + For Whom + Book a 15-min Intro Call") → 3 Niche Case Cards → Short 3-Step Process ("How We Work") → Warm Contact button.',
        example: 'Making sure images load sharp fast without heavy broken video players.',
        terms: [
          { term: 'Process Clarity Box', definition: 'Showing "1. Discovery Brief → 2. First Draft in 3 Days → 3. Final Polish" calms nervous buyers immediately.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Three Targeted Samples Win First Contracts',
      example:
        'Using 2 sharp Canva Concept Studies plus 1 real local boutique catalog refresh gave a new freelancer 3 solid proof cards that converted her first paid international inquiry.',
    },
    demo: {
      title: 'Publish a 3-Card Client-Ready Portfolio Page in Notion/Canva',
      tools: ['Notion (free) or Canva Website'],
      sampleInput: '1 niche service (e.g., E-commerce Social Kits OR Prototyped Waitlist Pages).',
      steps: [
        'Write Top Banner: Who You Help · Exact Outcome · Quick Contact Email/Calendar Link.',
        'Create 3 clean Project Cards matching THAT service (no unrelated hobby leftovers).',
        'Include per card: Challenge · Deliverable Snapshot · Why These Choices Convert Buyers.',
        'Add a 3-step "How Working With Me Works" block and verify Incognito mobile view.',
      ],
      expectedOutput: 'Published live shareable freelance portfolio URL.',
      aiPrompt: 'Turn my 2 completed projects into clean client-facing case blurbs highlighting buyer benefits, speed, and mobile clarity (max 80 words each): [paste details].',
      troubleshooting: 'Hide college assignments that clash completely with what you sell now! Unrelated clutter confuses clients about your real specialty.',
    },
    activity: {
      title: 'The 1-Local-Favor Real Proof Swap',
      objective: 'Turn theory into a real client-tested sample fast.',
      scenario: 'Breaking the Day-Zero blank portfolio.',
      actions: [
        'Spot 1 friendly local women-run business, college club, or peer venture needing a quick clean upgrade (flyer set, landing hero, or Notion tracker).',
        'Offer ONE bounded mini-deliverable clearly scoped to 3–4 hours cleanly in exchange for honest testimonial + showcase permission.',
        'Add the live before/after cleanly into Portfolio Slot #1.',
      ],
      expectedOutput: '1 real-world tested sample + genuine testimonial.',
      reflection: 'Why did handling 1 real tiny client brief teach you more about expectations than 10 silent mockups?',
    },
    mistakes: [
      { mistake: 'Listing random unrelated hobbies alongside your paid pitch', why: 'Dilutes specialist authority immediately.', fix: 'Show strictly 3 strong samples tailored to the exact service you want hired for.' },
      { mistake: 'Putting fake client badges ("Apple", "Nike") onto concept work', why: 'Unethical misrepresentation kills trust permanently.', fix: 'Label practice pieces honestly as Concept Study.' },
    ],
    takeaways: [
      'Two polished Concept Studies + 1 real mini local build eliminate the "Day-Zero blank portfolio" block cleanly.',
      'Highlight buyer results & clear process rather than vague art buzzwords.',
      'Curate ruthlessly—3 matching examples beat 15 random files.',
    ],
    assignment: {
      title: 'Client-Ready 3-Piece Freelance Portfolio',
      brief: 'Launch your live 1-page freelance portfolio (Notion/Canva/Framer) with clear niche offer, 3 matching cases, 3-step process, and verified Incognito link.',
      deliverable: 'Live Freelance Portfolio URL',
      submissionChecklist: ['Niche value statement top', '3 coherent samples labeled honestly', 'Clear how-we-work & contact CTA'],
    },
    quiz: {
      mcqQuestion: 'Which 3-piece portfolio best convinces a D2C boutique brand founder to hire you for social & product visuals?',
      mcqOptions: [
        '1 high school science chart, 1 random sketch, and 1 blank PDF',
        '2 cohesive Concept Studies for boutique brands + 1 real local shop catalog refresh with genuine testimonial',
        '20 unlabelled screenshots without context',
        'Fake logos claiming big corporations',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Niche cohesion plus 1 authentic testimonial gives buyers unmistakable proof.',
      tfStatement: 'True or False: Labeling a self-initiated sample project transparently as a Concept Study undermines your credibility.',
      tfIsTrue: false,
      tfExplanation: 'Honest transparency respects buyers while letting crisp execution speak for itself.',
      scenarioQuestion: 'A prospective client opens your portfolio link on her phone and loves sample #1, but doesn’t see your email, rate guide, or next step anywhere. What is missing?',
      scenarioOptions: [
        'A clear "How We Work Together + Contact / Book Discovery Call" block at top and bottom',
        'More giant decorative images',
        '12 unrelated poetry essays',
        'Password locking the page',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Always guide warm visitors cleanly into contacting you.',
      shortQuestion: 'Why include a short 3-step "How Working With Me Works" section on your freelance portfolio?',
      shortAnswer: 'It calms first-time buyers by showing predictable milestones, turnaround clarity, and zero surprises.',
    },
    externalKeys: ['notion', 'canva', 'framer'],
    relatedIds: ['FREE02', 'DES09', 'FREE07'],
  },
  FREE04: {
    id: 'FREE04',
    audience: 'Freelancers hunting their first 1–5 real paying clients steadily',
    priorKnowledge: 'Helpful after FREE03.',
    toolAlternatives: 'LinkedIn, Upwork, warm network WhatsApp/Email outreach, Google Sheets CRM.',
    introMeaning:
      'Finding freelance opportunities proactively means combining warm networks, targeted LinkedIn/founder outreach, freelance boards, and local small business audits into a calm daily pipeline—rather than refreshing 1 crowded job board passively.',
    whyMatters:
      'Waiting passively on gig platforms often leaves beginners discouraged for months. Reaching out thoughtfully with specific helpful observations lands first paid retainers far faster.',
    realLifeScenario:
      'You built a crisp 3-sample portfolio and need a repeatable weekly outreach routine that actually starts real client conversations without feeling spammy.',
    objectives: [
      'Compare 4 core client channels (Warm Network, Direct Value Audits, Freelance Platforms, Agency Subcontracting).',
      'Spot "Trigger Events" showing a business actually needs help right now (new launch, hiring post, clunky landing page).',
      'Write non-spammy 4-line helpful outreach emails/Loom pitches.',
      'Manage a 20-Lead Mini CRM tracking polite follow-ups without pushiness.',
    ],
    concepts: [
      {
        title: 'The 4-Channel Balanced Client Pipeline',
        meaning: 'Never depend on 1 marketplace algorithm alone; balance warm relationships alongside direct research.',
        howItWorks: 'Channel 1: Warm peers/past contacts (announce clearly what service you now offer); Channel 2: Local & boutique founders showing clear gaps; Channel 3: LinkedIn content + replies; Channel 4: Platforms like Upwork.',
        example: 'Recording a genuine 90-second Loom screen share complimenting 1 strength on a boutique site + showing 1 crisp mobile fix.',
        terms: [
          { term: 'Value-First Teardown', definition: 'Sending a short, respectful 90-second video or 3-bullet suggestion proving how you think before pitching paid work.' },
          { term: 'Subcontracting', definition: 'Partnering quietly with busy small agencies or senior freelancers needing dependable overflow support.' },
        ],
      },
      {
        title: 'Spotting High-Signal "Trigger Events"',
        meaning: 'Pitching randomly fails 98% of the time; pitching businesses actively launching or hiring succeeds dramatically higher.',
        howItWorks: 'Look for founders posting "Launching next month!", podcasts needing clean show-note clips, or agencies posting busy client wins needing extra hands.',
        example: 'Seeing a founder celebrate a new skincare batch on LinkedIn with broken mobile checkout links—offering a friendly quick fix.',
        terms: [
          { term: 'Boutique CRM', definition: 'Simple spreadsheet tracking Lead Name, Channel, Problem Spotted, First Message Date, Follow-Up Date, Status.' },
        ],
      },
    ],
    realWorldCase: {
      label: '90-Second Loom Audits Win Attention',
      example:
        'Sending 10 founders thoughtful 90-second Loom clips pointing out 1 concrete typography/conversion improvement generated far warmer replies than 100 blind copy-paste DMs.',
    },
    demo: {
      title: 'Draft a Respectful 4-Line Outreach Note + CRM Sheet',
      tools: ['Google Sheets (CRM)', 'Loom (optional free 5-min clip)', 'Gmail/LinkedIn'],
      sampleInput: 'A small business website with tiny illegible mobile menus or outdated social linktrees.',
      steps: [
        'Build a 5-column Google Sheet CRM: Prospect | Problem Observed | Date Contacted | Follow-Up (+5 Days) | Status.',
        'Find 3 real small brands/creators whose mission you genuinely respect.',
        'Write a crisp 4-line note: Specific genuine compliment → 1 constructive small observation → Offer a quick free 2-minute sketch/idea (no attachment spam!) → Soft opt-out.',
      ],
      expectedOutput: 'Organized CRM + 3 authentic zero-spam client outreach messages.',
      aiPrompt: 'Write a super respectful, warm 70-word email/DM to the founder of a small botanical brand praising [specific detail], gently flagging [1 mobile friction], and offering to share a 2-minute mock fix if curious—zero hype.',
      troubleshooting: 'Never pitch by saying "Your website looks terrible and amateur—hire me!" Start with warm respect and frame tweaks gently as "opportunities to capture mobile visitors cleanly".',
    },
    activity: {
      title: 'The 5-Warm-Circle Announcement',
      objective: 'Activate hidden warm referrals already around you.',
      scenario: 'Letting your real network know you are open for projects.',
      actions: [
        'List 5 trustworthy past classmates, mentors, colleagues, or friends.',
        'Draft a clear casual 3-sentence update telling them exactly who you help and linking your new portfolio.',
        'Send warmly—zero pushiness, purely letting friends know!',
      ],
      expectedOutput: '5 warm announcements sent cleanly.',
      reflection: 'Why do so many freelancers land Client #1 from someone who already trusts their character?',
    },
    mistakes: [
      { mistake: 'Blasting cold mass DMs insulting prospects’ current designs', why: 'Immediate block/delete.', fix: 'Lead with genuine observation and collaborative warmth.' },
      { mistake: 'Stopping after sending 1 message and never following up gracefully 5 days later', why: 'Founders simply get swamped; 50% of replies happen on polite follow-up #1.', fix: 'Schedule 1 warm 2-line check-in 5–7 days later.' },
    ],
    takeaways: [
      'Combine warm network announcements, value-first outreach, agency subcontracting, and curated platforms.',
      'Target businesses showing active launch/growth triggers rather than random cold directories.',
      'A polite 1-week follow-up rescues half of missed inbox conversations.',
    ],
    assignment: {
      title: '20-Lead Freelance Pipeline & Value-Pitch Kit',
      brief: 'Set up your Google Sheet Freelance CRM with 5 real researched leads + 2 tailored value-first outreach drafts + 1 polite follow-up template.',
      deliverable: 'Freelance CRM Sheet + 3 Outreach Drafts',
      submissionChecklist: ['Specific genuine observation per lead', 'No spam insults', 'Follow-up date tracked'],
    },
    quiz: {
      mcqQuestion: 'Which cold outreach email actually earns warm curiosity from a busy founder?',
      mcqOptions: [
        '"Dear Sir/Madam, I am best expert designer kindly hire me now at lowest price"',
        '"Hi Kavya — loved your calm botanical packaging story! Noticed on mobile the bundle button sits slightly below the fold; happy to share a quick 60-sec sketch idea if helpful this week?"',
        'Attaching a giant 15MB zip file unasked',
        'Insulting their current logo',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Specific appreciation paired with a helpful, zero-pressure micro-insight respects founders completely.',
      tfStatement: 'True or False: Most cold or warm client outreach requires at least one polite follow-up 5–7 days later because busy founders miss first messages.',
      tfIsTrue: true,
      tfExplanation: 'One brief polite follow-up dramatically raises response rates without feeling pushy.',
      scenarioQuestion: 'A talented new freelancer applies only inside one global marketplace daily for 3 weeks and feels unseen. What second channel helps immediately?',
      scenarioOptions: [
        'Telling her warm LinkedIn/alumni network specifically what she delivers + offering reliable overflow support to 3 boutique agencies',
        'Creating 10 duplicate marketplace accounts (against platform rules)',
        'Cutting prices to ₹50',
        'Stopping all outreach',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Diversifying into warm referrals and agency overflow speeds early traction safely.',
      shortQuestion: 'What is a "Trigger Event" in freelance prospecting?',
      shortAnswer: 'A visible milestone—like a brand launch, website refresh, or hiring note—signaling a business actively needs extra creative or technical hands right now.',
    },
    externalKeys: ['linkedin', 'loom', 'upwork'],
    relatedIds: ['FREE03', 'FREE05', 'FREE07'],
  },
  FREE05: {
    id: 'FREE05',
    audience: 'Freelancers optimizing Upwork, Fiverr & curated talent networks safely',
    priorKnowledge: 'Helpful after FREE02 and FREE03.',
    toolAlternatives: 'Upwork (upwork.com), Fiverr (fiverr.com), LinkedIn Services.',
    introMeaning:
      'Freelance platforms (like Upwork for custom project proposals and Fiverr for packaged Gigs) provide built-in buyer demand and safe escrow payments—when you optimize profiles for client problems cleanly and avoid platform scams.',
    whyMatters:
      'Platforms charge fair service commissions in exchange for traffic and escrow protection, but beginners waste connects or get banned by falling for off-platform Telegram scams on week one.',
    realLifeScenario:
      'Setting up your first Upwork profile or Fiverr Gig and knowing exactly how escrow protection and safe bidding work.',
    objectives: [
      'Compare proposal-led marketplaces (Upwork) vs. packaged-gig storefronts (Fiverr).',
      'Write a client-first Profile Overview spotlighting outcomes within lines 1–2.',
      'Select realistic early job briefs (avoiding stale weeks-old posts with 50+ proposals).',
      'Protect accounts strictly by keeping pre-contract communication & escrow inside platforms.',
    ],
    concepts: [
      {
        title: 'Upwork (Proposals) vs. Fiverr (Productized Storefront)',
        meaning: 'On Upwork, you browse specific buyer problems and pitch tailored proposals; on Fiverr, buyers browse pre-built 3-tier service cards ("Basic / Standard / Premium").',
        howItWorks: 'Upwork rewards fast customized pitches within hours of posting + clean 1-line problem focus; Fiverr rewards crystal-clear Gig thumbnails, exact scope FAQs, and fast response times.',
        example: 'Putting "Fix Mobile Landing Pages & Clean Canva Launches for Small Brands" in line 1 instead of "Hello! My name is Ananya and I am hardworking..."',
        terms: [
          { term: 'Escrow Protection', definition: 'Platform holds client milestone funds safely before you start work—releasing cash cleanly when milestones approve.' },
          { term: 'Off-Platform Scam Rule', definition: 'Scammers immediately ask "Message me on Telegram before ordering"—NEVER leave platform chat prior to active contracts, or you lose escrow safety AND risk account bans.' },
        ],
      },
      {
        title: 'Picking Winnable Early Platform Briefs Smartly',
        meaning: 'Don’t burn bidding connects blindly on ancient listings with 50+ interviews underway.',
        howItWorks: 'Filter jobs posted within `<24 hours`, check `Payment Method Verified`, read client reviews from past freelancers, and pick concise specific briefs matching your 3 portfolio pieces.',
        example: 'Spot healthy repeat clients who leave kind 5-star reviews cleanly on past contracts.',
        terms: [
          { term: 'Payment Verified Badge', definition: 'Proof the client has a real verified card/bank linked on Upwork before you spend connects pitching.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Escaping Scams & Winning Early 5-Star Reviews',
      example:
        'Filtering strictly for verified payment clients posting fresh `<10 proposals` briefs and delivering a crisp 48-hour small starter milestone builds 5-star social proof fast.',
    },
    demo: {
      title: 'Draft a Client-First Marketplace Bio + 3-Tier Gig Structure',
      tools: ['Google Docs', 'Upwork/Fiverr free browse'],
      sampleInput: 'Service: Canva & Brand Social Launch Pack.',
      steps: [
        'Write Lines 1–2 of your Upwork Overview strictly about the client’s problem & your clean proof (lines 1–2 are all clients see before clicking More!).',
        'Design a clean 3-Tier Package table for Fiverr/Services: Starter (3 assets) · Growth (8 assets + captions) · Full Launch (15 assets + editable template).',
        'Memorize the #1 Platform Safety Rule: Never message unknown bidders on Telegram or click fake QR "client verification" links.',
      ],
      expectedOutput: 'Client-focused marketplace profile draft + 3-tier service packages.',
      aiPrompt: 'Rewrite my freelance profile intro so the first 25 words speak directly to client goals rather than "Hello my name is..." for [niche service]: [paste rough bio].',
      troubleshooting: 'Fiverr Gigs and Upwork profiles look vastly stronger with a crisp 60-second Loom greeting video—putting a friendly human face on screen lifts buyer confidence instantly!',
    },
    activity: {
      title: 'Good Listing vs. Scam Listing Filter',
      objective: 'Save connects and protect your account safely.',
      scenario: 'Browsing live marketplace feeds.',
      actions: [
        'Find 3 healthy job posts (`Payment Verified`, specific scope, fresh posting, respectful past client reviews).',
        'Write down 3 instant Red Flags requiring skipping/reporting ("Message me on WhatsApp/Telegram immediately", "Pay security deposit to unlock salary", "Payment Unverified vague copy-paste").',
      ],
      expectedOutput: '3 vetted opportunities + safety red-flag checklist.',
      reflection: 'Why do those crucial first 25 words of an Upwork bio determine whether buyers ever click your full profile?',
    },
    mistakes: [
      { mistake: 'Moving chats off Upwork/Fiverr to Telegram before signing any contract', why: 'Violates platform Terms AND strips 100% of payment escrow safety.', fix: 'Keep all pre-hire chats and milestone payments strictly inside official platform flow.' },
      { mistake: 'Wasting lines 1–2 of your bio on "Hello friends, I am a passionate soul from..."', why: 'Search previews cut off after ~2 lines—lead immediately with what outcome you deliver.', fix: 'Front-load specialty and client outcome in sentence #1.' },
    ],
    takeaways: [
      'Upwork rewards tailored pitches on fresh verified listings; Fiverr rewards clear 3-tier Gig packages.',
      'Front-load exact client value inside your first 2 lines—skip long greetings.',
      'NEVER move early strangers off-platform to Telegram or pay "verification deposits"—escrow protects you inside the marketplace.',
    ],
    assignment: {
      title: 'Marketplace Profile & 3-Tier Package Blueprint',
      brief: 'Draft your hook-first Marketplace Overview, a 3-Tier Service Package table, and a 5-point Platform Scam Checklist.',
      deliverable: 'Profile Overview + 3-Tier Table + Safety Checklist',
      submissionChecklist: ['First 25 words focused on client value', 'Clear Tier 1–3 deliverable borders', 'Zero off-platform payment tolerance'],
    },
    quiz: {
      mcqQuestion: 'A brand-new Upwork job post immediately tells applicants: "Contact our manager on Telegram @hrdesk123 right now before sending proposals." What should you do?',
      mcqOptions: [
        'Message Telegram immediately and give your bank details',
        'Skip and report it as a scam/Terms violation—always stay inside official platform escrow',
        'Pay a registration fee',
        'Delete your own profile',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Taking chats off-platform pre-contract exposes you to non-payment scams and risks account suspension.',
      tfStatement: 'True or False: Filtering Upwork jobs for `Payment Method Verified` and recent postings (<15 proposals) gives beginners much better return on connects.',
      tfIsTrue: true,
      tfExplanation: 'Fresh verified posts increase visibility and protect against fake accounts.',
      scenarioQuestion: 'In search results on Fiverr or Upwork, clients barely click your profile even though your portfolio inside is solid. Look at lines 1–2: "Hi!! Welcome to my profile! I am a hardworking honest graduate..." Why aren’t they clicking?',
      scenarioOptions: [
        'Lines 1–2 say zero about *which specific problem you solve* for the buyer',
        'Browsers don’t like welcomes',
        'Clients hate hard workers',
        'You need 40 hashtags',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Buyers scan fast for instant niche relevance and outcome proof in those first 2 lines.',
      shortQuestion: 'How does platform Escrow protect both freelancer and client?',
      shortAnswer: 'The client funds the milestone upfront safely with the platform, ensuring money is committed before work begins and released upon agreed delivery.',
    },
    externalKeys: ['upwork', 'fiverr', 'loom'],
    relatedIds: ['FREE04', 'FREE07', 'FIN09'],
  },
  FREE06: {
    id: 'FREE06',
    audience: 'Freelancers managing onboarding, feedback, revisions & tricky clients',
    priorKnowledge: 'Helpful after PERS03 and PERS10.',
    toolAlternatives: 'Notion/Google Docs Client Onboarding Portal, email templates.',
    introMeaning:
      'Client communication sets the entire tone of a freelance project—turning messy nervous clients into delighted repeat partners via crisp onboarding questionnaires, proactive Friday status updates, and calm revision boundaries.',
    whyMatters:
      'Average freelancers who communicate proactively beat brilliant geniuses who vanish silently for 5 days leaving clients anxious.',
    realLifeScenario:
      'A client approves your quote today—what exact steps make onboarding seamless, prevent scope creep, and earn glowing referrals at handoff?',
    objectives: [
      'Run a crisp 15-minute Client Onboarding Checklist collecting every logo/copy input upfront.',
      'Send 3-line proactive progress updates before clients ever have to chase "Any update?".',
      'Collect consolidated feedback professionally ("Round 1 consolidated list" instead of 28 tiny scattered WhatsApp pings).',
      'Navigate difficult revision requests or scope creep without stress or drama.',
    ],
    concepts: [
      {
        title: 'The "No Chase" Update Rhythm',
        meaning: 'Client anxiety skyrockets in silence; a calm 2-minute Friday note keeps buyers relaxed and hands-off.',
        howItWorks: 'Every Friday (or mid-milestone): "Quick update! Completed [X] cleanly today; currently polishing [Y]; on track to send Preview Link Monday 3 PM!"',
        example: 'Even when waiting on client photos, nudging warmly keeps momentum alive without nagging.',
        terms: [
          { term: 'Consolidated Revisions Rule', definition: 'Agreeing upfront on e.g. "2 included consolidated review rounds" so clients combine notes calmly instead of dripping edits over 3 weeks.' },
          { term: 'Discovery Questionnaire', definition: 'Short 6-question onboarding form gathering links, passwords/assets cleanly before your clock starts ticking.' },
        ],
      },
      {
        title: 'Separating Feedback Collection From Scope Expansion',
        meaning: 'Changing color of an approved layout = normal Revision; adding 4 new screens or changing entire direction halfway = Change Order.',
        howItWorks: 'Respond with appreciation + polite scope options: "Love that new direction! Since we already signed off Draft 1, pivoting to full new layouts adds X hours—shall I send a quick Phase-2 update?"',
        example: 'Protecting weeks of margin calmly with friendly professionalism.',
        terms: [
          { term: 'Change Order', definition: 'A brief written adjustment agreeing on updated cost/date whenever client goals expand past original scope.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Turning One Client Into Three Referrals',
      example:
        'Using a shared 1-page Notion Client Hub tracking timelines, asset drops, and weekly Friday notes impressed an early startup client so much she referred two founder friends.',
    },
    demo: {
      title: 'Build a Client Onboarding Kit + Revision Guardrail Scripts',
      tools: ['Google Forms/Docs or Notion'],
      sampleInput: 'A brand design or web prototype freelance client.',
      steps: [
        'Write a 6-question Onboarding Brief (Target Goal, Audience, Must-Have Assets, Competitors Liked/Disliked, Final Decision Maker, Target Date).',
        'Write 1 Welcome Email setting clear communication hours and consolidated review round rules.',
        'Draft 1 Friday "No-Chase" Status Template + 1 Polite Scope Add-On Script.',
      ],
      expectedOutput: 'Complete onboarding + update + revision communication pack.',
      aiPrompt: 'Write a warm, organized Client Welcome Email for a freelance design/prototype project explaining: asset handoff needed before start, 2 consolidated revision rounds, and Friday status updates.',
      troubleshooting: 'Ask early: "Who holds final sign-off on deliverables?" Launching work before knowing an uninvolved boss also needs to approve causes surprise late rewrites!',
    },
    activity: {
      title: 'Consolidate Scattered Feedback Roleplay',
      objective: 'Stop chaotic 25-message late-night edit drips cleanly.',
      scenario: 'Client starts messaging small tweaks every 20 minutes.',
      actions: [
        'Write a 3-sentence warm note guiding them to drop all Round-1 thoughts into one clean checklist by Thursday 5 PM so nothing gets missed.',
        'Ensure your tone sounds helpful and protective of their project quality.',
      ],
      expectedOutput: 'Saved consolidated-feedback template.',
      reflection: 'Why do reasonable clients actually appreciate organized milestones when framed politely?',
    },
    mistakes: [
      { mistake: 'Going dark silently for 6 days while building', why: 'Clients assume you vanished or stalled.', fix: 'Send 2-line proactive check-ins mid-project.' },
      { mistake: 'Starting project clocks before receiving essential client text/images', why: 'Leaves you blocked blaming delays.', fix: 'Make project timeline start explicitly upon receipt of onboarding assets + deposit.' },
    ],
    takeaways: [
      'Start timelines ONLY after onboarding form, assets, and initial deposit clear.',
      'Proactive 3-line status updates eliminate 90% of client micromanagement.',
      'Always identify the single final decision-maker and use consolidated revision rounds.',
    ],
    assignment: {
      title: 'Freelance Client Onboarding & Update Playbook',
      brief: 'Create your 6-question Client Intake Form, Welcome Onboarding Email, Friday Update template, and Scope Add-On script.',
      deliverable: 'Complete Client Communication Kit',
      submissionChecklist: ['Final decision-maker question included', 'Consolidated revision clause friendly & clear', 'Friday update template under 75 words'],
    },
    quiz: {
      mcqQuestion: 'When should your agreed 7-day freelance delivery countdown officially start?',
      mcqOptions: [
        'While the client still hasn’t sent photos, text, or deposit',
        'Once the starter deposit clears AND required onboarding assets/brief arrive',
        'Before discussing scope',
        'After final delivery',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Protecting start triggers prevents unfair delays caused by missing client inputs.',
      tfStatement: 'True or False: Asking early in onboarding "Who has final approval on drafts?" helps prevent unexpected Week-4 redesigns from uninvolved partners.',
      tfIsTrue: true,
      tfExplanation: 'Surfacing hidden decision-makers upfront saves huge revision headaches.',
      scenarioQuestion: 'A client texts 14 separate scattered tweaks over Friday evening while promising "more changes tomorrow morning." What response handles this gracefully?',
      scenarioOptions: [
        '"So glad you’re reviewing closely! To ensure zero edits slip between texts, take until Monday noon to add everything into one single checklist and I’ll apply Round 1 smoothly together."',
        'Block their phone number',
        'Redo every file 14 times midnight',
        'Send angry voice notes',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Warm batching channels enthusiasm into calm structured workflow.',
      shortQuestion: 'Why does a quick proactive Friday 3-line update build huge client retention?',
      shortAnswer: 'It removes client uncertainty completely before they ever worry or feel tempted to micromanage.',
    },
    externalKeys: ['notion', 'loom', 'google_workspace'],
    relatedIds: ['PERS03', 'PERS10', 'FREE07'],
  },
  FREE07: {
    id: 'FREE07',
    audience: 'Freelancers bidding on Upwork, answering RFPs & pitching founders directly',
    priorKnowledge: 'Helpful after FREE05 and FREE06.',
    toolAlternatives: 'Google Docs, Canva Proposal Deck, Loom.',
    introMeaning:
      'Winning freelance proposals aren’t miniature biographies ("I am an experienced ninja with 10 certificates...")—they are crisp diagnostic notes proving you read the client’s exact problem, mapping a clear 3-step plan, showing 1 relevant proof link, and ending with an easy next question.',
    whyMatters:
      'Clients skim proposals in under 15 seconds; copy-pasting generic "Dear Sir I have 5 years experience" walls gets skipped instantaneously.',
    realLifeScenario:
      'Answering a promising freelance project post or sending a formal 1-page proposal right after a client discovery call.',
    objectives: [
      'Spot the first-2-lines mistake killing 90% of beginner freelance proposals.',
      'Apply the 4-Part Winning Pitch Formula (Specific Observation · 3-Step Plan · 1 Matched Sample · Low-Friction Question).',
      'Design a tidy 1-page Scope + Timeline + Price Proposal PDF after live calls.',
      'Never include misleading fake claims while sounding deeply reassuring.',
    ],
    concepts: [
      {
        title: 'The 4-Part Short Proposal Formula (Under 180 Words)',
        meaning: 'Short beats long every time when pitching online listings.',
        howItWorks: '1) Echo their specific goal/pain in sentence #1 ("Launching your 3-scent autumn collection smoothly on mobile matters most here"); 2) Give your concrete 3-step approach; 3) Share 1–2 matched portfolio links only; 4) Ask 1 smart scoping question.',
        example: '"Quick question before quoting exact turnaround: do you already have studio photos or should we plan a clean product mockup step first?"',
        terms: [
          { term: 'Diagnostic Question', definition: 'One thoughtful closing question showing deep real-world grasp of the project rather than blind bidding.' },
        ],
      },
      {
        title: 'Post-Call Formal Scope Proposal (1–2 Pages Cleanly)',
        meaning: 'After a discovery call, send a neat visual 1-page proposal confirming Goal, Exact Deliverables, Excluded Out-of-Scope Notes, 2 Milestones, Investment, and Accept Button.',
        howItWorks: 'Summarize the client’s own words from the call ("As discussed, priority #1 is...") so reading it feels like looking in a mirror.',
        example: 'Giving 2 clean options (Core Essentials vs. Growth Pack) raises average order size naturally without pressure.',
        terms: [
          { term: 'Two-Option Proposal', definition: 'Offering Essential Scope vs. Recommended Enhanced Scope so clients pick *which* fits rather than pure yes/no.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Double Win Rate With Under-180-Word Pitches',
      example:
        'Dropping 500-word generic biographies for tight 140-word pitches opening with the client’s specific problem and 1 sharp question triples screening replies.',
    },
    demo: {
      title: 'Rewrite a Generic Pitch Into a High-Reply 150-Word Proposal',
      tools: ['Google Docs', 'Sample client job listing'],
      sampleInput: '"Dear hiring manager, I have read your job and I can do this 100% accurately please give me one chance..."',
      steps: [
        'Delete "Dear Sir/Madam" and all self-pity begging ("give me one chance").',
        'Sentence 1: Name their exact project problem + goal ("Need a clean 5-slide product onboarding guide ready by Thursday").',
        'Bullets 1–3: Outline your exact 3 deliverables cleanly.',
        'Link 1–2 directly matching samples + ask 1 sharp diagnostic question.',
      ],
      expectedOutput: 'Confident, focused, high-converting proposal under 160 words.',
      aiPrompt: 'Act as a veteran freelance coach. Rewrite this rough proposal against this client brief [paste brief] using 4 beats: Problem Hook, 3-Step Plan, Matched Sample Placeholder, and 1 Smart Diagnostic Question (strictly under 160 words, zero hype).',
      troubleshooting: 'Never attach 12 random unrelated files—curate strictly 1 or 2 samples directly mirroring what THIS client needs.',
    },
    activity: {
      title: 'Two-Option Formal Scope Sheet',
      objective: 'Stop losing post-call momentum to messy vague emails.',
      scenario: 'Following up after a great 15-minute client discovery call.',
      actions: [
        'Create a neat 1-page Scope Proposal layout in Google Docs or Canva.',
        'Include: Client Goal Recap, Option A (Core), Option B (Enhanced), Clear Timeline & 50/50 Payment Milestones.',
      ],
      expectedOutput: 'Reusable 1-page Scope Proposal Template.',
      reflection: 'Why does offering Option A vs Option B help clients feel empowered instead of cornered?',
    },
    mistakes: [
      { mistake: 'Begging emotionally ("Please ma’am/sir, I need money, give one chance!")', why: 'Clients buy reliable solutions, not charity.', fix: 'Lead with calm competence and clarity on their outcome.' },
      { mistake: 'Sending identical copy-paste essays opening with "I have read your requirements carefully"', why: 'Proves you didn’t read past the headline.', fix: 'Customize lines 1–2 directly to their specific brief.' },
    ],
    takeaways: [
      'Open every online bid naming the client’s exact goal—never start with a long bio.',
      'Pair 1–2 tightly matched portfolio links with 1 thoughtful scoping question.',
      'Post-call Scope Proposals prevent misunderstandings by explicitly naming Deliverables + Exclusions + Milestones.',
    ],
    assignment: {
      title: 'Live Brief Pitch & 1-Page Formal Proposal Kit',
      brief: 'Write 1 tailored <160-word marketplace pitch for a real listing + 1 complete reusable 2-Option Post-Call Proposal template.',
      deliverable: 'Short Pitch + 1-Page Proposal Template',
      submissionChecklist: ['Opens on client goal', 'Curated 1–2 matching links', 'Clear deliverables & milestones'],
    },
    quiz: {
      mcqQuestion: 'Which opening line makes a client stop and read your Upwork/email proposal?',
      mcqOptions: [
        '"Dear Sir/Madam, I have 15 certificates and read your requirements carefully."',
        '"Getting mobile visitors cleanly through your candle gift-box checkout without dropdown confusion is an easy win—here’s a 3-step fix I’d build first:"',
        '"Hello! Hire me cheap please!"',
        '"Look at my 40 random unrelated PDFs attached"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Immediate diagnosis of their concrete outcome shows true expertise in 3 seconds.',
      tfStatement: 'True or False: Sending 15 unrelated portfolio files proves more versatility than linking 2 crisp samples closely matching the client’s industry.',
      tfIsTrue: false,
      tfExplanation: 'Curating 1–2 directly relevant samples speeds client confidence without overwhelming them.',
      scenarioQuestion: 'After a discovery call, you want to share pricing cleanly while making sure a hesitant buyer has a safe smaller entry choice. What structure helps?',
      scenarioOptions: [
        'Offer Option A (Focused Phase 1 Starter Scope) alongside Option B (Full Recommended Package)',
        'Send only one massive price with zero breakdown',
        'Ask them what random number they feel like paying',
        'Skip written scope completely',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Structured options shift the conversation cleanly from "Yes/No?" to "Which tier fits right now?".',
      shortQuestion: 'Why include an "Out-of-Scope / Exclusions" note inside formal freelance proposals?',
      shortAnswer: 'It clarifies peacefully upfront what is NOT included (e.g., paid ad spend, copywriting, extra pages) so misunderstandings never explode later.',
    },
    externalKeys: ['upwork', 'canva', 'google_workspace'],
    relatedIds: ['FREE05', 'FREE08', 'PERS14'],
  },
  FREE08: {
    id: 'FREE08',
    audience: 'Freelancers calculating rates, setting packages & raising fees fairly',
    priorKnowledge: 'Helpful after PERS14 and FREE02.',
    toolAlternatives: 'Google Sheets Hourly-to-Project Rate Calculator.',
    introMeaning:
      'Pricing freelance services safely means covering your real living costs, business overhead (software/internet/taxes/unbillable admin hours), and delivered client value—rather than dividing an old salaried paycheck blindly by 160 hours.',
    whyMatters:
      'Beginners constantly underprice at 1/3 of sustainable hourly costs because they forget non-billable pitching time, taxes, equipment replacement, and sick days—leading rapidly to exhausted resentment.',
    realLifeScenario:
      'A prospect asks "How much do you charge for designing a 5-page site or monthly social pack?" and you want to answer confidently with real math behind your rate.',
    objectives: [
      'Calculate your True Minimum Sustainable Rate factoring non-billable hours, taxes, and expenses.',
      'Compare Hourly Billing vs. Fixed Project Packages vs. Monthly Retainers honestly.',
      'Protect margins against scope creep with explicit milestone pricing.',
      'Raise rates smoothly on new clients using the 20% Confidence Ladder.',
    ],
    concepts: [
      {
        title: 'Why Salaried Hourly Math Fails Freelancers',
        meaning: 'In a 40-hour week, freelancers spend ~12–15 hours marketing, quoting, invoicing, and learning—meaning only ~25 hours are genuinely billable.',
        howItWorks: 'True Floor Hourly Rate = `(Monthly Personal Need + Business Tools + Tax Buffer) ÷ Real Monthly Billable Hours`. Always build a ~25% cushion for unexpected revisions.',
        example: 'If you need ₹60,000/month post-expenses and safely bill 80 client hours monthly (plus 20% buffer/tax reserve), pricing at ₹250/hr guarantees burnout—you need ₹900–₹1,200+/hr equivalent inside clear packages.',
        terms: [
          { term: 'Billable Utilization', definition: 'The realistic fraction of work hours actually paid directly by clients (~55–65% for solo freelancers).' },
          { term: 'Fixed Project Pricing', definition: 'Quoting an upfront flat package price tied to clear deliverables rather than punishing yourself for getting faster with experience.' },
        ],
      },
      {
        title: 'Moving Toward Package & Value Pricing',
        meaning: 'Hourly billing punishes mastery (doing something in 2 hours instead of 8 pays you 4x less!). Fixed packages reward speed and quality cleanly.',
        howItWorks: 'Estimate real hours safely × Sustainable Rate + 20% buffer → present to clients strictly as a flat Project Package Fee.',
        example: 'Charging ₹12,000 cleanly for a tight 5-page launch kit rather than arguing over stopwatch minutes.',
        terms: [
          { term: 'Confidence Ladder', definition: 'Raising your quoted rate ~15–20% every 2–3 happy full-capacity clients cleanly.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Escaping Undercharging Safely',
      example:
        'Once a spreadsheet builder switched from messy hourly estimates to a ₹15,000 flat "Financial Tracking & Pricing Dashboard" package, clients gladly paid for the clear outcome while she protected hours cleanly.',
    },
    demo: {
      title: 'Calculate Your Real Baseline Floor + Package Quote in Sheets',
      tools: ['Google Sheets (free)'],
      sampleInput: 'Target monthly income + tool/internet costs + estimated hours.',
      steps: [
        'List honest Monthly Needs + Software/Internet + ~15–20% Tax & Slow-Month Reserve.',
        'Divide by REALISTIC monthly billable hours (cap around 80–100 hrs max!).',
        'Take a sample 10-hour project × True Hourly Floor × 1.25 Buffer → round cleanly into a Fixed Package Price.',
        'Write down 1 clear "50% Deposit / 50% Pre-Final Handoff" payment schedule.',
      ],
      expectedOutput: 'Working Rate Calculator + transparent 3-package price card.',
      aiPrompt: 'Walk me through building a clean Google Sheets formula calculating my freelance baseline floor hourly rate given Monthly Target [X], Expenses [Y], Tax Reserve 20%, and 85 realistic billable hours monthly.',
      troubleshooting: 'Never quote exact prices on the spot mid-phone call! Say cheerfully: "Based on everything shared, I’ll map exact scope tonight and send clean two-option pricing tomorrow by noon."',
    },
    activity: {
      title: 'The "Never Punish Speed" Package Conversion',
      objective: 'Stop charging purely by hours as skill grows.',
      scenario: 'Upgrading an existing service.',
      actions: [
        'Pick 1 service you can deliver well.',
        'Calculate conservative hours × True Floor × 1.25 buffer.',
        'Write it cleanly as a fixed Package Scope (Deliverables + Timeline + Revision limit) without exposing messy internal hour math.',
      ],
      expectedOutput: '1 fixed-scope Package Offer.',
      reflection: 'Why do clients actually *prefer* clear fixed package prices over open-ended hourly meters?',
    },
    mistakes: [
      { mistake: 'Taking target monthly salary ÷ 160 hours to set freelance rates', why: 'Ignores marketing hours, software costs, taxes, and unpaid holidays completely.', fix: 'Calculate strictly on realistic billable hours (~80–100/mo) + tax/tool overhead.' },
      { mistake: 'Never increasing rates even when booked out weeks ahead', why: 'Leaves growth stagnant and causes burnout.', fix: 'Step rates up 15–20% every 3 successful clients.' },
    ],
    takeaways: [
      'Factor non-billable admin, software, and tax reserves into your baseline rate math.',
      'Fixed Project Packages protect both client predictability and your growing efficiency.',
      'Take 24 hours after discovery calls to calculate & present clean written package options.',
    ],
    assignment: {
      title: 'Freelance Rate Calculator & 3-Package Rate Card',
      brief: 'Build a formula-driven Google Sheet calculating your Sustainable Rate + convert 1 skill into Starter/Core/Full fixed packages.',
      deliverable: 'Google Sheet Rate Calculator + Rate Card',
      submissionChecklist: ['Real billable hours cap used', 'Tax & tool buffer included', 'Clear fixed-package scope limits set'],
    },
    quiz: {
      mcqQuestion: 'Why does dividing a full-time monthly salary target by 160 hours severely underprice freelance services?',
      mcqOptions: [
        'Freelancers work 300 hours weekly',
        'It ignores unbillable prospecting/admin time, business expenses, taxes, and paid leave buffers',
        'Clients never pay hourly rates',
        'Multiplication doesn’t work online',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Solo operators typically bill only 55–65% of working hours while covering their own overhead and taxes.',
      tfStatement: 'True or False: Quoting clear Fixed Project Packages lets both clients know exact costs upfront and rewards freelancers cleanly as experience makes delivery faster.',
      tfIsTrue: true,
      tfExplanation: 'Flat outcome pricing aligns incentives around clean deliverables rather than slow clocks.',
      scenarioQuestion: 'A prospect asks midway through a quick 15-minute intro call: "Wait just tell me quickly right now—how much will this full branding + store project cost?" What protects your margins?',
      scenarioOptions: [
        '"To give an accurate fair price without padding or missing pieces, let me organize all scope notes tonight and send a clean 2-option proposal by tomorrow morning."',
        'Blurt out a super low guess in panic',
        'Hang up abruptly',
        'Double the guess randomly in anger',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Taking overnight to review scope cleanly prevents underpricing surprises.',
      shortQuestion: 'What is the "Confidence Ladder" rule for raising freelance fees safely?',
      shortAnswer: 'Increasing quoted rates modestly (~15–20%) for *new* inquiries every time you consistently deliver 2–3 happy full-capacity projects.',
    },
    externalKeys: ['google_workspace', 'stripe', 'razorpay'],
    relatedIds: ['PERS14', 'FREE07', 'FIN06'],
  },
  FREE09: {
    id: 'FREE09',
    audience: 'Freelancers wanting inbound warm leads instead of constant cold chasing',
    priorKnowledge: 'Helpful after FREE03 and CAR03.',
    toolAlternatives: 'LinkedIn, Substack/Blog, Notion, Canva.',
    introMeaning:
      'Freelancer personal branding builds visible public proof ("Build in Public" breakdowns, helpful checklists, client-problem stories) so ideal clients recognize your expertise and reach out to *you* first.',
    whyMatters:
      'Cold bidding competes against 50 strangers on price; inbound leads coming from reading your thoughtful breakdowns already trust your thinking and rarely argue over fees.',
    realLifeScenario:
      'Turning quiet client lessons and Academy builds into 2 calm weekly posts on LinkedIn/Instagram that attract warm DMs organically.',
    objectives: [
      'Adopt the "Document, Don’t Brag" approach to sharing freelance expertise publicly.',
      'Build 3 evergreen content pillars (Before/After Teardowns · Process Lessons · Practical Checklists).',
      'Optimize your social bio and pinned post strictly as a clear Inbound Funnel.',
      'Sustain visibility calmly in 90 minutes per week without dancing on camera.',
    ],
    concepts: [
      {
        title: 'Document, Don’t Brag ("Show Your Thinking Live")',
        meaning: 'You never have to boast "I am the best expert!"; simply explain *how* you solved a real layout flaw or spreadsheet error calmly in 120 words.',
        howItWorks: 'Post Pattern: Problem spotted → 3 steps you tested to fix it → Honest before/after screenshot → One helpful takeaway question.',
        example: '"Notice how shrinking checkout questions from 9 fields to 4 cut drop-off in our test sheet—here’s the exact checklist we used..."',
        terms: [
          { term: 'Inbound Lead', definition: 'A client who discovers your helpful content and messages *you* directly asking to work together.' },
          { term: 'Pinned Proof Post', definition: 'Fixing your clearest 3-sample carousel or client result permanently to the top of LinkedIn/Instagram/X.' },
        ],
      },
      {
        title: 'Bio-to-DM Zero-Friction Funnel',
        meaning: 'Every thoughtful post makes curious buyers click your name—what greets them in 2 seconds?',
        howItWorks: 'Clear Niche Headline ("Helping boutique wellness brands build clean Shopify & Canva launches") + Pinned Portfolio + Easy Booking/Email link.',
        example: 'Replacing vague emojis ("Dreamer ✨ Coffee lover ☕") in work bios with exact buyer clarity.',
        terms: [
          { term: 'Show Your Work Loop', definition: 'Weekly cadence turning daily client/practice insights into public educational micro-posts.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Inbound Inquiries Without Hard Selling',
      example:
        'Posting just 2 crisp weekly LinkedIn breakdowns of real design & UX rescues brought a beginner steady warm DMs from small startup founders within 60 days.',
    },
    demo: {
      title: 'Write 2 "Document Your Work" Posts + Polish Bio Funnel',
      tools: ['LinkedIn', 'Canva (optional clean visual)'],
      sampleInput: '1 finished project or tricky error you fixed this week.',
      steps: [
        'Draft Post 1 (Process Breakdown): Hook ("The tiny mobile detail hiding half your leads") → 3 crisp bullet insights → Friendly photo/screenshot.',
        'Draft Post 2 (Checklist Asset): Share 5 steps from an Academy workflow honestly without gatekeeping.',
        'Update your LinkedIn/Social bio line cleanly to name Who You Help + Outcome + Link.',
      ],
      expectedOutput: '2 non-salesy authority posts + optimized inbound profile funnel.',
      aiPrompt: 'Turn this real mistake I fixed on a practice project into a warm, grounded 140-word LinkedIn post sharing practical lessons without sounding boastful or spammy: [notes].',
      troubleshooting: 'Don’t wait for viral thousands of views! Even 300 views containing 2 right founders or hiring managers frequently converts directly into paid projects.',
    },
    activity: {
      title: 'The 90-Minute Batch Visibility Habit',
      objective: 'Stay consistently visible without burning daily mental energy.',
      scenario: 'Weekly solo marketing block.',
      actions: [
        'Block 60 minutes Sunday/Monday morning once a week.',
        'Write 2 short honest breakdowns based purely on real work done that week.',
        'Schedule or save drafts ready to publish Tue/Thu cleanly.',
      ],
      expectedOutput: '2 scheduled authority posts built cleanly in 1 hour.',
      reflection: 'Why does sharing an honest "Here’s a mistake we spotted and fixed" build MORE client trust than bragging endlessly?',
    },
    mistakes: [
      { mistake: 'Posting strictly vague motivational quotes unconnected to what clients hire you for', why: 'Likes feel nice but never convert into client scope calls.', fix: 'Teach concrete micro-lessons directly tied to your paid skill.' },
      { mistake: 'Gatekeeping basics afraid competitors will steal clients', why: 'Clients read tips precisely so they realize they’d rather hire *you* to do it smoothly!', fix: 'Give away your 20% playbook openly—get hired for reliable execution.' },
    ],
    takeaways: [
      'Share real process breakdowns and before/after lessons rather than generic hype quotes.',
      'Clients hire reliable thinking—giving useful tips openly proves competence effortlessly.',
      'Pair helpful posts with a crystal-clear niche bio and pinned portfolio link.',
    ],
    assignment: {
      title: 'Freelancer Inbound Visibility Pack',
      brief: 'Draft 3 authority micro-posts (Process Story, Checklist, Case Breakdown) + update your social bio funnel cleanly.',
      deliverable: '3 Draft Posts + Updated Bio Copy',
      submissionChecklist: ['Zero boastful clichés', 'Tied directly to target freelance skill', 'Clear inbound link placed in bio'],
    },
    quiz: {
      mcqQuestion: 'Which LinkedIn post is most likely to trigger an inbound freelance client inquiry?',
      mcqOptions: [
        '"Work hard silently! Happy Monday!"',
        'A crisp 140-word before/after breakdown showing how tightening 3 layout margins improved mobile readability on a candle product page',
        '"Hiring managers ignore me again!!"',
        'Sharing an unrelated viral meme',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Concrete problem-solving breakdowns demonstrate capability directly to buyers facing that same issue.',
      tfStatement: 'True or False: Explaining your 5-step process publicly makes potential clients less likely to hire you because they can try it themselves.',
      tfIsTrue: false,
      tfExplanation: 'Busy clients admire transparent experts and hire *you* to execute reliably because you proved mastery.',
      scenarioQuestion: 'Priya posts helpful UX tips weekly getting warm profile visits, yet receives zero DMs. Her bio reads: "Bookworm 📚 | Exploring life ✨". What fixes the leak?',
      scenarioOptions: [
        'Rewrite bio cleanly: "UX & Landing Page Designer helping wellness founders boost mobile signups · Portfolio & contact below" + pin case link',
        'Stop posting tips',
        'Add 10 more book emojis',
        'Make her profile private',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Warm readers must immediately see what you sell and how to hire you when clicking your name.',
      shortQuestion: 'What does "Document, Don’t Brag" mean for freelancers?',
      shortAnswer: 'Calmly sharing real projects built, bugs solved, and helpful takeaways weekly so expertise shows through proof rather than boasting.',
    },
    externalKeys: ['linkedin', 'substack', 'canva'],
    relatedIds: ['FREE03', 'CAR03', 'CRE01'],
  },
  FREE10: {
    id: 'FREE10',
    audience: 'Candidates applying specifically for full-time or contract remote jobs globally',
    priorKnowledge: 'Helpful after CAR02, PERS07, and PERS08.',
    toolAlternatives: 'Notion/Loom/Slack, speedtest/backup internet workflow.',
    introMeaning:
      'Remote job preparation proves you can thrive independently outside a physical office—mastering asynchronous documentation, clear timezone scheduling, reliable home workstation/backup internet hygiene, and global remote interview benchmarks.',
    whyMatters:
      'Remote companies reject talented applicants who seem needy for constant hand-holding or unaware of async communication norms. Showing effortless async polish wins remote-first offers fast.',
    realLifeScenario:
      'Applying for distributed startups across Europe, US, India, or APAC hiring remote talent cleanly.',
    objectives: [
      'Demonstrate the 3 top traits distributed teams hire for (Async Writing, Self-Management, Documentation).',
      'Set up a calm reliable remote workstation with power/internet contingency.',
      'Target genuine verified remote job boards while dodging fake remote task scams.',
      'Showcase remote collaboration proof clearly inside your CV and async Loom intros.',
    ],
    concepts: [
      {
        title: 'Asynchronous-First Work Habits',
        meaning: 'Distributed teams across 3+ time zones cannot sit on live Zoom calls all day; great async teammates write clear self-contained docs and 2-minute Loom videos so colleagues wake up completely unblocked.',
        howItWorks: 'Bundle full context + links + decision options inside Notion/Slack/Loom cleanly rather than sending "Can we hop on a quick call?" for small updates.',
        example: 'Recording a tight 2-minute Loom walking through prototype options so a London manager watches effortlessly over morning coffee.',
        terms: [
          { term: 'Async (Asynchronous) Work', definition: 'Collaborating smoothly without requiring everyone online in the same live call simultaneously.' },
          { term: 'Timezone Transparency', definition: 'Always stating explicit timezone labels (`3:00 PM IST / 9:30 AM UTC`) in calendars and messages.' },
        ],
      },
      {
        title: 'Home Office Reliability & Contingency Plan',
        meaning: 'Unexpected power cuts or Wi-Fi hiccups happen; remote leaders simply check whether you prepared a smooth 2-minute cellular hotspot backup.',
        howItWorks: 'Test phone hotspot tethering before interviews, keep quiet earbuds handy, and protect clean focused desk boundaries during work blocks.',
        example: 'Having a tested powerbank + mobile data hotspot means a thunderstorm never drops a live client call.',
        terms: [
          { term: 'Written-First Culture', definition: 'Documenting decisions clearly in Notion/Docs so remote teammates never miss hallway whispers.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Async Loom Intros Win Remote Interviews',
      example:
        'Attaching an optional crisp 90-second Loom screen demo alongside written remote applications lets distributed hiring managers see camera clarity, clear audio, and concise English immediately.',
    },
    demo: {
      title: 'Record a 90-Second Async Application Intro + Async Test Check',
      tools: ['Loom (free tier)', 'Phone hotspot test'],
      sampleInput: '1 target remote role + 1 portfolio artifact.',
      steps: [
        'Write a 4-line bullet script: Greeting & Timezone · Why this team’s mission fits · Quick 45-second screen walk of 1 real work proof · Warm close.',
        'Record cleanly on Loom with eye-level window light and crisp mic.',
        'Test switching laptop Wi-Fi onto mobile hotspot once so backup stays smooth forever.',
      ],
      expectedOutput: 'Rehearsed async video-intro skill + verified backup connection.',
      aiPrompt: 'Script a crisp 90-second Loom video walkthrough accompanying a remote job application for [Role], highlighting my async writing clarity and walking smoothly through 1 real project.',
      troubleshooting: 'Don’t forget explicit timezone notation ("Available 9 AM–6 PM IST, overlapping 4+ hours smoothly with EU morning")—remote recruiters love effortless overlap clarity!',
    },
    activity: {
      title: 'Convert a "Quick Call" Into an Async Update',
      objective: 'Master written remote leadership.',
      scenario: 'Explaining a layout tradeoff to a remote manager 5 hours behind.',
      actions: [
        'Write a self-contained 5-line async update presenting Option A, Option B, trade-off, and your recommendation cleanly.',
        'Attach timezone-stamped review deadline.',
      ],
      expectedOutput: 'Async decision message saving a 30-minute meeting.',
      reflection: 'Why do remote-first CEOs prize clear async writers so deeply?',
    },
    mistakes: [
      { mistake: 'Saying "Let’s meet at 4 PM" without naming IST/UTC/EST timezone', why: 'Causes constant missed calls across global teams.', fix: 'Always attach exact timezone label or send calendar invites.' },
      { mistake: 'Demanding live calls for simple status clarifications', why: 'Interrupts deep remote focus across time zones.', fix: 'Write concise clear Loom/Slack notes upfront.' },
    ],
    takeaways: [
      'Distributed companies hire heavily for sharp async writing, reliability, and clear documentation.',
      'Always label explicit time zones (`IST / UTC / EST`) in cross-border messages.',
      'Test a cellular hotspot + quiet audio backup before remote interviews.',
    ],
    assignment: {
      title: 'Remote Readiness Audit & 90-Second Loom Pitch',
      brief: 'Verify workstation/hotspot backup, craft a timezone-explicit resume/profile header, and record a 90-second async portfolio Loom.',
      deliverable: 'Remote Setup Checklist + 90-Second Async Demo Script',
      submissionChecklist: ['Backup hotspot verified', 'Explicit timezone overlap stated', 'Concise async writing sample included'],
    },
    quiz: {
      mcqQuestion: 'Which skill proves strongest readiness for a fully distributed remote team?',
      mcqOptions: [
        'Messaging "hey quick call?" 6 times a day for tiny questions',
        'Writing clear, self-contained async updates with context, options, and explicit time zones so teammates wake up completely unblocked',
        'Never turning cameras on during key kickoff calls',
        'Forgetting time zones consistently',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Async documentation clarity empowers distributed teams across borders calmly.',
      tfStatement: 'True or False: Including explicit timezone availability (e.g., IST + EU/US overlap hours) helps remote recruiters process international applications faster.',
      tfIsTrue: true,
      tfExplanation: 'Instant overlap clarity saves screening back-and-forth.',
      scenarioQuestion: 'Home Wi-Fi drops unexpectedly 10 minutes before a remote final interview. What separates a prepared candidate?',
      scenarioOptions: [
        'Switch instantaneously onto a pre-tested mobile data hotspot and keep calm presence intact',
        'Cancel permanently without emailing',
        'Panic loudly on mic',
        'Have zero backup plan',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Pre-tested simple contingency turns disasters into tiny 60-second bumps.',
      shortQuestion: 'Why do global remote companies love crisp 90-second Loom screen demos on applications?',
      shortAnswer: 'They immediately verify camera/audio reliability, clear communication, and genuine product ownership in under two minutes.',
    },
    externalKeys: ['loom', 'notion', 'linkedin'],
    relatedIds: ['PERS07', 'CAR05', 'FREE11'],
  },
  FREE11: {
    id: 'FREE11',
    audience: 'Freelancers & consultants serving overseas buyers cleanly',
    priorKnowledge: 'Helpful after FREE08, CAR11, and FREE10.',
    toolAlternatives: 'WorldTimeBuddy/Calendar, Wise/Payoneer/Razorpay/Stripe invoicing awareness, clear written contracts.',
    introMeaning:
      'Working with international clients bridges global time zones, crisp multi-cultural written communication, transparent cross-border contracts, and clean multi-currency payment & tax compliance without cultural guesswork.',
    whyMatters:
      'Serving clients in the US, Europe, UK, Singapore, or Middle East dramatically increases earning leverage—provided you handle time-zone conversions, cultural directness differences, and international payment rails cleanly.',
    realLifeScenario:
      'You win your first freelance inquiry from London or Toronto and want to manage calls, currency quotes, contracts, and invoice payouts seamlessly.',
    objectives: [
      'Schedule cross-border calls seamlessly using calendar invites and explicit time-zone conversions.',
      'Adapt gracefully across high-context vs. low-context direct international communication styles.',
      'Quote international pricing cleanly in client currency while factoring conversion/platform fees.',
      'Set up reliable cross-border invoicing milestones and save records cleanly for domestic taxes.',
    ],
    concepts: [
      {
        title: 'Cultural Communication Calibration (Direct ≠ Rude)',
        meaning: 'Many American, German, or Dutch clients write ultra-brief 2-line emails ("Needs change on slide 2, send Thu") with zero "Hope you are well" padding—they aren’t angry, just concise!',
        howItWorks: 'Don’t over-read brusque efficiency as personal rejection; reply equally concisely, warmly, and accurately while mirroring agreed milestones.',
        example: 'Reading "Let’s trim intro 30%" calmly as clear actionable editorial direction rather than personal insult.',
        terms: [
          { term: 'Low-Context Communication', definition: 'Direct, literal workplace style valuing explicit clarity over subtle indirect hints.' },
          { term: 'Cross-Border Settlement', definition: 'Receiving international client invoices legally through compliant gateways/bank SWIFT or remittance partners with clear fee math.' },
        ],
      },
      {
        title: 'Pricing & Multi-Currency Invoice Hygiene',
        meaning: 'Quoting in USD/EUR/GBP keeps things clear for foreign buyers while requiring 3–5% FX conversion fee cushions in your baseline price.',
        howItWorks: 'State currency explicitly (`$600 USD`—never ambiguous `$600` if Australian vs US), verify official bank/gateway compliance (e.g., inward remittance purpose codes / FIRA records in India), and keep PDF invoice trails cleanly for your accountant.',
        example: 'Using compliant invoice milestones (`50% USD Deposit upfront via Wise/Stripe/Razorpay International/Upwork`) so zero cash gets stuck.',
        terms: [
          { term: 'Inward Remittance Record (FIRA/FIRC)', definition: 'Official bank proof of export of services supporting legitimate tax/GST export filings cleanly.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Global Reliability Across Time Zones',
      example:
        'Using calendar invites set cleanly to both time zones, sending crisp 3-line async status notes before logging off in India, and invoicing cleanly in USD let a remote designer serve 3 EU clients seamlessly without late-night exhaustion.',
    },
    demo: {
      title: 'Draft an International Proposal Header & Time-Zone Scheduler',
      tools: ['Google Calendar (Dual Time Zone enabled)', 'Google Docs'],
      sampleInput: 'Prospective client in London (GMT/BST) or New York (EST/EDT).',
      steps: [
        'Turn on Secondary Time Zone inside Google Calendar Settings so you see both clocks side by side.',
        'Draft a 3-slot meeting suggestion showing BOTH clocks clearly ("Thu 10:00 AM GMT / 3:30 PM IST").',
        'Verify your international proposal explicitly names Currency (`USD`), Milestone Split (`50/50`), Ownership upon Final Payment, and Governing/Dispute clarity.',
      ],
      expectedOutput: 'Error-free cross-border call invite + clear USD/EUR proposal terms.',
      aiPrompt: 'Check this email scheduling an international discovery call with a UK client for clarity on time zones, warm low-friction English, and clear currency/milestone wording: [paste draft].',
      troubleshooting: 'Remember Daylight Saving Time shifts clocks by 1 hour twice a year in Europe & US while India stays constant—always send proper Google Calendar links rather than doing mental math permanently!',
    },
    activity: {
      title: 'The Dual-Clock & FX Margin Check',
      objective: 'Prevent missed calls and silent currency conversion surprises.',
      scenario: 'Quoting a $500 USD project overseas.',
      actions: [
        'Enable Dual Time Zone on your calendar app today.',
        'Check your chosen bank/payment platform’s current FX conversion + transfer fee percentage on official pricing pages.',
        'Write a clean sample invoice line showing explicit Currency (`USD`), Date Format (`18 May 2026`—never ambiguous `05/06/26`!), and Service Description.',
      ],
      expectedOutput: 'Dual-clock enabled + unambiguous date/currency invoice draft.',
      reflection: 'Why does writing "18 May 2026" eliminate dangerous US (`MM/DD`) vs UK/India (`DD/MM`) deadline mix-ups?',
    },
    mistakes: [
      { mistake: 'Writing numeric ambiguous dates like `04/05/2026` internationally', why: 'US reads April 5; UK/India reads May 4!', fix: 'Always spell month name (`04 May 2026`).' },
      { mistake: 'Skipping bank inward-remittance / FIRA documentation and tax compliance', why: 'Creates legal/tax headaches later when scaling.', fix: 'Keep clean numbered PDF invoices and consult local CA/tax norms early.' },
    ],
    takeaways: [
      'Use spelled-out dates (`18 May 2026`) and explicit currency labels (`USD`, `EUR`, `GBP`) on all cross-border docs.',
      'Direct concise feedback from international buyers is efficiency, rarely anger.',
      'Factor payment/FX gateway fees cleanly into global quotes and keep compliant remittance/tax logs.',
    ],
    assignment: {
      title: 'International Client Readiness & Invoice Template',
      brief: 'Prepare a clean cross-border Proposal + Invoice template featuring unambiguous dates, explicit currency, dual time-zone overlap notice, and fee-buffered rate.',
      deliverable: 'Cross-Border Invoice & Scheduling Kit',
      submissionChecklist: ['Spelled-out unambiguous dates', 'Explicit USD/EUR/GBP currency named', 'Gateway fee buffer verified'],
    },
    quiz: {
      mcqQuestion: 'Which deadline format eliminates accidental month/day confusion between US and UK/Indian clients?',
      mcqOptions: [
        '`06/07/2026`',
        '`06 Jul 2026` (spelled-out month name)',
        '`6-7-26`',
        '"Next month sometime"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Writing the short month name makes deadlines 100% unmistakable globally.',
      tfStatement: 'True or False: If an overseas client replies in just 6 direct words ("Looks good, please tweak header left"), they are almost certainly furious at you.',
      tfIsTrue: false,
      tfExplanation: 'Many low-context business cultures value concise brief replies—avoid reading anger into efficiency.',
      scenarioQuestion: 'A London client asks to book a review call next Wednesday. Why rely on a shared Google Calendar invite + spelled-out dual clocks?',
      scenarioOptions: [
        'Prevents Daylight Saving Time shifts and 1-hour math mistakes completely',
        'Makes emails longer unnecessarily',
        'Hides your availability',
        'Blocks Google Meet',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Calendar software handles seasonal Daylight Saving transitions automatically.',
      shortQuestion: 'Why keep numbered PDF invoices and inward bank remittance records cleanly saved when earning foreign currency?',
      shortAnswer: 'To prove legitimate service export cleanly for local income tax, GST compliance, and financial audits.',
    },
    externalKeys: ['stripe', 'razorpay', 'google_workspace'],
    relatedIds: ['CAR11', 'FREE10', 'FIN09'],
  },
  FREE12: {
    id: 'FREE12',
    audience: 'Active freelancers moving from random feast-or-famine gigs to steady stability',
    priorKnowledge: 'Helpful after FREE06–FREE08.',
    toolAlternatives: 'Notion/Sheets Retainer & Emergency Runway Tracker.',
    introMeaning:
      'Building a sustainable freelance career cures the stressful feast-and-famine rollercoaster—converting one-off projects into predictable recurring retainers, maintaining a 3-month income buffer, keeping outreach warm even when busy, and preventing solo burnout.',
    whyMatters:
      'Most freelancers burn out in Year 1 because they stop pitching completely whenever 1 big project arrives, wake up with zero pipeline the day it ends, and forget taxes or rest.',
    realLifeScenario:
      'You finished 3 great client gigs, feel exhausted, and suddenly notice next month’s calendar is blank.',
    objectives: [
      'Recognize and fix the classic Feast-or-Famine pipeline cycle.',
      'Design gentle Monthly Retainer offers for happy past clients.',
      'Maintain a 3-to-6 Month Smooth Income Runway Buffer separating business cash from personal spending.',
      'Protect mental wellness, boundaries, and continuous skill renewal long term.',
    ],
    concepts: [
      {
        title: 'Solving Feast-or-Famine With the "2-Hours Weekly Pipeline" Rule',
        meaning: 'Never drop outreach to zero during busy months—2 quiet hours weekly sharing work and checking in with past clients guarantees steady warm bookings ahead.',
        howItWorks: 'Even in busy weeks, spend Friday 10–12 AM posting 1 lesson, updating 1 portfolio piece, and sending 2 warm check-ins to favorite past clients.',
        example: 'Sending a breezy check-in 45 days post-project ("Hope the autumn campaign is rolling great! Opening two October slots next week if any seasonal banners help").',
        terms: [
          { term: 'Feast-or-Famine Cycle', definition: 'Alternating between exhausted overwork and panic-stricken dry months caused by stopping outreach whenever busy.' },
          { term: 'Income Smoothing Buffer', definition: 'Keeping 3+ months of basic living costs in a separate savings cushion so slow seasonal months never cause bad desperation deals.' },
        ],
      },
      {
        title: 'Transitioning One-Off Buyers Into Calm Monthly Retainers',
        meaning: 'Finding 4 steady recurring clients paying ₹20k/month beats hunting 16 new strangers monthly.',
        howItWorks: 'Spot ongoing monthly needs right after finishing a great launch (monthly social maintenance, monthly newsletter formatting, ongoing prototype updates) and propose a bounded flat retainer.',
        example: 'Offering "4 Monthly Carousels + Newsletter Polish — Flat ₹X/month, unused hours don’t hoard unfairly".',
        terms: [
          { term: 'Retainer Scope Cap', definition: 'Clear monthly boundaries ensuring retainers feel cozy rather than endless on-call slavery.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Three Steady Retainers Replace Chaos',
      example:
        'A designer turned 2 past launch clients into simple 10-hour/month creative maintenance retainers, covering 70% of fixed monthly bills cleanly before picking exciting new studio builds.',
    },
    demo: {
      title: 'Design a Retainer Offer + Income-Smoothing Reserve Sheet',
      tools: ['Google Sheets', 'Google Docs'],
      sampleInput: 'A past client you delivered a strong one-off project for.',
      steps: [
        'Draft a 1-paragraph Retainer Upgrade Proposal pitched cleanly around ongoing continuity ("Keeping your monthly drops effortless...").',
        'Set explicit monthly deliverable caps + 48-hour response norm (never 24/7 WhatsApp panic!).',
        'Map a simple Google Sheet showing Fixed Monthly Salary Draw paid to yourself vs Business Buffer Retained.',
      ],
      expectedOutput: 'Repeatable retainer offer sheet + smoothed personal-draw cash structure.',
      aiPrompt: 'Suggest 3 natural recurring monthly retainer offers I can propose respectfully to a satisfied client right after finishing a one-off [website / brand kit / Notion system] build.',
      troubleshooting: 'Don’t leave retainer hours un-capped ("Unlimited updates all month!"). Always specify exact outputs per month plus clean business-hour turnarounds.',
    },
    activity: {
      title: 'Past-Client Reconnect Sprint',
      objective: 'Turn completed goodwill into predictable ongoing income.',
      scenario: 'Warm list of contacts/past helpers.',
      actions: [
        'Write a crisp non-pushy "Checking in + Sharing October/Monthly Availability" note.',
        'Set a permanent recurring weekly 90-minute "CEO Hour" on your calendar for pipeline, invoicing, and skill learning.',
      ],
      expectedOutput: 'Weekly CEO Hour locked + polite check-in template.',
      reflection: 'How does separating a steady "Monthly Paycheck Draw" from uneven freelance deposits reduce personal money stress?',
    },
    mistakes: [
      { mistake: 'Spending every single rupee of a huge project month without saving for slow months & taxes', why: 'Turns normal seasonal dips into panic emergencies.', fix: 'Pay yourself a modest fixed monthly draw; hold surplus inside your Business Buffer.' },
      { mistake: 'Promising 24/7 instant replies inside retainers', why: 'Burns out solo earners quickly.', fix: 'Guarantee clear weekday business-hour turnarounds.' },
    ],
    takeaways: [
      'Protect 2 weekly CEO hours for visibility and warm past-client notes—never drop pipeline to zero.',
      'Recurring capped retainers stabilize freelance cash flow faster than chasing endless one-off projects.',
      'Pay yourself a calm steady draw while keeping 3+ months cushion and taxes untouched.',
    ],
    assignment: {
      title: 'Sustainable Freelance Stability Plan',
      brief: 'Create 1 clean Capped Monthly Retainer offer sheet + 1 Income Smoothing Tracker + your weekly CEO Hour block.',
      deliverable: 'Retainer Offer + Smoothing Sheet',
      submissionChecklist: ['Monthly deliverable cap clear', 'Business-hour SLA specified', 'Income buffer & tax reserve separated'],
    },
    quiz: {
      mcqQuestion: 'What causes the painful "Feast-or-Famine" freelance cycle most often?',
      mcqOptions: [
        'Having polite clients',
        'Stopping all marketing and networking whenever busy with one client, leaving zero pipeline when it finishes',
        'Using invoices',
        'Taking weekends off',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Consistent 90-minute weekly visibility keeps future slots booked smoothly.',
      tfStatement: 'True or False: Offering "Unlimited 24/7 requests" is the smartest way to price a monthly freelance retainer.',
      tfIsTrue: false,
      tfExplanation: 'Uncapped 24/7 promises destroy profitability and mental health—cap outputs cleanly and set business-hour turnarounds.',
      scenarioQuestion: 'Priya earned ₹1,40,000 in May (double her usual month) and immediately bought luxury items leaving zero extra savings—then panicked in slow July. What habit fixes this?',
      scenarioOptions: [
        'Pay herself a fixed steady monthly draw (say ₹60k) every month while leaving May surpluses in a Business Runway & Tax Reserve',
        'Quit freelancing in July',
        'Never raise rates',
        'Spend July credit cards',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Income smoothing creates calm stability even across uneven freelance invoices.',
      shortQuestion: 'Why does pitching 1 recurring monthly retainer beat chasing 4 separate random one-off clients?',
      shortAnswer: 'Zero extra selling time each month, deeper familiarity with client style, and predictable baseline income.',
    },
    externalKeys: ['notion', 'google_workspace', 'stripe'],
    relatedIds: ['FREE08', 'FIN05', 'FIN08'],
  },
  CRE13: {
    id: 'CRE13',
    audience: 'Freelance writers, designers, video creators & niche educators',
    priorKnowledge: 'Helpful after DES03, FREE02, and MKT05.',
    toolAlternatives: 'Substack, Gumroad (free to list), Canva Media Kit.',
    introMeaning:
      'Creator & Content Monetization expands beyond trading hours 1-for-1—combining freelance creative services with ethical Brand Sponsorships, sellable Digital Goods (guides, templates, zines), and small supportive Memberships.',
    whyMatters:
      'Even creators with 1,000–3,000 truly engaged niche followers (micro-creators!) build meaningful side income when they solve real problems cleanly rather than waiting passively for millions of viral views.',
    realLifeScenario:
      'You already post helpful design tips, study notes, or lifestyle routines and want to monetize ethically via a small Gumroad template or transparent brand media kit.',
    objectives: [
      'Compare 4 realistic creator income pillars (Services, Digital Goods, Ethical Brand Partnerships, Reader Memberships).',
      'Calculate fair micro-creator sponsorship deliverables without getting exploited by "free-gifted-product-only" pitches.',
      'Validate and launch a tiny ₹199–₹999 Digital Resource before spending months writing a huge course.',
      'Disclose every sponsored partnership clearly and honestly (#Ad / Paid Partnership).',
    ],
    concepts: [
      {
        title: 'You Don’t Need 100k Followers to Earn Cleanly',
        meaning: 'Targeted niche trust (e.g., 800 women interested in Notion study systems or clean skincare labels) beats 80,000 unfocused meme followers.',
        howItWorks: 'Launch 1 helpful low-friction Digital Good solving the exact question DMs keep asking you, OR assemble clear Media Kit packages pairing authentic educational demos with transparent brand sponsors.',
        example: 'Selling a crisp editable Canva Portfolio Kit on Gumroad alongside paid freelance setup options.',
        terms: [
          { term: 'True Fans / Micro-Audience', definition: 'A small, engaged niche audience that actively reads, saves, and trusts your real recommendations.' },
          { term: 'Sponsor Disclosure', definition: 'Transparently labeling paid/gifted brand collaborations (`#Ad` / `Sponsored`) per honesty & platform rules.' },
        ],
      },
      {
        title: 'Fair Brand Deal Boundaries & Usage Rights',
        meaning: 'Free product samples never pay rent when a brand demands 3 custom Reels + usage rights for ads!',
        howItWorks: 'Only accept gifted trades if *genuinely delighted* with zero forced script demands—or quote fair production + ad-usage licensing fees on real paid briefs.',
        example: 'Saying warmly: "Happy to review honestly with zero posting obligation if you send a sample—or for dedicated campaign deliverables and ad-whitelisting, here is my Media Kit rate card!"',
        terms: [
          { term: 'Usage / Whitelisting Rights', definition: 'Extra permission allowing a brand to run paid ads behind your face/video—always licensed separately for clear duration.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Editorial + Product Monetization',
      example:
        'Using the BELLA CULT & Academy creative model: pairing thoughtful editorial guides with clean downloadable flat-plan or Notion starter kits blends freelance skills and scalable digital products safely.',
    },
    demo: {
      title: 'Draft a Micro-Creator Offer Ladder + Brand Deal Reply Script',
      tools: ['Google Docs', 'Gumroad (explore free setup)'],
      sampleInput: 'Niche: Career-returner productivity OR minimalist skincare/lifestyle creator.',
      steps: [
        'Write 3 rungs of a clean Value Ladder: Free Weekly Tip → Tiny ₹299/5$ Digital Kit → Higher-Touch 1:1 Service or Paid Brand Package.',
        'Draft 2 crisp Sponsorship boundaries: Transparent `#Ad` pledge + separate charge for paid ad usage rights.',
        'Draft a polite reply converting a "Free Gifted Post Demand" email into a paid Rate Card introduction.',
      ],
      expectedOutput: 'Balanced monetization map + professional brand-deal script.',
      aiPrompt: 'Suggest 3 crisp, low-friction $9–$19 digital starter products a beginner creator in [niche] could build in one weekend based on audience questions, avoiding bloated 40-hour courses.',
      troubleshooting: 'Never promote questionable financial schemes, fake health claims, or sketchy apps just for quick sponsorship cash—one dishonest promotion destroys years of audience trust.',
    },
    activity: {
      title: 'Spot the Digital Product Hiding in Your DMs',
      objective: 'Build what people actually ask for.',
      scenario: 'Turning recurring questions into scalable products.',
      actions: [
        'Write down 3 questions peers or followers ask you repeatedly.',
        'Pick 1 question solvable via a crisp template, checklist, or 10-page mini-guide.',
        'Sketch its clean Gumroad product page headline + 3 bullet promises.',
      ],
      expectedOutput: '1 audience-validated Digital Product concept.',
      reflection: 'Why does building a 1-weekend helpful template beat hiding for 6 months building a 40-video course nobody asked for yet?',
    },
    mistakes: [
      { mistake: 'Promoting unvetted products or hiding `#Sponsored` tags', why: 'Erodes reader trust and violates ad standards.', fix: 'Promote strictly brands you’d recommend to your sister and disclose clearly.' },
      { mistake: 'Giving brands perpetual global paid-ad rights to your face inside a tiny barter email', why: 'Gives away unlimited commercial rights for pennies.', fix: 'Limit gifted collaborations or explicitly scope usage time.' },
    ],
    takeaways: [
      'Micro-creators earn reliably by pairing high niche trust with focused digital templates, services, or vetted brand deals.',
      'Only promote legitimate vetted brands and label `#Ad` / paid partnerships clearly.',
      'Protect commercial ad-usage rights separately from standard organic post fees.',
    ],
    assignment: {
      title: 'Creator Monetization Ladder & Brand Deal Policy',
      brief: 'Map your Free → Digital Kit → Service/Sponsor ladder and draft your Brand Collaboration Terms & Gifted-Swap Reply.',
      deliverable: 'Monetization Ladder + Brand Collaboration Terms',
      submissionChecklist: ['Audience-driven mini-product identified', 'Clear #Ad transparency policy', 'Usage rights noted separately'],
    },
    quiz: {
      mcqQuestion: 'A skincare startup offers a ₹600 sample bottle demanding 2 full edited Reels PLUS 12-month paid Meta ad usage rights for free. What handles this smartly?',
      mcqOptions: [
        'Sign immediately out of excitement',
        'Politely clarify that gifted samples carry no guaranteed deliverables, and share your fair paid campaign & ad-usage rate card',
        'Say rude insults',
        'Delete your Instagram',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Separating casual gifting from paid production and ad-licensing protects creator labor respectfully.',
      tfStatement: 'True or False: Micro-creators with 1,500 loyal niche readers can often monetize helpful targeted templates cleanly without needing a million followers.',
      tfIsTrue: true,
      tfExplanation: 'Deep trust around specific problems drives high conversion even in cozy communities.',
      scenarioQuestion: 'You receive a paid fee to review an online tool. What ethical habit protects both readers and compliance rules?',
      scenarioOptions: [
        'Share honest balanced pros/cons and disclose `#Sponsored` / `#Ad` clearly upfront',
        'Hide the paid sponsorship pretending you stumbled across it randomly',
        'Exaggerate fake results',
        'Never mention limitations',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Honest transparent disclosure preserves lasting reader loyalty.',
      shortQuestion: 'Why launch a clean weekend digital checklist or Notion template before spending months building a giant course?',
      shortAnswer: 'It tests real buyer willingness to pay rapidly in days rather than risking months on an unvalidated huge product.',
    },
    externalKeys: ['gumroad', 'substack', 'canva'],
    relatedIds: ['CRE14', 'PROD04', 'MKT11'],
  },
  CRE14: {
    id: 'CRE14',
    audience: 'Graduating Dept 05 freelancers & creators ready to pitch clients & brands',
    priorKnowledge: 'Combines skills from FREE01–FREE13.',
    toolAlternatives: 'Canva (Media Kit PDF), Notion/Framer Showcase.',
    introMeaning:
      'Your Department 05 Capstone integrates everything into two real client-converting assets: a Multi-Format Creator/Freelancer Showcase linking real proof, and a crisp 2-to-3 Page Service Media Kit listing offers, packages, boundaries, and instant booking links.',
    whyMatters:
      'When an inbound agency, brand sponsor, or overseas client says "Looks awesome—send over your media kit and rates!", replying in 60 seconds with a clean polished showcase closes opportunities effortlessly.',
    realLifeScenario:
      'Pitching freelance retainers, creator sponsorships, or international remote contracts cleanly in one single impressive link.',
    objectives: [
      'Unite 3 niche-focused proof samples across varied formats (visual, written, or workflow/demo) cleanly.',
      'Design a tidy 2–3 page PDF/Web Service Media Kit with clear Offer Tiers and Process.',
      'Include transparent working terms (Deposits, Revisions, Time Zones, Contact Links).',
      'Verify every internal/external link smoothly across desktop, phone, and Incognito view.',
    ],
    concepts: [
      {
        title: 'Anatomy of a Conversion-Ready Media Kit (2–3 Clean Pages)',
        meaning: 'Brands and busy clients don’t read 14-page resumes—they scan 3 tidy pages answering Who, Proof, Packages, and How to Start.',
        howItWorks: 'Page 1: Positioning Bio, Audience/Specialty Highlights & Contact; Page 2: 3 Multi-Format Proof Snapshots with short Problem→Result notes; Page 3: 3-Tier Service Packages, Clear Scope Rules & CTA.',
        example: 'Exporting a lightweight `<4 MB` clickable PDF alongside a live Notion link so buyers open easily on any device.',
        terms: [
          { term: 'Media Kit', definition: 'Compact 2–3 page visual overview showcasing capabilities, audience insights, proof samples, and transparent package tiers.' },
        ],
      },
      {
        title: 'Link Verification & Mobile Stress Check',
        meaning: 'Broken clickable PDF buttons or missing `https://` prefixes ruin great kits right at the finish line.',
        howItWorks: 'Test clicking EVERY email, LinkedIn, sample, and calendar link inside your final exported PDF on both laptop and phone.',
        example: 'Using clean full URLs alongside clickable hyperlinked buttons so print or restricted PDF viewers never strand readers.',
        terms: [
          { term: 'Clickable Asset Test', definition: 'Opening the final exported file independently to verify every embedded link routes cleanly.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Ready-to-Pitch Freelancer & Creator Showcase',
      example:
        'Combining an Academy capstone prototype/carousel, one written guide, and a clear 3-tier Media Kit turns learners straight into pitch-ready independent professionals.',
    },
    demo: {
      title: 'Assemble & Test Your 3-Page Service Media Kit in Canva',
      tools: ['Canva (A4 PDF Standard)', 'Notion/Portfolio link'],
      sampleInput: 'Your chosen primary freelance/creator niche + 3 best samples.',
      steps: [
        'Page 1 (Identity): Clean portrait/mark, exact Value Statement, Core Tools & Time-Zone Clarity, clickable Email/LinkedIn.',
        'Page 2 (Proof Showcase): 3 tidy boxes showing distinct formats (e.g., Carousel Sample + Editorial/Copy Sample + Live Workflow/Demo Link).',
        'Page 3 (Packages & Terms): 3 clear Packages (Starter / Core / Retainer), 50% milestone & 2-revision policy, and "Book Intro Chat / Email Me" link.',
        'Export PDF Standard, check file size (<5 MB), and test clicking every link on your phone.',
      ],
      expectedOutput: 'Client-ready 3-page clickable Media Kit + Showcase link.',
      aiPrompt: 'Review my Media Kit Page 1 positioning bio and 3 package titles for a freelance [niche]: [paste text]. Tighten fluff, confirm clear buyer benefits, and suggest 1 smart FAQ line.',
      troubleshooting: 'Watch Canva PDF export sizes! Massive uncompressed 35 MB PDFs fail inside Gmail/WhatsApp uploads—compress heavy background photos gently or pick clean vector shapes.',
    },
    activity: {
      title: 'The 60-Second Cold Recipient Review',
      objective: 'Test clarity through a busy client’s eyes.',
      scenario: 'Final Capstone check.',
      actions: [
        'Send your exported PDF/Link to 1 peer or test on your own phone.',
        'Ask: "In 30 seconds, what service do I sell, what does Starter cost/cover, and how do you book me?"',
        'Fix any hidden contact link or tiny text immediately.',
      ],
      expectedOutput: 'Mobile & peer verified Showcase Media Kit.',
      reflection: 'How confident does having a polished 3-page kit sitting ready in Drive make pitching feel?',
    },
    mistakes: [
      { mistake: 'Exporting a sluggish 45 MB PDF that breaks client inbox attachments', why: 'Oversized uncompressed photos freeze downloads.', fix: 'Keep PDFs crisp and under 5 MB.' },
      { mistake: 'Forgetting clickable links inside Canva buttons', why: 'Pretty fake buttons people can’t tap feel frustrating.', fix: 'Attach real live `https://` or `mailto:` links and test every single one.' },
    ],
    takeaways: [
      'Your 3-page Media Kit + Showcase unites identity, varied multi-format proof, and clean package options in one fast-loading hub.',
      'Always test every embedded link and verify file weight (<5 MB) on your smartphone.',
      'Clear packages + honest terms invite serious international and local buyers immediately.',
    ],
    assignment: {
      title: 'Dept 05 Capstone: Creator Showcase & Service Media Kit',
      brief: 'Finalize and export your 3-page clickable Service Media Kit + live Showcase hub displaying 3 multi-format proofs and transparent package terms.',
      deliverable: '3-Page Clickable Media Kit PDF + Live Showcase Link',
      submissionChecklist: ['3 multi-format proofs included', 'Clear 3-tier packages & terms', 'All links tested live on phone (<5 MB PDF)'],
    },
    quiz: {
      mcqQuestion: 'Which detail MUST be checked right after exporting your 3-page Canva Media Kit PDF before pitching clients?',
      mcqOptions: [
        'Adding 12 glitter stickers',
        'Clicking every embedded portfolio/email link independently and verifying file size loads cleanly on phones (<5 MB)',
        'Password-locking it randomly',
        'Removing contact information',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Working links and nimble mobile-friendly file size ensure prospects connect cleanly.',
      tfStatement: 'True or False: Keeping clear package tiers and deposit/revision expectations inside a Media Kit saves repetitive back-and-forth negotiations.',
      tfIsTrue: true,
      tfExplanation: 'Clear upfront expectations attract aligned respectful buyers and repel tire-kickers.',
      scenarioQuestion: 'A brand loves your portfolio on mobile and asks for your rate sheet immediately, so you email a 42 MB uncompressed PDF that bounces from their inbox. What happened?',
      scenarioOptions: [
        'Oversized unoptimized images inflated the PDF beyond normal email attachment limits',
        'Brands hate PDFs forever',
        'Rates were too clear',
        'Canva deleted numbers',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Compressing images or sharing a crisp `<5 MB` PDF + live web showcase guarantees instant smooth viewing.',
      shortQuestion: 'What 3 pages cleanly structure an effective Freelancer & Creator Service Media Kit?',
      shortAnswer: 'Page 1: Niche Positioning & Contact; Page 2: 3 Multi-Format Proof Cases; Page 3: Clear Service Packages, Working Terms & Next Step CTA.',
    },
    externalKeys: ['canva', 'notion', 'linkedin'],
    relatedIds: ['FREE03', 'FREE08', 'MKT03'],
  },
};
