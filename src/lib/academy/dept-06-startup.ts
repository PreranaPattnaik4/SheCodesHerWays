import { TopicBlueprint } from './blueprint-types';

export const DEPT_06_BLUEPRINTS: Record<string, TopicBlueprint> = {
  ENT01: {
    id: 'ENT01',
    audience: 'Aspiring women founders, solo builders & side-hustle starters',
    priorKnowledge: 'Zero business background needed.',
    toolAlternatives: 'Notion or Google Docs Founder Journal.',
    introMeaning:
      'An entrepreneurial mindset isn’t reckless gambling or shouting hustle clichés—it is practical ownership, spotting fixable frustrations around you, and taking small reversible "calculated experiments" to test real solutions without betting your family’s savings.',
    whyMatters:
      'Many women stay stuck thinking entrepreneurship requires giant family capital, an MBA, or fearless personality traits—when true venture building starts calmly with tiny low-risk tests from your desk.',
    realLifeScenario:
      'You keep noticing an unsolved problem in your community or industry and hesitate wondering "Do I have what it takes to start small?"',
    objectives: [
      'Separate reckless all-in gambling from smart, small-step Calculated Risk.',
      'Compare Employee vs. Freelancer vs. Venture Builder ownership models.',
      'Practice reframing "Wait for permission/perfection" into "Run a small 7-day test".',
      'Identify your Personal Founder Constraints (time, modest starter budget, risk ceiling).',
    ],
    concepts: [
      {
        title: 'Affordable Loss Principle (Calculated Risk Done Calmly)',
        meaning: 'Smart first-time founders never bet money they cannot afford to lose; they ask: "What tiny ₹2,000 + 10-hour test proves whether real strangers care?"',
        howItWorks: 'Define strict Affordable Loss upfront (max cash & weeks allowed for test #1) → Run low-cost pilot → Decide cleanly from real buyer evidence.',
        example: 'Testing 10 sample candles with friends and 1 local pop-up stall before leasing a warehouse or printing 5,000 boxes.',
        terms: [
          { term: 'Calculated Risk', definition: 'Taking bounded, small-loss experiments that unlock big learning while keeping financial safety nets intact.' },
          { term: 'Affordable Loss', definition: 'The maximum time and modest cash you are peacefully willing to risk on Experiment #1 without hurting life stability.' },
        ],
      },
      {
        title: 'Agency Over Waiting for Permission',
        meaning: 'Ownership means moving toward blockers curiously ("How might we solve this cleanly with what we have right now?") rather than waiting for ideal conditions.',
        howItWorks: 'Turn one complaint you voiced this week into a 1-hour tiny solution draft.',
        example: 'Using free Google Forms and Canva today instead of waiting months for custom investors.',
        terms: [
          { term: 'Effectuation', definition: 'Starting flexibly with your current skills, contacts, and accessible resources rather than waiting for huge external capital.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Applying Affordable Loss in Brand Concepting (CARMEN)',
      example:
        'As a learning venture model, starting small with small-batch formulation test pours before locking expensive custom glass molds exemplifies Affordable Loss entrepreneurship.',
      ventureTieIn: {
        brandId: 'carmen',
        brandName: 'CARMEN',
        statusNote: 'Learning Example',
        application: 'Testing small fragrance batches and cost sheets first protects cash before scaling packaging inventory.',
      },
    },
    demo: {
      title: 'Define Your Personal Affordable Loss Boundary + Tiny Test',
      tools: ['Google Docs / Founder Journal'],
      sampleInput: 'Side-venture curiosity with ₹5,000 max test budget & 8 hrs/week.',
      steps: [
        'Write down your honest 3 Boundaries: Weekly Hours Available, Strict Cash Test Ceiling, Monthly Safety Net untouched.',
        'List 3 everyday annoyances you heard friends complain about recently.',
        'Pick 1 and ask: "How could I test solving this with under ₹1,000 this weekend?"',
      ],
      expectedOutput: 'Clear personal safety guardrails + 1 low-risk starter experiment.',
      aiPrompt: 'Act as a practical women’s startup mentor. Here are my constraints ([X] hours/week, max [budget], interest in [topic]). Suggest 3 tiny zero-debt startup experiments I could run in 14 days without quitting my stability.',
      troubleshooting: 'Don’t confuse being bold with draining emergency savings! Calm bounded safety nets actually let founders think much sharper long term.',
    },
    activity: {
      title: 'Turn One Complaint Into a Micro-Experiment',
      objective: 'Shift from passive consumer thinking to active builder curiosity.',
      scenario: 'Daily life observation.',
      actions: [
        'Notice 2 everyday bottlenecks (confusing local booking, missing clean product info, messy freelancer tracking).',
        'Write a 3-sentence "What if there existed a simple..." prototype sketch.',
        'Ask 2 people if that annoyance wastes their time too.',
      ],
      expectedOutput: '2 problem notes + 1 mini conversation logged.',
      reflection: 'Did capping your test risk upfront make starting feel surprisingly peaceful?',
    },
    mistakes: [
      { mistake: 'Quitting steady income or taking high-interest debt on Day 1 for an untested idea', why: 'Extreme unnecessary stress impairs judgment.', fix: 'Validate demand cheaply on the side using Affordable Loss tests.' },
      { mistake: 'Waiting 2 years for "perfect expertise" before running a small test', why: 'Real startup confidence comes strictly from live experiments.', fix: 'Run tiny 7-day tests early.' },
    ],
    takeaways: [
      'Great founders take bounded Calculated Risks—never reckless all-in gambles.',
      'Start with what you already know, who you already know, and modest Affordable Loss ceilings.',
      'Every large company begins with small calm experiments testing real frustrations.',
    ],
    assignment: {
      title: 'Founder Constraints & First Calculated Experiment Card',
      brief: 'Lock your personal Affordable Loss bounds (time, cash, safety net) and log 3 real-world problems spotted this week.',
      deliverable: 'Founder Boundary Card + 3 Problem Sparks',
      submissionChecklist: ['Personal emergency fund protected', 'Affordable Loss ceiling explicit', '3 observed real frustrations listed'],
    },
    quiz: {
      mcqQuestion: 'How does the "Affordable Loss" mindset guide smart beginner founders?',
      mcqOptions: [
        'Borrow huge debt immediately before talking to customers',
        'Cap test time and cash cleanly at what you can peacefully afford while learning fast from real buyers',
        'Avoid testing anything publicly',
        'Wait 5 years for an MBA first',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Limiting early risk preserves runway and peace of mind while unlocking market truth.',
      tfStatement: 'True or False: You must quit your job or take heavy loans before you are allowed to test a small business idea.',
      tfIsTrue: false,
      tfExplanation: 'Most smart founders test customer demand leanly on nights/weekends long before big commitments.',
      scenarioQuestion: 'Kavya wants to start an artisan snack brand and is tempted to spend ₹3,00,000 printing custom metal tins on Day 1. What calculates risk smarter?',
      scenarioOptions: [
        'Sell 25 small trial packs with simple clean sticker labels to local offices/friends first to test taste and repeat orders',
        'Print 10,000 metal tins blind',
        'Rent a giant warehouse immediately',
        'Skip food safety checks',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Testing small batches confirms demand and recipe polish before heavy fixed spending.',
      shortQuestion: 'What is the practical difference between reckless gambling and entrepreneurial Calculated Risk?',
      shortAnswer: 'Calculated risk runs small, affordable, reversible experiments designed to test assumptions and gather buyer data before committing major capital.',
    },
    externalKeys: ['startup_india', 'notion'],
    relatedIds: ['ENT02', 'ENT03', 'FIN02'],
  },
  ENT02: {
    id: 'ENT02',
    audience: 'Founders looking for viable startup and small business ideas grounded in real unmet pain',
    priorKnowledge: 'Helpful after ENT01.',
    toolAlternatives: 'Google Trends (trends.google.com), Observation Journal, Reddit/Reviews/Local Communities.',
    introMeaning:
      'Finding real problems worth solving means hunting where people already waste time, duct-tape messy workarounds, or silently pay poorly—especially in underserved niches where existing giant brands ignore everyday women, Tier-2/3 buyers, or solo creators.',
    whyMatters:
      'The #1 reason startups fail isn’t bad code or ugly logos—it is building something nobody cared strongly enough to pay for or switch habits to adopt ("solution in search of a problem").',
    realLifeScenario:
      'Instead of forcing a flashy sci-fi brainstorm, you want grounded ways to spot profitable unmet needs right under your nose.',
    objectives: [
      'Spot the 4 unmistakable clues of genuine urgent problems (Workarounds, Complaints, Time Waste, Repeated Mistakes).',
      'Analyse 1-star and 3-star reviews of existing products to uncover underserved gaps.',
      'Research preliminary search curiosity calmly using Google Trends.',
      'Separate mild "Mild Annoyance" problems from urgent "Hair-on-Fire" buyer needs.',
    ],
    concepts: [
      {
        title: 'Hunting "Ugly Workarounds" & 3-Star Reviews',
        meaning: 'When people link 4 messy spreadsheets + sticky notes + manual WhatsApp reminders together, they are practically begging for a cleaner fix; similarly, 3-star reviews say "Love the scent, hate the leaky bottle!"',
        howItWorks: 'Check: 1) Communities/forums you belong to; 2) 2-to-4-star marketplace reviews ("I wish it included..."); 3) What tasks busy peers pay assistants or complain about weekly.',
        example: 'Reading botanical skincare reviews revealing sensitive skin shoppers hate overwhelming synthetic fragrance + unreadable tiny labels—shaping ESSÉNORA’s clarity-first positioning!',
        terms: [
          { term: 'Underserved Segment', definition: 'Real buyers ignored or poorly served by lazy one-size-fits-all mainstream offerings.' },
          { term: 'Ugly Workaround', definition: 'Clumsy manual patchwork people endure today proving an acute active problem exists.' },
        ],
      },
      {
        title: 'Vitamin vs. Painkiller Problems',
        meaning: 'Nice-to-have "vitamins" get delayed forever; sharp "painkillers" solving money loss, lost time, health/skin distress, or embarrassment sell fast.',
        howItWorks: 'Check Frequency × Intensity × Current Spend: do people currently spend time or money trying to fix this problem today?',
        example: 'A quick invoice tracker saving freelancers late payments acts like a painkiller; a random quote wall-app acts like a vitamin.',
        terms: [
          { term: 'Painkiller Need', definition: 'Urgent recurring friction people already spend money/hours trying to resolve.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Spotting Gaps via Reviews & Daily Life (ESSÉNORA)',
      example:
        'Studying honest buyer complaints around skincare—confusing ingredient hype and irritated sensitive skin—illustrates how real unmet customer pain shapes focused positioning.',
      ventureTieIn: {
        brandId: 'essenora',
        brandName: 'ESSÉNORA',
        statusNote: 'Learning Example',
        application: 'Review mining highlights exact buyer frustrations (unclear labels, harsh fragrances) worth solving cleanly.',
      },
    },
    demo: {
      title: 'Run a 20-Minute Review Mine & Google Trends Check',
      tools: ['Google Trends (trends.google.com)', 'Any major e-commerce/app review section'],
      sampleInput: 'One category you care about (skincare, home fragrance, remote tools, student prep).',
      steps: [
        'Pick 2 popular existing products/apps in your target niche and read twenty 2-star to 4-star public reviews.',
        'Copy exact recurring complaints ("Too complicated", "Breaks easily", "Confusing for India") into a doc.',
        'Check search interest stability in Google Trends across your target country/region.',
        'Write 3 sharp "How might we solve [exact verified friction] for [specific underserved user]?" problem statements.',
      ],
      expectedOutput: '3 evidence-backed problem statements rooted in real buyer complaints.',
      aiPrompt: 'I analyzed customer complaints in [category] and spotted these 3 recurring pains: [list]. Help me turn each into a sharp problem statement specifying Who struggles, Why current tools fail, and What measurable cost it creates.',
      troubleshooting: 'Never fall in love with your first solution yet! Stay obsessively focused on understanding the *problem* deeply first.',
    },
    activity: {
      title: 'Weekly Friction Detective Log',
      objective: 'Spot real commercial opportunities in daily life.',
      scenario: '72-hour everyday radar.',
      actions: [
        'Log 5 genuine moments where you or someone near you muttered "Ugh, why is this still so annoying or confusing?".',
        'Circle the 1 involving recurring wasted money, time, or anxiety where alternatives look weak.',
      ],
      expectedOutput: '5 logged frictions + top urgent problem candidate.',
      reflection: 'Notice how much stronger ideas look when copied directly from real complaints rather than invented inside a vacuum?',
    },
    mistakes: [
      { mistake: 'Falling in love with a clever gadget before verifying anyone cares about the problem', why: 'Classic builder blindspot wasting months.', fix: 'Verify ugly workarounds or active spending on substitutes first.' },
      { mistake: 'Trying to serve "everyone aged 18–75"', why: 'Dilutes messaging and solves nothing deeply.', fix: 'Pick one sharp underserved segment first.' },
    ],
    takeaways: [
      'Great startups begin by spotting active workarounds and 3-star complaints—not shiny tech gimmicks.',
      'Target urgent recurring Painkillers where users already invest time or money poorly.',
      'Keep your Problem Statement completely separate from pre-deciding solutions.',
    ],
    assignment: {
      title: 'Evidence-Backed Problem Discovery Report',
      brief: 'Audit 15+ real user reviews or community threads in a niche, pair with a Google Trends check, and submit 2 sharp Problem Statements.',
      deliverable: 'Review Mine + Trends Snapshot + 2 Problem Statements',
      submissionChecklist: ['15+ real reviews cited', 'Trends region/time inspected', 'Zero solution hype jumped ahead'],
    },
    quiz: {
      mcqQuestion: 'Which signal proves a problem is likely worth building a business around?',
      mcqOptions: [
        'Nobody complains about it and nobody currently spends a single minute or rupee fixing it',
        'Target buyers actively cobble together clumsy manual workarounds and complain loudly in 2–4 star reviews of current tools',
        'Your cousin thought it sounded cool once',
        'It uses a trendy buzzword',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Clumsy workarounds and imperfect alternatives prove active real demand.',
      tfStatement: 'True or False: Reading 3-star reviews of competing products is a fast way to spot unmet customer frustrations.',
      tfIsTrue: true,
      tfExplanation: 'Three-star reviewers genuinely wanted the product to work and politely explain exact gaps missing.',
      scenarioQuestion: 'A founder wants to launch an app reminding healthy adults "Drink water & smile!" for ₹499/month, while zero users pay for existing free alarms. What trap is this?',
      scenarioOptions: [
        'A mild low-urgency Vitamin competing against effortless free habits rather than an acute Painkiller need',
        'Guaranteed billionaire unicorn',
        'Too cheap pricing',
        'Needs VR first',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Low-urgency habits without acute distress rarely overcome free alternatives.',
      shortQuestion: 'How does framing "Underserved Markets" benefit lean women-led startups?',
      shortAnswer: 'Instead of battling massive incumbents head-on, startups win deep loyalty fast by serving overlooked buyers whose exact needs giants ignore.',
    },
    externalKeys: ['google_trends', 'startup_india'],
    relatedIds: ['AI15', 'ENT03', 'ENT04'],
  },
  ENT03: {
    id: 'ENT03',
    audience: 'Founders comparing 2–4 competing startup directions before committing months',
    priorKnowledge: 'Helpful after ENT02.',
    toolAlternatives: 'Google Sheets Idea Scorecard.',
    introMeaning:
      'Evaluating startup ideas systematically scores Demand Urgency, Frequency, Buyer Ability to Pay, Founder Fit (your real edge), and Ease of Reaching Early Customers—replacing gut crushes with calm comparison math.',
    whyMatters:
      'Most first-time founders burn 6 months on whichever idea excited them most at midnight, only to discover zero realistic channel to reach buyers or 1% profit margins.',
    realLifeScenario:
      'Choosing fairly among 3 completely different startup ideas (say a SaaS tool, a botanical product brand, and a niche agency) using objective criteria.',
    objectives: [
      'Score competing ideas against 5 core criteria (Urgency, Reachability, Founder Fit, Economics, Startup Capital Fit).',
      'Spot "Distribution Blindspots" where building is easy yet finding 100 buyers costs too much.',
      'Compare "Founder-Market Fit" honestly against your actual skills, network, and passion.',
      'Select 1 winning idea confidently while parking alternatives neatly.',
    ],
    concepts: [
      {
        title: 'The 5-Criteria Founder Scorecard',
        meaning: 'Every promising startup balances strong customer demand with realistic economics and your unique unfair edge.',
        howItWorks: 'Rate 1–5 per idea on: 1) Pain Urgency, 2) Buyer Willingness to Pay, 3) Reachability (do you already know where 50 buyers hang out?), 4) Founder Advantage/Interest, 5) Starter Capital Realism.',
        example: 'Idea A scores 23/25 because you already belong to 4 active buyer communities; Idea B scores 12/25 requiring ₹20L regulatory labs upfront.',
        terms: [
          { term: 'Founder-Market Fit', definition: 'Your authentic edge—lived domain experience, craft skill, network access, and deep stamina for that specific customer.' },
          { term: 'Distribution Channel', definition: 'How buyers actually discover and trust you repeatedly without bleeding unsustainable ad cash.' },
        ],
      },
      {
        title: 'Killing "Bad-Math Ideas" Painlessly on Paper',
        meaning: 'Discovering an idea costs ₹400 per click to acquire a ₹300 buyer on a spreadsheet saves you a year of heartbreak.',
        howItWorks: 'Check rough ticket size vs acquisition effort early: low-priced ₹199 impulse items need viral organic loops or high repeat bundles, whereas ₹3,000+ B2B/retainers work cleanly via direct outreach.',
        example: 'Adding thoughtful gift sets & bundles raises average order value cleanly on botanical candle brands like CARMEN.',
        terms: [
          { term: 'Margin Realism Check', definition: 'Quick sanity check verifying revenue comfortably exceeds cost + shipping + marketing.' },
        ],
      },
    ],
    table: {
      headers: ['Criterion (1–5)', 'Strong Idea Sign', 'Warning Sign'],
      rows: [
        ['Urgency', 'Repeated weekly pain', 'Once-a-year minor whim'],
        ['Reachability', 'Buyers gather clearly online/locally', 'Scattered unreachable strangers'],
        ['Capital Fit', 'Fits Phase-1 Affordable Loss easily', 'Requires heavy factory/compliance cash upfront'],
      ],
    },
    realWorldCase: {
      label: 'Evaluating Founder Fit Across Brand Tracks',
      example:
        'Using a 5-Criteria Scorecard explains why a writer-designer gravitates naturally toward a BELLA CULT editorial venture while an organized maker gravitates toward CARMEN physical products.',
    },
    demo: {
      title: 'Score 3 Startup Concepts Side-by-Side in Google Sheets',
      tools: ['Google Sheets'],
      sampleInput: '3 competing venture ideas scribbled in your notebook.',
      steps: [
        'Put 3 ideas as Columns; put the 5 Criteria (Urgency, Willingness to Pay, Reachability, Founder Fit, Capital Realism) as Rows.',
        'Score honestly 1–5 per cell and let `=SUM()` rank totals.',
        'Examine the lowest scoring row on your #1 pick—that becomes your VERY FIRST assumption to validate in ENT04!',
      ],
      expectedOutput: 'Objective ranked decision scorecard pinning 1 top idea + its riskiest assumption.',
      aiPrompt: 'Score these 3 startup concepts honestly 1–5 across Demand Urgency, Distribution Ease, Margin Realism, and Starter Capital Fit—be ruthlessly constructive and highlight each idea’s #1 hidden risk: [3 ideas].',
      troubleshooting: 'Watch out for "score inflation" just because you secretly love Idea #2! Invite 1 blunt peer to challenge your highest scores calmly.',
    },
    activity: {
      title: 'Spot the #1 Distribution Question',
      objective: 'Think beyond building toward real buyer access.',
      scenario: 'Evaluating your top idea.',
      actions: [
        'Name specifically WHERE 20 real people matching your target customer spend time every week (clubs, WhatsApp groups, LinkedIn hashtags, salons, offices).',
        'If you cannot name 3 real reachable gathering places, pause and rethink your target segment.',
      ],
      expectedOutput: '3 concrete reachable buyer hubs listed.',
      reflection: 'Why do experienced founders obsess over Distribution ("How will buyers find us?") right alongside Product?',
    },
    mistakes: [
      { mistake: 'Picking ideas purely on "how cool does the product look" while ignoring customer reachability', why: 'Great products sit invisible if acquiring each buyer costs more than product profit.', fix: 'Verify reachable distribution hubs upfront.' },
      { mistake: 'Juggling 4 unrelated startup ideas simultaneously', why: 'Divides limited starter hours into 4 dead drafts.', fix: 'Commit cleanly to your top #1 scored candidate for 60 days.' },
    ],
    takeaways: [
      'Score Urgency, Willingness to Pay, Reachability, Founder Fit, and Starter Capital before picking Idea #1.',
      'Your lowest-scoring row on the winning idea tells you exactly what risk to test first.',
      'Always map real accessible places where your first 20 buyers gather.',
    ],
    assignment: {
      title: '3-Idea Startup Evaluation Scorecard',
      brief: 'Evaluate 3 realistic business concepts on a 25-point Google Sheet Scorecard and write a 1-paragraph Risk Brief on your top scorer.',
      deliverable: '5-Criteria Scorecard Sheet + Risk Brief',
      submissionChecklist: ['3 ideas scored honestly', 'Clear Distribution channels named', 'Riskiest #1 assumption identified'],
    },
    quiz: {
      mcqQuestion: 'Once your 5-Criteria Startup Scorecard crowns a winning #1 idea, what should you inspect closely on that winning column?',
      mcqOptions: [
        'Pick a logo font immediately',
        'Examine its lowest-scoring criterion—that represents your riskiest assumption to test early with customers',
        'Ignore weak rows completely',
        'Spend ₹1,00,000 printing stationery',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Facing the weakest assumption early protects cash and reveals real blockers fast.',
      tfStatement: 'True or False: Knowing how you will actually reach your first 50 paying buyers is just as critical as what your product does.',
      tfIsTrue: true,
      tfExplanation: 'Great distribution determines whether real buyers ever encounter your offer.',
      scenarioQuestion: 'Idea A is exciting tech requiring ₹15L upfront compliance & unknown B2B buyers; Idea B solves an urgent workflow pain in your current alumni network using ₹1,500 test tools. Under Lean Founder Fit, which starts safer?',
      scenarioOptions: [
        'Idea B—high Founder Fit, direct buyer access, and low initial capital exposure',
        'Idea A blind with personal debt',
        'Both simultaneously',
        'Neither—do nothing',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Starting where you hold access, domain trust, and affordable risk accelerates traction sharply.',
      shortQuestion: 'What does "Founder-Market Fit" mean in plain English?',
      shortAnswer: 'Genuine alignment between your lived skills, relationships, credibility, and stamina and the specific market problem you aim to solve.',
    },
    externalKeys: ['google_trends', 'google_workspace', 'startup_india'],
    relatedIds: ['ENT02', 'ENT04', 'ENT07'],
  },
  ENT04: {
    id: 'ENT04',
    audience: 'Founders conducting honest customer interviews before building or spending capital',
    priorKnowledge: 'Helpful after ENT03.',
    toolAlternatives: 'Google Docs Interview Script, NotebookLM (synthesis), Zoom/Phone/In-Person coffee.',
    introMeaning:
      'Customer discovery interviews uncover genuine truth about buyers’ lives, current spending, and frustrations by asking strictly about *past real behavior*—never pitching your idea or asking polite leading hypotheticals ("Would you buy this awesome app?").',
    whyMatters:
      'Asking friends "Do you like my idea?" gets polite lies ("Yes, totally, super cool!") that crash horribly at launch. Learning The Mom Test interview method reveals unvarnished market reality in 8–10 calm conversations.',
    realLifeScenario:
      'Talking to 8 potential customers for your startup, candle brand, or AI tool and wanting honest answers instead of awkward compliments.',
    objectives: [
      'Spot leading hypothetical traps ("Would you pay ₹500 for this?") that generate fake enthusiasm.',
      'Master past-fact discovery questions ("Walk me through the last time you tried to solve X...").',
      'Practice listening 80% silently while uncovering real time/money spent today.',
      'Synthesize 5–10 interviews into clear objective Demand Signals (real Market Research!).',
    ],
    concepts: [
      {
        title: 'Past Facts Beat Future Promises ("The Mom Test" Principle)',
        meaning: 'People lie optimistically about future good intentions ("I’d definitely work out 5x a week / use your planner!"); people rarely lie when recounting concrete last-week behavior.',
        howItWorks: 'Ban mentioning your idea for the first 12 minutes! Ask: "When was the last time [problem] happened? What did you do? How much did it cost/take? What annoyed you most about current options?"',
        example: 'Instead of "Would you buy botanical soy candles?", ask: "Walk me through the last 2 home fragrance gifts or candles you actually bought—where did you find them, what did you spend, and did anything disappoint you?"',
        terms: [
          { term: 'Leading Question Trap', definition: 'Phrasing like "Don’t you hate how slow X is? Wouldn’t you buy a fix?" forcing polite agreement.' },
          { term: 'Past Behavior Anchor', definition: 'Grounding questions in specific real recent events ("Last Tuesday", "Your last 2 purchases").' },
        ],
      },
      {
        title: 'Evaluating Signal vs. Polite Compliments',
        meaning: 'Real interest costs the interviewee something tiny: time (intro to 2 peers), real money (small pre-order/pilot deposit), or deep concrete detail—never fluffy "Good luck!".',
        howItWorks: 'Log every interview in 4 boxes: Specific Past Problem? Current Workaround Spend? Emotional Intensity? Real Next Commitment?',
        example: 'Synthesizing 6 interviews cleanly inside NotebookLM (`AI04`) to spot repeating frustrations accurately.',
        terms: [
          { term: 'Compliment Rejection', definition: 'Deflecting nice praise politely ("Thanks! Honestly, I’m just trying to learn where folks get stuck—what failed last time you bought skincare?").' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Discovering Buyer Truth (ESSÉNORA & Market Research Deliverable)',
      example:
        'Connects straight to AI Business Builder Deliverable #2 (Market Research): asking real shoppers about their *last 2 skincare purchases* reveals exact texture complaints, price ceilings, and label distrust far better than "Do you want natural cream?"',
      ventureTieIn: {
        brandId: 'essenora',
        brandName: 'ESSÉNORA',
        statusNote: 'Learning Example',
        application: 'Past-purchase interviews expose real buyer frustrations with skincare labels and scents without leading hype.',
      },
    },
    demo: {
      title: 'Rewrite 4 Broken Leading Questions Into Mom-Test Discovery Questions',
      tools: ['Google Docs', 'NotebookLM (optional synthesis)'],
      sampleInput: 'Leading: "Would you use an AI meal planner for ₹299/month?"',
      steps: [
        'Ban asking "Would you buy / Do you like my idea?" completely.',
        'Draft 4 past-behavior questions: 1) Last time it occurred, 2) Exact steps taken today, 3) Budget/time already spent on alternatives, 4) Biggest missing annoyance.',
        'End with one curiosity closer: "Who else struggles with this whom I should chat with for 10 minutes?"',
      ],
      expectedOutput: 'Non-leading 5-question Customer Discovery Script.',
      aiPrompt: 'Act as a rigorous user researcher. Turn my rough idea [describe idea] into 5 strict non-leading Discovery Interview questions focused solely on past customer behavior, current spending, and failed workarounds—never mentioning my solution.',
      troubleshooting: 'If you catch yourself talking more than 20% of the call pitching defensively, bite your tongue gently and ask "Wait—tell me more about how you handle that right now!"',
    },
    activity: {
      title: 'Conduct Two Zero-Pitch 10-Minute Chats',
      objective: 'Feel how revealing non-pitch discovery feels firsthand.',
      scenario: 'Real target prospects (never close mom/bestie cheerleaders!).',
      actions: [
        'Message 2 acquaintances/peers matching your target buyer cleanly ("Doing honest 10-min research on how people handle [X]—no sales pitch!").',
        'Ask your 5 Past-Behavior questions and listen quietly.',
        'Log what surprised you vs. what you originally assumed.',
      ],
      expectedOutput: '2 logged Discovery Notes with surprises marked.',
      reflection: 'Did avoiding mentioning your product make interviewees dramatically more candid?',
    },
    mistakes: [
      { mistake: 'Pitching your brilliant solution in minute 1 and asking "So would you pay for it?"', why: 'Triggers polite supportive white lies immediately.', fix: 'Keep your solution hidden while exploring their current world first.' },
      { mistake: 'Interviewing strictly siblings and best friends', why: 'Loved ones hate hurting your feelings.', fix: 'Reach 2–3 degrees outward to objective real prospects.' },
    ],
    takeaways: [
      'Talk about their real past life, never your hypothetical future product.',
      'Listen 80% silently; dig deeply into current tools and budgets already spent.',
      'Compliments mean zero—only concrete past friction, time, or deposits prove demand.',
    ],
    assignment: {
      title: 'Market Research Discovery Script & Interview Synthesis (AI Business Builder #2)',
      brief: 'Create a 5-question Zero-Pitch Discovery Script, run at least 3–5 objective interviews, and summarize key patterns in a 1-page Market Research Report.',
      deliverable: 'Interview Script + 1-Page Market Research Synthesis',
      submissionChecklist: ['Zero "Would you buy?" questions', 'Grounded in past behavior & current spend', 'Patterns synthesized clearly'],
    },
    quiz: {
      mcqQuestion: 'Which Customer Discovery interview question reveals actual reliable market truth?',
      mcqOptions: [
        '"If I built a super clean candle subscription app, would you subscribe?"',
        '"Tell me about the last time you bought a gift candle—where did you look, what did you pay, and what frustrated you?"',
        '"Don’t you agree my idea sounds amazing?"',
        '"Would ₹499 be okay maybe?"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Past concrete behavior exposes real habits, budgets, and unmet gaps honestly.',
      tfStatement: 'True or False: Hearing five friends say "Oh yes I’d totally download that!" proves strong commercial willingness to pay.',
      tfIsTrue: false,
      tfExplanation: 'Polite hypothetical promises cost nothing; only past actions or pre-orders reflect true behavior.',
      scenarioQuestion: 'During a discovery chat, an interviewee says "Love your enthusiasm! Great idea!" after you accidentally slipped and described your idea. How do you rescue useful insight?',
      scenarioOptions: [
        'Say warmly "Thank you! Setting my idea aside completely—how did you actually solve that headache last month?"',
        'End the call celebrating a guaranteed millionaire startup',
        'Send a payment invoice instantly',
        'Ask "So you’ll buy 10?"',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Deflecting compliments calmly back into past behavior restores real learning.',
      shortQuestion: 'How much of a Customer Discovery Interview should the founder spend listening vs. talking?',
      shortAnswer: 'Roughly 80% listening calmly and asking brief open follow-ups, and only ~20% guiding.',
    },
    externalKeys: ['notebooklm', 'google_workspace', 'google_trends'],
    relatedIds: ['AI04', 'ENT05', 'ENT09'],
  },
  ENT05: {
    id: 'ENT05',
    audience: 'Founders sharpening vague messaging into unmistakable customer focus',
    priorKnowledge: 'Helpful after ENT04.',
    toolAlternatives: 'Canva or Google Docs Persona + Value Prop Card.',
    introMeaning:
      'An Ideal Customer Profile (ICP) defines the exact person experiencing your problem most intensely right now, while a Sharp Value Proposition communicates cleanly in 10 seconds Who it’s for, What painful problem disappears, and Why choose you over current workarounds.',
    whyMatters:
      'Speaking to "everyone" convinces nobody. When an ideal visitor lands on your page and thinks "Whoa—this was built specifically for *my* situation!", conversion happens effortlessly.',
    realLifeScenario:
      'Tightening a fuzzy website headline like "Empowering Holistic Solutions for Modern Individuals" into crystal clarity.',
    objectives: [
      'Build an evidence-based Ideal Customer Profile (strictly beyond superficial age/gender trivia) centered on Goals, Triggers & Barriers.',
      'Separate Feature Lists ("Includes 40 tabs!") from Real Customer Outcomes ("Save 3 hours every Sunday invoicing").',
      'Write a crisp 1-sentence Value Proposition passing the "Grandma / 5-Second Squint Test".',
      'Identify Early Adopters who adopt willingly ahead of the skeptical mainstream crowd.',
    ],
    concepts: [
      {
        title: 'Behavioral ICP Beats Empty Demographics',
        meaning: '"Women aged 22–40 in metro cities" describes millions of wildly different buyers; knowing "Solo D2C makers shipping 30–100 handmade orders monthly struggling with margin spreadsheets" unlocks instant product and marketing focus.',
        howItWorks: 'Define: Who (specific role/stage), Urgent Trigger ("just hit 50 messy orders"), Top 2 Frustrations, Exact Desired Win, and Current Alternative they dislike.',
        example: 'Targeting stressed office workers wanting calm natural evening rituals rather than "anyone who breathes air" for CARMEN.',
        terms: [
          { term: 'ICP (Ideal Customer Profile)', definition: 'Focused portrait of the first target buyer group experiencing acute problem urgency.' },
          { term: 'Value Proposition', definition: 'Crisp clear promise explaining concrete customer outcome and why it beats current substitutes.' },
        ],
      },
      {
        title: 'The "For / Who / Unlike" Positioning Formula',
        meaning: 'Force extreme clarity in 2 sentences before designing a single webpage hero.',
        howItWorks: 'For `[Specific Target Customer]` who struggle with `[Concrete Pain]`, `[Product/Brand]` delivers `[Measurable Clear Outcome]`, unlike `[Clumsy Status Quo / Competitor]`.',
        example: '"For first-time boutique skincare buyers confused by vague labels, ESSÉNORA delivers clear transparent botanical formulas without confusing medical hype."',
        terms: [
          { term: 'Early Adopter', definition: 'Customers feeling pain keenly enough right now to embrace an imperfect Version 1 early.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Hero Headline Clarity Makeover',
      example:
        'Swapping "Next-Gen Financial Wellness Ecosystem" for "Simple 10-Minute Profit & Tax Sheet Built Specifically for Indian Solo Freelancers" doubled test waitlist signups.',
    },
    demo: {
      title: 'Build a 1-Page ICP + Value Proposition Card',
      tools: ['Google Docs or Canva'],
      sampleInput: 'Insights gathered from ENT04 customer chats.',
      steps: [
        'Write down 1 concrete real Trigger Event pushing your ICP to search for help today.',
        'Draft your `For / Who / Delivers / Unlike` internal positioning anchor.',
        'Translate that into a crisp <10-word Website Hero Headline + 1-sentence plain-English Subtitle.',
        'Ask a friend outside your industry: "In 5 seconds reading those two lines, who is this for and what does it do?"',
      ],
      expectedOutput: 'Grounded ICP profile + jargon-free 5-second Hero Headline.',
      aiPrompt: 'Turn these raw customer interview notes [paste notes] into 1 concise Behavioral ICP Profile and 3 crisp jargon-free Website Hero Headline + Subhead pairs (strictly zero hype buzzwords like "revolutionize" or "unleash").',
      troubleshooting: 'If a non-expert reader asks "Wait, what does this actually sell?" after reading your headline, replace abstract nouns with concrete deliverables!',
    },
    activity: {
      title: 'The 5-Second Plain-English Clarity Test',
      objective: 'Kill clever confusing slogans early.',
      scenario: 'Testing your startup headline.',
      actions: [
        'Write your current startup/service headline in large text.',
        'Show it for 5 seconds to someone unfamiliar with your project.',
        'Ask them: "What exactly am I offering and to whom?" Revise until they nail it first try.',
      ],
      expectedOutput: 'Verified crystal-clear 5-second headline.',
      reflection: 'Why does crystal clarity consistently outperform poetic vague cleverness on homepages?',
    },
    mistakes: [
      { mistake: 'Inventing fictional fluffy demographics ("Likes yoga & oat milk, named Jessica, 27") with zero real buying triggers', why: 'Cute trivia doesn’t explain *why* they buy.', fix: 'Focus on active Pains, Triggers, and Failed Alternatives.' },
      { mistake: 'Listing technical features ("Built with React & 12 modules!") instead of human outcomes', why: 'Buyers buy transformed Tuesday mornings, not software gears.', fix: 'Pair every feature with its "So that you can..." result.' },
    ],
    takeaways: [
      'Define customers by urgent behavior, triggers, and failed workarounds—not fluffy hobbies.',
      'Clarity beats cleverness: visitors must understand what you offer within 5 seconds.',
      'Focus first on Early Adopters actively hunting relief right now.',
    ],
    assignment: {
      title: 'ICP Persona & Value Proposition Sheet',
      brief: 'Complete a 1-page Behavioral ICP card backed by discovery insights + a 5-second tested Hero Headline & Subhead.',
      deliverable: 'ICP Card + Tested Value Proposition',
      submissionChecklist: ['Real behavioral triggers named', 'Unlike-competitor edge clear', 'Passed 5-second stranger test'],
    },
    quiz: {
      mcqQuestion: 'Which homepage Value Proposition passes the 5-Second Clarity Test best?',
      mcqOptions: [
        '"Synergistic Next-Level Lifestyle Architecture For Your Soul"',
        '"ATS-Friendly Resume Builder & Honest Feedback Checklist Designed for Women Returning After Career Breaks"',
        '"Empowering Potential Everyday Everywhere"',
        '"Cool Modern Solutions"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Immediately tells target buyers who it serves, what it delivers, and why it matters cleanly.',
      tfStatement: 'True or False: Knowing a customer’s favorite coffee order matters more in an Ideal Customer Profile than knowing their urgent trigger problem and failed workarounds.',
      tfIsTrue: false,
      tfExplanation: 'Pain triggers, current substitutes, and budget realities drive purchasing behavior.',
      scenarioQuestion: 'Priya says her target customer is "literally every woman who owns a smartphone." Why does this hurt her early marketing?',
      scenarioOptions: [
        'Messaging becomes vague and bland—nobody feels specifically spoken to, and ad budgets scatter wastefully',
        'Smartphones don’t support websites',
        'She’ll make too much money immediately',
        'ICP isn’t needed when you use Canva',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Sharp early focus builds passionate word-of-mouth before broadening later.',
      shortQuestion: 'How do you convert a technical Feature ("10 automated spreadsheet tabs") into a Customer Benefit?',
      shortAnswer: 'Attach the outcome ("...so you spot product margins and tax reserves in 5 minutes every Friday instead of wrestling formulas for hours").',
    },
    externalKeys: ['canva', 'notion'],
    relatedIds: ['ENT04', 'ENT06', 'MKT01'],
  },
  ENT06: {
    id: 'ENT06',
    audience: 'Founders positioning new offers safely inside active markets',
    priorKnowledge: 'Helpful after ENT05.',
    toolAlternatives: 'Google Sheets Competitor Matrix, Google Search/Trends.',
    introMeaning:
      'Competitor mapping examines *all* ways customers currently solve your problem—both direct rivals AND indirect substitutes like Excel or doing nothing—so you carve out a defensible niche positioning angle rather than shouting "Me too!" blindly.',
    whyMatters:
      'Saying "We have zero competitors!" raises massive red flags with mentors and investors—it usually means either zero demand or lazy research. Real positioning finds the exact forgotten angle big players leave wide open.',
    realLifeScenario:
      'Entering a busy category (skincare, design agency, or Notion templates) and figuring out how you stand apart proudly without engaging in hopeless price wars.',
    objectives: [
      'Identify Direct Competitors, Indirect Substitutes, and "Do Nothing" inertia cleanly.',
      'Build an honest 4-Column Competitor Matrix evaluating real pricing, strengths, and blindspots.',
      'Plot a 2×2 Positioning Map exposing open underserved white-space.',
      'Define a sharp Non-Price Differentiator (Speed, Curation, Specific Audience, Safety Transparency).',
    ],
    concepts: [
      {
        title: 'Direct Competitors vs. Indirect Substitutes',
        meaning: 'If you sell meal-prep guides, your rivals aren’t only other meal apps—they’re free YouTube shorts, ordering delivery, and Mom’s handwritten recipes!',
        howItWorks: 'Map 3 Direct Rivals + 2 Indirect Workarounds (spreadsheets/WhatsApp/doing nothing) → note honestly what competitors actually do *well* plus where buyers feel underserved.',
        example: 'Giant cosmetics chains win broad mass distribution, yet leave sensitive-skin minimalist shoppers lost in bloated 20-step routines—where ESSÉNORA focuses cleanly.',
        terms: [
          { term: 'Indirect Substitute', definition: 'Completely different habit or free tool (like Excel or doing nothing) customers use today to cope with the problem.' },
          { term: 'Defensible Niche', definition: 'Focusing deeply on a specific segment, standard, or experience giants ignore because they chase mass volume.' },
        ],
      },
      {
        title: '2×2 Positioning Without "Lowest Price" Wars',
        meaning: 'Competing solely by being "10% cheaper" crushes small ventures against giant factories. Win on Specificity, Trust, Curation, Speed, or Care.',
        howItWorks: 'Draw a 2-axis chart using traits buyers truly care about (e.g., `General Mass vs. Tailored Niche` and `Overwhelming Complex vs. Guided Beginner Simplicity`).',
        example: 'Positioning top-right on "Tailored Beginner Simplicity + High Practical Execution".',
        terms: [
          { term: 'Positioning White-Space', definition: 'Valued combination of customer traits underserved by existing crowded players.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Niche Differentiation Over Price Wars (BELLA CULT & ESSÉNORA)',
      example:
        'Using ESSÉNORA as an educational example: competing on strict transparent label literacy and sensitive-skin barrier clarity avoids suicidal discount battles against mass conglomerate brands.',
    },
    demo: {
      title: 'Build an Honest 5-Competitor Matrix + 2×2 Niche Map',
      tools: ['Google Sheets or Canva'],
      sampleInput: 'Your chosen startup concept + 3 real active players + 2 indirect substitutes.',
      steps: [
        'Create columns: Brand/Substitute · Price Tier · What They Nail · Where Target Buyers Complain (from real reviews!) · Our Specific Wedge.',
        'Include "Manual Excel / Free YouTube / Doing Nothing" cleanly as a real row.',
        'Pick 2 crisp positioning axes (never "Good vs Bad"!) and place yourself honestly into open territory.',
      ],
      expectedOutput: 'Objective Competitor Matrix + clear Positioning Wedge statement.',
      aiPrompt: 'Act as a sharp competitive strategist. Map 3 realistic types of competitors plus 2 indirect substitutes (like spreadsheets or status quo) for [venture idea], highlighting what rivals genuinely do well and 2 neglected buyer wedges.',
      troubleshooting: 'Never write "Competitor X is bad at everything and we are better at everything!" Investors love seeing respectful awareness of rivals’ true strengths alongside your sharp specific focus.',
    },
    activity: {
      title: 'Spot the "Status Quo" Enemy',
      objective: 'Understand why buyers hesitate even when you’re great.',
      scenario: 'Convincing a customer to switch habits.',
      actions: [
        'Identify the #1 free/lazy habit your target buyer relies on today instead of buying.',
        'List 2 tiny friction costs stopping them from switching (fear of wasting time, setup hassle) and 1 onboarding fix you’ll offer.',
      ],
      expectedOutput: 'Status-quo friction audit + switch-helper idea.',
      reflection: 'Why is beating "Doing Nothing / Messy Google Sheet" often harder than beating another startup?',
    },
    mistakes: [
      { mistake: 'Claiming "We have ZERO competitors!" inside pitch meetings', why: 'Signals unresearched naivety or an unwanted product.', fix: 'Map direct + indirect substitutes thoughtfully.' },
      { mistake: 'Trying to beat giant incumbents simply by charging ₹50 less', why: 'Big companies absorb thin margins longer than you can.', fix: 'Compete on laser focus, craft quality, guidance, or warmth.' },
    ],
    takeaways: [
      'Competitors prove buyers spend money—your job is carving an underserved, defensible wedge.',
      'Always map indirect substitutes (spreadsheets, free habits, doing nothing) alongside direct rivals.',
      'Never compete on cheapest bottom-barrel pricing; win on specificity, clarity, and trust.',
    ],
    assignment: {
      title: 'Competitor Landscape & Niche Positioning Map',
      brief: 'Complete a 5-row Competitor Matrix (including indirect habits) plus a 2×2 Positioning chart highlighting your open niche wedge.',
      deliverable: 'Competitor Matrix + 2×2 Map',
      submissionChecklist: ['Respects rivals’ real strengths', 'Includes indirect/status-quo habits', 'Clear non-price niche wedge named'],
    },
    quiz: {
      mcqQuestion: 'What should you recognize if a startup founder proudly announces "My app has zero competitors anywhere!"?',
      mcqOptions: [
        'Instant guaranteed billion-dollar monopoly',
        'Likely an oversight ignoring indirect substitutes (like spreadsheets or doing nothing)—or very little proven market demand',
        'Investors celebrate zero research',
        'No marketing will ever be needed',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Every real human problem has *some* current workaround; spotting substitutes reveals true buyer hurdles.',
      tfStatement: 'True or False: Trying to win strictly by cutting prices cheaper than giant mass factories is usually the safest strategy for a small bootstrapped woman founder.',
      tfIsTrue: false,
      tfExplanation: 'Giant factories win volume price wars; nimble founders win via niche focus, superior craft, trust, and community.',
      scenarioQuestion: 'You’re building a tidy Notion freelancer CRM. Who is your toughest everyday competitor even before other paid SaaS apps?',
      scenarioOptions: [
        'Messy free spreadsheets, sticky notes, and doing nothing out of habit',
        'Rocket companies',
        'Candle brands',
        'TV stations',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Overcoming existing free habits requires easy 5-minute setup and immediate clarity.',
      shortQuestion: 'Give an example of two strong honest axes for a 2×2 Competitor Positioning Map.',
      shortAnswer: 'For example: "Beginner-Guided vs. Expert-Complex" on horizontal axis, and "Generic Mass Focus vs. Industry-Specific Niche" on vertical axis.',
    },
    externalKeys: ['google_trends', 'strategyzer_bmc'],
    relatedIds: ['ENT05', 'ENT07', 'MKT01'],
  },
  ENT07: {
    id: 'ENT07',
    audience: 'Startup founders organizing all 9 business pieces clearly on 1 page',
    priorKnowledge: 'Helpful after ENT04–ENT06.',
    toolAlternatives: 'Strategyzer Business Model Canvas / Lean Canvas, Google Docs/Canva.',
    introMeaning:
      'A One-Page Lean Business Model Canvas distills an entire business—Customers, Problem/Value Proposition, Channels, Revenue Streams, Key Activities, Cost Structure, and Unfair Edge—onto a single readable grid instead of a dusty 50-page fantasy report.',
    whyMatters:
      'Long traditional business plans break on contact with real customers and take months to write. A 1-page Lean Canvas lets you inspect how money, delivery, and marketing interlock in 45 minutes and adjust fast as facts change.',
    realLifeScenario:
      'Preparing Deliverable #3 of the AI Business Builder program or summarizing your whole startup model clearly for a mentor.',
    objectives: [
      'Understand all 9 interlocking blocks of the Business Model / Lean Canvas clearly.',
      'Spot mismatches immediately (e.g., ₹200 revenue vs expensive paid-ad channels or costly 1:1 manual labor).',
      'Distinguish validated facts from untested red assumptions right on the canvas.',
      'Complete a coherent 1-Page Business Model Canvas ready for pilot testing.',
    ],
    concepts: [
      {
        title: 'Right Side (Value & Market) Meets Left Side (Delivery & Costs)',
        meaning: 'The right half covers WHO pays and HOW value reaches them; the left half covers WHAT you build/buy and WHAT it costs; the bottom balances Cost Structure against Revenue.',
        howItWorks: 'Fill in strict recommended order: 1) Customer Segments + Pain, 2) Value Proposition, 3) Channels & Relationships, 4) Revenue & Pricing, 5) Key Activities/Resources/Partners, 6) Fixed + Variable Costs.',
        example: 'Realizing mid-canvas that hiring manual drivers for ₹150 deliveries wipes out a ₹250 product margin—so picking bundled ₹900 boxes fixes the math immediately!',
        terms: [
          { term: 'Lean Canvas / BMC', definition: 'Single-page 9-box strategic diagram capturing how a business creates, delivers, and captures value sustainably.' },
          { term: 'Channel-Price Fit', definition: 'Ensuring the cost of reaching customers fits comfortably inside the price and margin of what you sell.' },
        ],
      },
      {
        title: 'Color-Coding Facts vs. Guesses',
        meaning: 'Never let guesses disguise themselves as guarantees on your canvas.',
        howItWorks: 'Mark interview-confirmed insights Green and untested guesses Amber/Red—your entire next month focuses on turning Red blocks Green.',
        example: '"4/5 interviewees hated tiny labels" = Green; "Will pay ₹899 gladly" = Red until pilot tests prove it.',
        terms: [
          { term: 'Assumption Mapping', definition: 'Flagging unproven canvas claims explicitly so tests target highest uncertainty first.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'AI Business Builder Deliverable #3: Business Model Canvas',
      example:
        'Mapping BELLA CULT, CARMEN, or ESSÉNORA onto a 1-page canvas immediately aligns target readers/buyers, ingredient/printing partners, margin math, and organic channels cleanly.',
    },
    demo: {
      title: 'Complete Your 9-Block Lean Business Model Canvas',
      tools: ['Strategyzer Canvas guide', 'Google Docs/Canva 9-box template'],
      sampleInput: 'Your chosen startup from ENT01–ENT06.',
      steps: [
        'Fill Customer Segments & Urgent Problems strictly from ENT04/ENT05 data.',
        'Add concise Value Proposition + Top 2 Realistic Distribution Channels (ENT03/ENT06).',
        'Draft Pricing/Revenue logic alongside Honest Fixed + Variable Costs.',
        'Highlight your 2 riskiest untested boxes in red for ENT09/ENT10 testing.',
      ],
      expectedOutput: 'Complete coherent 1-page Lean Business Model Canvas.',
      aiPrompt: 'Audit my 9-block Business Model Canvas below for internal contradictions (for example, low prices paired with expensive marketing or unscalable manual costs). Give 3 crisp fixes: [paste 9 blocks].',
      troubleshooting: 'Don’t treat the Canvas like carved granite! Healthy founders update their Canvas v1 → v2 → v3 monthly as real pilot evidence replaces early guesses.',
    },
    activity: {
      title: 'The Channel-Margin Coherence Check',
      objective: 'Spot broken business math inside 60 seconds.',
      scenario: 'Inspecting bottom row vs right side of your canvas.',
      actions: [
        'Compare your Customer Acquisition Channel cost against your Expected Profit per Sale.',
        'Verify your Key Activities realistically fit your weekly available hours/team.',
      ],
      expectedOutput: 'Coherence-checked 1-page Canvas.',
      reflection: 'Which assumption lit up as highest-risk Red when all 9 boxes sat visibly side by side?',
    },
    mistakes: [
      { mistake: 'Writing a 40-page theoretical business plan in secret for 3 months', why: 'Market reality shifts fast; pages of fictional forecasts gather dust.', fix: 'Keep plans agile on 1 clean Lean Canvas updated after every pilot.' },
      { mistake: 'Putting empty generic words ("Social Media, Ads, Quality") inside boxes instead of exact specifics', why: 'Hides real bottlenecks.', fix: 'Write exact tools, exact partner types, and real rupee/dollar estimates.' },
    ],
    takeaways: [
      'Nine boxes on one clean page expose contradictions long 50-page reports hide.',
      'Fill Customer & Value first, verify Revenue covers Channels & Delivery Costs, and flag untested guesses clearly.',
      'Update your Lean Canvas iteratively after each real buyer experiment.',
    ],
    assignment: {
      title: 'One-Page Business Model Canvas (AI Business Builder #3)',
      brief: 'Complete all 9 blocks of your venture’s Lean Business Model Canvas with validated facts vs red assumptions clearly marked.',
      deliverable: '1-Page Business Model Canvas (PDF/Image)',
      submissionChecklist: ['All 9 blocks specific (no fluff)', 'Revenue vs Channel math aligned', 'Top 2 untested assumptions flagged'],
    },
    quiz: {
      mcqQuestion: 'Which order works best when filling out a 1-page Business Model / Lean Canvas?',
      mcqOptions: [
        'Pick random Key Partners and office furniture first',
        'Start with Customer Segments, Urgent Problems, and Value Proposition before designing Delivery Channels, Revenue, and Cost structure',
        'Write Cost Structure first without knowing what you sell',
        'Leave Revenue Streams blank permanently',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Customer need and clear value anchor every operational and financial block cleanly.',
      tfStatement: 'True or False: Marking unvalidated pricing or channel ideas clearly as Red Assumptions on your Canvas helps prioritize smarter pilot tests.',
      tfIsTrue: true,
      tfExplanation: 'Separating verified proof from optimistic guesses keeps testing disciplined.',
      scenarioQuestion: 'Priya’s canvas pairs a ₹199 digital checklist with expensive 1-on-1 paid sales calls AND ₹150 Instagram paid ad clicks per buyer. What does the Canvas immediately reveal?',
      scenarioOptions: [
        'Severe Channel-Price mismatch—acquisition & labor cost exceed product revenue cleanly; she needs organic distribution or higher-value bundles',
        'Everything looks super profitable',
        'She should lower price to ₹49',
        'Add more fonts to the canvas',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Seeing channels, labor, and unit revenue side by side flags unsustainable economics early.',
      shortQuestion: 'Why does a 1-Page Lean Canvas usually beat a 45-page essay for early startups?',
      shortAnswer: 'It makes strategic links instantly scannable, takes hours rather than months, and invites fast honest updates after customer tests.',
    },
    externalKeys: ['strategyzer_bmc', 'canva', 'notion'],
    relatedIds: ['ENT06', 'ENT08', 'ENT17'],
  },
  ENT08: {
    id: 'ENT08',
    audience: 'Founders deciding *how* the venture makes predictable sustainable revenue',
    priorKnowledge: 'Helpful after ENT07.',
    toolAlternatives: 'Google Sheets Revenue Comparison Model.',
    introMeaning:
      'A Revenue Model determines how value created for buyers turns into reliable cash inflows—comparing 1-time Physical/Digital Products, Client Services/Retainers, Recurring Subscriptions/Memberships, and Curated Marketplaces cleanly.',
    whyMatters:
      'Two ventures solving the exact same problem can feel wildly different: one burns cash managing heavy fragile inventory while another generates steady recurring software or service revenue cleanly from laptop.',
    realLifeScenario:
      'Deciding whether your venture should start as a done-for-you Service, a Digital Template Kit, a Physical Product Brand, or a Hybrid.',
    objectives: [
      'Compare Service, Productized Offer, Digital Goods, Subscription, and Physical Inventory revenue economics.',
      'Understand why starting with Services or Pre-Orders often funds later scalable Digital/Physical products safely.',
      'Spot Marketplace "Chicken-and-Egg" complexity traps before committing as a solo founder.',
      'Select an intentional Phase-1 Revenue Model fitting starter capital cleanly.',
    ],
    concepts: [
      {
        title: 'The "Services Fund Products" Ladder',
        meaning: 'Physical inventory and software subscriptions take capital or time to scale; consulting/services generate cash and deep customer insight on Week 1.',
        howItWorks: 'Start solving the pain manually for 3–5 paying clients (Service Revenue) → Notice repeated workflows → Package them into scalable Digital Templates, Physical Batches, or Software later.',
        example: 'Building custom Notion hubs for 4 founders first → turning the best blueprint into a ₹999 sellable template kit!',
        terms: [
          { term: 'Recurring Revenue (MRR)', definition: 'Predictable monthly subscription/retainer revenue renewing automatically when value persists.' },
          { term: 'Cash Conversion Cycle', definition: 'How fast money spent on supplies or effort returns back into your bank as settled customer cash.' },
        ],
      },
      {
        title: 'Choosing Wisely: Margins & Complexity',
        meaning: 'Avoid starting with 2-sided Marketplaces ("Uber for X") solo unless you already control supply OR demand—getting both sides moving simultaneously is super hard!',
        howItWorks: 'Score each Revenue Model cleanly on Upfront Cash Required, Margin %, Repeatability, and Operations Complexity.',
        example: 'Digital goods yield ~90% gross margins without warehouse rent; physical candles (CARMEN) require careful unit COGS, shipping safety, and bundle AOV boosting.',
        terms: [
          { term: 'Two-Sided Marketplace Trap', definition: 'Requiring both buyers AND third-party sellers simultaneously before delivering basic value.' },
        ],
      },
    ],
    table: {
      headers: ['Revenue Model', 'Startup Cash Needed', 'Gross Margin Potential', 'Solo Beginner Friendliness'],
      rows: [
        ['Freelance / Done-For-You Service', 'Ultra low (laptop + skill)', 'High (time-traded)', 'Very high — pays Week 1'],
        ['Digital Products / Kits', 'Ultra low', 'Very high (85%–95%)', 'High once audience trusts'],
        ['Physical D2C Brand (e.g., CARMEN)', 'Moderate (batches, packaging)', 'Moderate (COGS + shipping)', 'Medium — manage inventory leanly'],
        ['SaaS / Membership Subscription', 'Low–Moderate (build/support)', 'High once retained', 'Medium — deliver recurring reason'],
      ],
    },
    realWorldCase: {
      label: 'Hybrids & Phased Launches (BELLA CULT / CARMEN)',
      example:
        'Combining high-margin digital guides/workshops alongside focused physical editions lets independent brands smooth seasonal inventory cash flow calmly.',
    },
    demo: {
      title: 'Compare 2 Revenue Models for Your Venture in Sheets',
      tools: ['Google Sheets'],
      sampleInput: 'Target ₹50,000 monthly revenue goal.',
      steps: [
        'Model Option A (Service/Retainer): How many clients × price = ₹50k?',
        'Model Option B (Physical SKU or ₹499 Digital Kit): How many monthly buyers × net profit after shipping/ads = ₹50k?',
        'Note honestly which model reaches Month-3 break-even faster with your current resources.',
      ],
      expectedOutput: 'Clear side-by-side cash & customer-volume math.',
      aiPrompt: 'Compare launching my concept [idea] first as a Done-For-You Service vs. a Digital Template Kit vs. a Physical Product Bundle—list customer count needed to net ₹50,000/mo and Phase-1 complexity.',
      troubleshooting: 'Don’t confuse high headline price with high complexity! Selling 5 clients a ₹10,000 tailored setup is often vastly easier in Month 1 than finding 200 strangers to click a ₹250 checkout.',
    },
    activity: {
      title: 'Phase-1 Cash-First Filter',
      objective: 'Pick the lowest-friction path to first real revenue.',
      scenario: 'Planning initial launch month.',
      actions: [
        'Write down how many units/clients your idea needs to hit ₹25,000 cleanly.',
        'Ask: Could a service version or small pre-order launch 4 weeks earlier than building full software/stock?',
      ],
      expectedOutput: 'Chosen Phase-1 Revenue Model + unit math.',
      reflection: 'Why does hitting ₹25k via 5 higher-touch clients feel so achievable compared to chasing 1,000 micro-clicks?',
    },
    mistakes: [
      { mistake: 'Launching an ambitious 2-sided Marketplace on Day 1 as a solo beginner', why: 'Requires massive dual-sided marketing spend simultaneously.', fix: 'Start single-player tool or curated service first.' },
      { mistake: 'Ignoring shipping, payment fees, and packaging inside physical product math', why: 'Eats slim margins fast.', fix: 'Calculate unit COGS + landed shipping strictly.' },
    ],
    takeaways: [
      'Match your Phase-1 Revenue Model to your starter capital and realistic customer reach.',
      'Services and Productized Offers fund products fast while teaching real buyer psychology.',
      'Notice the huge volume difference: 10 clients × ₹5,000 often beats hunting 500 buyers × ₹100 on Day 1.',
    ],
    assignment: {
      title: 'Revenue Model Selection & ₹50k Path Sheet',
      brief: 'Compare 2 candidate revenue models mathematically to reach ₹50,000/month net and justify your Phase-1 model choice.',
      deliverable: 'Model Comparison & Unit Math Sheet',
      submissionChecklist: ['Exact customer volumes calculated', 'COGS/shipping or time effort realistic', 'Phase-1 model selected clearly'],
    },
    quiz: {
      mcqQuestion: 'Which Phase-1 approach lets a solo founder validate demand and fund development with near-zero upfront debt?',
      mcqOptions: [
        'Build a massive two-sided marketplace silently for 14 months',
        'Start as a clean Productized Service or Pre-Ordered Mini-Batch before investing heavily in software or bulk stock',
        'Give everything away free forever without a revenue model',
        'Rent an expensive storefront immediately',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Early client or pre-order revenue proves demand and funds smart scaling safely.',
      tfStatement: 'True or False: Two-sided marketplaces (needing both third-party sellers AND buyers simultaneously from Day 1) are typically the easiest model for a solo beginner.',
      tfIsTrue: false,
      tfExplanation: 'Solving the Chicken-and-Egg dual-sided problem takes disproportionate capital and coordination compared to single-player offers.',
      scenarioQuestion: 'A creator wants ₹40,000/mo from a ₹199 PDF guide (`~200 monthly buyers`), OR she could offer a complete Done-With-You Notion Setup for ₹8,000 (`5 monthly buyers`). Which usually wins Month 1 faster?',
      scenarioOptions: [
        'The ₹8,000 Done-With-You Setup (5 warm buyers) while using learnings to refine her later ₹199 scalable guide',
        'Chasing 200 cold strangers on Day 1 with zero audience',
        'Pricing the PDF at ₹5',
        'Quitting immediately',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'High-touch early offers need far fewer sales and teach sharp lessons powering scalable products next.',
      shortQuestion: 'What does "Services Fund Products" mean?',
      shortAnswer: 'Earning immediate income and real buyer insights by delivering tailored services first, then packaging proven patterns into repeatable digital or physical products.',
    },
    externalKeys: ['stripe', 'shopify', 'gumroad'],
    relatedIds: ['ENT07', 'ENT10', 'FIN06'],
  },
  ENT09: {
    id: 'ENT09',
    audience: 'Founders testing real buyer clicks & waitlist commitment before building full apps or stock',
    priorKnowledge: 'Helpful after ENT05 and ENT07.',
    toolAlternatives: 'v0 / Framer / Canva Landing Page + Google Forms/Tally waitlist.',
    introMeaning:
      'Validating demand without capital uses simple "Smoke Tests" and focused Waitlist Landing Pages—putting a clear offer, transparent pricing, and a real "Reserve Spot / Pre-Order / Join Pilot" button in front of real buyers *before* spending months building software or bulk stock.',
    whyMatters:
      'Clicks on a real button ("Join Early Access" or "Pre-Book Batch 1") tell the truth far louder than verbal "Sounds awesome!" smiles.',
    realLifeScenario:
      'You want to verify whether 15 real people will actually click "Join Waitlist" or pay a refundable starter slot before building a full custom app or buying 200 jars.',
    objectives: [
      'Understand Smoke Tests, Painted-Door Tests, and Concierge MVPs clearly without misleading buyers.',
      'Build a crisp 1-screen Validation Landing Page + simple Waitlist Form in 45 minutes.',
      'Measure realistic early signal metrics (Waitlist conversion rate, question replies, deposit commitments).',
      'Always handle early test signups honestly and transparently ("Opening Small Batch 1 — No charges taken until ready!").',
    ],
    concepts: [
      {
        title: 'Honest Smoke Tests (Measure Real Clicks, Never Fake Checkouts)',
        meaning: 'A Smoke Test shows clear value, price tier, and an honest "Notify Me for Batch 1 / Reserve Early Access" button—measuring real conversion safely without pretending instant next-day stock exists.',
        howItWorks: 'Build a sharp 1-page offer explaining Outcome + Mockup + Expected Price → Share across 3 real target communities → Track Visitor-to-Signup rate AND reply emails.',
        example: 'Landing page for an AI Resume Workshop showing clear ₹499 seat tier and collecting real email + "Biggest CV hurdle" answers cleanly.',
        terms: [
          { term: 'Smoke Test', definition: 'Measuring genuine buyer action (signups, waitlist clicks, pre-bookings) on a clear offer page before full production.' },
          { term: 'Concierge MVP', definition: 'Delivering the promised customer outcome manually behind the scenes first before automating code.' },
        ],
      },
      {
        title: 'Ethically Transparent "Waitlist Mode"',
        meaning: 'If someone clicks "Get Started", never deceive them into thinking checkout broke silently! Show a warm honest screen: "We’re finalizing Batch 1 with 15 founding members—drop your email for first early-bird invite!"',
        howItWorks: 'Include 1 smart optional question inside the waitlist form ("What’s your #1 goal?") so you gain priceless copy insights automatically.',
        example: 'Zero fake countdown clocks, zero fake customer logos—pure honest early founding invitations.',
        terms: [
          { term: 'Waitlist Conversion Rate', definition: 'Percentage of genuine targeted visitors opting in (`Signups ÷ Visitors × 100`).' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Concierge Manual Test Before Coding',
      example:
        'Instead of spending 3 months coding an automated AI study matcher, a founder ran a clean 1-page form + manual Google Sheets matching for 12 learners first—validating real repeat demand in 10 days cleanly.',
    },
    demo: {
      title: 'Launch an Honest Waitlist & Validation Page in 45 Minutes',
      tools: ['Canva Website / Framer / v0', 'Google Forms or Tally'],
      sampleInput: 'Your Value Proposition from ENT05.',
      steps: [
        'Write Top Hero: Sharp 5-second Headline + Outcome Subhead + Clean Mockup Visual + Honest "Join Founding Batch Waitlist" CTA.',
        'Add 3 concise Benefit Cards + Transparent Estimated Price Tier + 3 honest FAQs.',
        'Connect the button to a clean 3-field Google Form (Name, Email, "What frustrates you most right now?").',
        'Share respectfully inside 2 relevant groups and track real clicks + replies over 7 days.',
      ],
      expectedOutput: 'Live smoke-test page + real early user signal.',
      aiPrompt: 'Write crisp, honest copy for a 1-screen Founding Waitlist Landing Page testing [concept], including Hero Headline, 3 Benefit Bullets, Transparent Founding Pricing note, and a polite "We’re launching Batch 1 soon" form confirmation.',
      troubleshooting: 'Waitlist crickets? Never abandon instantly—inspect whether 1) nobody saw the link (distribution gap), 2) headline felt fuzzy (clarity gap), or 3) buyers didn’t care about the pain.',
    },
    activity: {
      title: 'Run a 48-Hour Concierge Micro-Test',
      objective: 'Test real demand manually before automating anything.',
      scenario: 'Simulating your future product for 3 testers.',
      actions: [
        'Pick 3 real people matching your ICP.',
        'Deliver your planned outcome *manually* once via WhatsApp/Docs/Canva (Concierge MVP).',
        'Note every awkward friction moment and ask: "Would you want this weekly/monthly?"',
      ],
      expectedOutput: '3 completed manual trials + detailed observation log.',
      reflection: 'Notice how running a manual Concierge test exposed features you *thought* mattered that users completely ignored?',
    },
    mistakes: [
      { mistake: 'Using fake "Only 2 left!! 03:12 countdown!" scarcity timers on a brand-new waitlist', why: 'Erodes trust instantaneously among sharp buyers.', fix: 'Be warmly honest: "Opening 15 founding seats for Batch 1."' },
      { mistake: 'Measuring success purely by supportive family likes instead of real stranger waitlist signups', why: 'Family likes don’t validate market conversion.', fix: 'Share where true strangers matching your ICP browse.' },
    ],
    takeaways: [
      'Measure real clicks, emails, and manual Concierge completions before investing capital.',
      'Be warmly transparent on waitlist screens—never fake stock or scammy timers.',
      'A Concierge MVP lets you learn 100% of product flaws manually in one weekend.',
    ],
    assignment: {
      title: 'Smoke-Test Waitlist Page & Concierge Log',
      brief: 'Build your live 1-page Waitlist/Smoke-Test page connected cleanly to a 3-field form + run 2 manual Concierge tests.',
      deliverable: 'Live Waitlist Link + 2 Concierge Trial Notes',
      submissionChecklist: ['Honest waitlist messaging', 'Price/tier tested clearly', 'Real user goal question captured'],
    },
    quiz: {
      mcqQuestion: 'What is a "Concierge MVP" in lean entrepreneurship?',
      mcqOptions: [
        'Hiring hotel staff before starting',
        'Delivering your promised solution manually behind the scenes for your first few users to validate real demand before coding software or buying bulk stock',
        'Never launching publicly',
        'Running automated bots unchecked',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Manual concierge delivery proves real value and reveals exact UX needs cheaply.',
      tfStatement: 'True or False: Adding fake "2 items left!" timers on an early smoke test builds long-term brand integrity.',
      tfIsTrue: false,
      tfExplanation: 'Authentic transparency ("Join our first 15-member pilot") creates high-trust early advocates.',
      scenarioQuestion: 'A smoke-test landing page receives 180 visitors and 0 waitlist clicks despite honest traffic from target groups. What should the founder test next before quitting?',
      scenarioOptions: [
        'Ask 5 target visitors why they bounced—checking whether the headline felt unclear, price felt off, or the pain lacked urgency',
        'Spend ₹50,000 printing flyers immediately',
        'Make the button invisible',
        'Hide analytics forever',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Zero clicks plus short user feedback diagnoses messaging vs demand issues cheaply.',
      shortQuestion: 'Why include transparent pricing hints on an early validation landing page?',
      shortAnswer: 'Free signups happen easily; confirming visitors still click "Reserve" after seeing realistic pricing gives far stronger commercial validation.',
    },
    externalKeys: ['framer', 'v0', 'canva'],
    relatedIds: ['ENT04', 'ENT10', 'TECH08'],
  },
  ENT10: {
    id: 'ENT10',
    audience: 'Founders converting validated waitlists into their first paid pilot customers',
    priorKnowledge: 'Helpful after ENT09.',
    toolAlternatives: 'Google Docs Pilot Agreement, Razorpay/Stripe Payment Link.',
    introMeaning:
      'Your Minimum Viable Offer (MVO) is the cleanest, simplest deliverable version of your solution—built in 1–2 weeks—that delivers the #1 core promise cleanly enough that founding pilot buyers willingly pay real money today.',
    whyMatters:
      'Waiting until a venture has 20 polished features, custom mobile apps, and embossed boxes delays cash and real feedback by a year. Founding Pilot buyers happily embrace streamlined v1 offers paired with founder care and early pricing.',
    realLifeScenario:
      'Turning 3 interested waitlist signups into your very first paid Pilot customers this month.',
    objectives: [
      'Strip bloated feature wishlists down to ONE core outcome-delivering Minimum Viable Offer.',
      'Design an irresistible ethical "Founding Pilot Offer" (Focused Scope + Extra Founder Support + Clear Feedback Loop).',
      'Collect your first real pilot payment cleanly using instant payment links.',
      'Extract actionable Product v2 improvements directly from observing Pilot users.',
    ],
    concepts: [
      {
        title: 'Minimum Viable Offer vs. "Broken Junk"',
        meaning: 'Minimum Viable does NOT mean sloppy broken junk! It means small clean scope executed thoroughly—like selling 1 crisp signature 3-candle discovery box rather than 18 untested scents.',
        howItWorks: 'Ask: "If we strip away 80% of nice-to-have extras, what 20% core delivers 100% of the promised relief cleanly?" Ship THAT reliably.',
        example: 'Instead of a full custom portal, Pilot #1 delivers 4 weekly live coworking checklists + personal feedback in Notion for 5 founding members.',
        terms: [
          { term: 'MVO (Minimum Viable Offer)', definition: 'The leanest complete version of a product/service worthy of real founding buyer money today.' },
          { term: 'Founding Pilot Buyer', definition: 'Early trusting customer buying v1 at fair introductory terms while shaping improvements with candid feedback.' },
        ],
      },
      {
        title: 'Signing Pilot #1 Safely Without Complex Corporate Tech',
        meaning: 'You don’t need custom Stripe webhook infrastructure to sign Pilot #1—a crystal-clear 1-page Pilot Summary + UPI/Razorpay/Stripe Payment Link closes cleanly in 5 minutes.',
        howItWorks: 'Name exact Start Date, Core Deliverables, Weekly Check-In, and Clear Guarantee/Refund fairness so buyers feel zero hesitation.',
        example: 'Offering a 7-day satisfaction promise on early founder cohorts removes early trust hurdles.',
        terms: [
          { term: 'Risk Reversal', definition: 'Clear fair boundary (e.g., partial refund or free remake window) calming first-buyer doubts.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Curated Founding Batch (CARMEN)',
      example:
        'Launching a curated 3-scent Founding Discovery Trio box instead of 15 separate full jars lowers material risk, improves customer feedback focus, and simplifies small-batch testing.',
      ventureTieIn: {
        brandId: 'carmen',
        brandName: 'CARMEN',
        statusNote: 'Planned Venture Activity',
        application: 'Using a curated 3-scent discovery set as an MVO lets early buyers sample reliably while keeping test inventory tight.',
      },
    },
    demo: {
      title: 'Trim Your Big Vision Into a 14-Day Minimum Viable Offer',
      tools: ['Google Docs', 'Razorpay/Stripe Link concept'],
      sampleInput: 'Dream venture roadmap containing 12 planned features/products.',
      steps: [
        'Write all 12 planned features/SKUs on paper.',
        'Cross out 10! Keep only the 1–2 essential pieces solving the urgent ENT04 pain directly.',
        'Package that core into a crisp "Founding Pilot (Limited to First 5 Buyers)" 1-page Offer Sheet.',
        'Include Deliverable, Start Window, Introductory Fair Rate, and Honest Feedback Request.',
      ],
      expectedOutput: 'Lean 1-page Founding Pilot Offer ready to pitch waitlist contacts today.',
      aiPrompt: 'Here is my big 10-feature startup vision: [list]. Help me slice out a sharp 14-day Minimum Viable Offer solving the core pain cleanly for 5 founding paying pilot buyers without cutting quality.',
      troubleshooting: 'Don’t apologize for starting lean! Founding buyers actually love knowing they get direct founder care and help shape version 2.',
    },
    activity: {
      title: 'Pitch One Warm Lead Honestly',
      objective: 'Cross the biggest psychological barrier in business: asking cleanly for real payment.',
      scenario: 'Following up on a waitlist/discovery lead.',
      actions: [
        'Draft a warm 5-line Founding Pilot Invite note naming clear value, introductory rate, and limit (5 seats/packs).',
        'Practice saying the pilot price clearly out loud 3 times without trailing off.',
      ],
      expectedOutput: 'Pilot invite message ready + comfortable delivery.',
      reflection: 'Why is securing 3 *paying* pilot users 10x more validating than 100 *free* beta users?',
    },
    mistakes: [
      { mistake: 'Confusing "Minimum Viable" with shipping broken, careless quality', why: 'Broken first impressions kill word-of-mouth.', fix: 'Cut quantity of features/SKUs radically; keep polish high on the few items included.' },
      { mistake: 'Giving pilots away 100% free indefinitely', why: 'Free users often ignore things and give inflated polite praise.', fix: 'Charge a fair founding pilot fee—real payment proves true value.' },
    ],
    takeaways: [
      'Trim 80% of extras—make your first Minimum Viable Offer small, complete, and delightfully reliable.',
      'Fair introductory payment from 3–5 Founding Pilot buyers teaches real lessons free trials never reveal.',
      'Start payment collection simply via payment links + 1-page summary before building custom billing engines.',
    ],
    assignment: {
      title: 'Founding Pilot Offer Sheet (MVO Blueprint)',
      brief: 'Draft a 1-page Minimum Viable Offer cutting scope to core essentials, pricing transparently for 5 founding pilot customers.',
      deliverable: '1-Page Founding Pilot Offer Sheet',
      submissionChecklist: ['80% extra bloat trimmed', 'Quality kept high on core 20%', 'Fair introductory pilot fee + clear risk reversal'],
    },
    quiz: {
      mcqQuestion: 'What truly defines a strong Minimum Viable Offer (MVO)?',
      mcqOptions: [
        'Shipping a buggy half-broken prototype full of errors',
        'Delivering a focused, cleanly executed smaller scope that solves the core customer problem reliably right now',
        'Waiting 18 months until 25 extra features finish',
        'Offering zero customer support',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Narrow scope + crisp quality wins founding customer trust and real payment immediately.',
      tfStatement: 'True or False: Keeping early pilot access completely free forever is better validation than asking 5 founding customers for a fair introductory fee.',
      tfIsTrue: false,
      tfExplanation: 'Real transactions reveal genuine buyer priorities, commitment, and pricing boundaries.',
      scenarioQuestion: 'A founder wants to launch an online skincare store with 24 separate creams, serums, mists, and toners before selling bottle #1. What MVO shift protects her business?',
      scenarioOptions: [
        'Launch 1–2 hero solutions solving her researched ICP’s top skin concern cleanly, nail compliance & feedback, then expand SKU #3',
        'Borrow money for all 24 jars immediately',
        'Sell empty jars first',
        'Drop quality checks to cut costs',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Hero-SKU launches focus cash, quality assurance, and clear marketing stories.',
      shortQuestion: 'How do founding pilot customers benefit even though they buy an early Version 1?',
      shortAnswer: 'They get introductory founding rates, direct attention from the founder, and influence over Version 2 features.',
    },
    externalKeys: ['razorpay', 'stripe', 'google_workspace'],
    relatedIds: ['ENT09', 'ENT11', 'ENT16'],
  },
  ENT11: {
    id: 'ENT11',
    audience: 'Product and service founders setting sustainable profitable prices',
    priorKnowledge: 'Helpful after ENT08 and ENT10.',
    toolAlternatives: 'Google Sheets Cost & Margin Pricing Model.',
    introMeaning:
      'Pricing for margin ensures every single product or service sold covers full direct material/labor cost, shipping/payment fees, marketing overhead, AND leaves healthy net profit to sustain growth—rather than guessing prices off a neighbor’s Instagram tag.',
    whyMatters:
      'Growing sales on underpriced goods actually bankrupts small founders faster ("losing ₹20 every box × 500 boxes = disaster!"). Confident unit pricing keeps ventures alive and joyful.',
    realLifeScenario:
      'Pricings a handmade candle jar, a digital service package, or a skincare SKU and checking whether wholesale/discounts leave zero profit.',
    objectives: [
      'Calculate true Landed COGS (Materials + Labels + Box + Shipping Supplies + Gateway Fees).',
      'Apply the 3x–4x Retail Multiplier Check for physical D2C brands cleanly.',
      'Compare Cost-Plus Pricing vs. Value-Based Pricing cleanly across goods and services.',
      'Structure profitable Bundles & Volume Discounts without sacrificing healthy gross margins.',
    ],
    concepts: [
      {
        title: 'True Landed COGS + Hidden Fees Exposed',
        meaning: 'Candle makers count wax and jar (`₹150`) and completely forget wick, label printing, outer courier carton, bubble wrap, 2% payment fee, and free replacement breakage!',
        howItWorks: 'Sum EVERY item touching 1 sold unit (`Landed Cost = Raw Materials + Packaging + Print Labels + Box/Tape + Gateway % + Avg Return Buffer`) before picking prices.',
        example: 'If CARMEN Landed COGS = ₹220 and Shipping = ₹80, pricing at ₹350 leaves only ₹50 for marketing, rent, and zero wholesale room—pricing ₹750–₹899 sustains healthy D2C & wholesale!',
        terms: [
          { term: 'COGS (Cost of Goods Sold)', definition: 'Direct variable materials, packaging, and direct labor spent to produce each sold item.' },
          { term: 'Gross Margin %', definition: '`(Price - Landed COGS) ÷ Price × 100` — healthy consumer brands typically target 60%–75%+ gross margin.' },
        ],
      },
      {
        title: 'Why 3x–4x Multipliers Exist for Physical Brands',
        meaning: 'It’s not greed—gross margin pays for photography, website hosting, customer support, slow stock, ads, taxes, and wholesale partners expecting 40–50% retailer cuts!',
        howItWorks: 'Check: `Target Retail Price >= 3 × Landed Production COGS` (and ideally 4× if you plan retail boutiques/Amazon fees later).',
        example: 'Bundling 2 hero SKUs raises cart value while paying shipping only once—lifting pure profit effortlessly.',
        terms: [
          { term: 'AOV (Average Order Value)', definition: 'Average cash spent per customer checkout—boosted smartly via thoughtful 2- or 3-item bundles.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'CARMEN Unit Economics & Bundle Lift',
      example:
        'Using CARMEN as our unit-costing learning case highlights why including jar + soy wax + fragrance load + outer box + breakage cushion keeps retail pricing profitable even when offering free-shipping bundles.',
      ventureTieIn: {
        brandId: 'carmen',
        brandName: 'CARMEN',
        statusNote: 'Learning Example',
        application: 'Full landed COGS spreadsheets verify retail prices leave comfortable room for packaging, fulfillment, and fair profit.',
      },
    },
    demo: {
      title: 'Run a Complete Unit Margin Check in Google Sheets',
      tools: ['Google Sheets'],
      sampleInput: '1 physical SKU or 1 service bundle.',
      steps: [
        'List EVERY micro-cost line vertically (Ingredient/Material A, B, Label, Outer Box, Card Insert, Gateway 2%, Packing Tape).',
        'Sum to `Total Unit COGS`.',
        'Test 3 retail prices (`2.5x`, `3.5x`, `4x`) calculating Gross Margin % (`=(Price-COGS)/Price`) AND Net Left After ₹90 Courier Fee.',
        'Model 1 Duo Gift Bundle seeing how shipping once boosts profit margin sharply!',
      ],
      expectedOutput: 'Formula-driven Margin & Bundle Pricing Sheet.',
      aiPrompt: 'Help me list every overlooked micro-cost inside a physical e-commerce order (packaging, labels, payment fee, damage cushion, courier) for [product type] and give clean Google Sheets formulas for Gross Margin %.',
      troubleshooting: 'Check if retail marketplaces (Amazon/Nykaa/Etsy) take 15–30%+ commission before promising discount codes! Always calculate worst-case net margin first.',
    },
    activity: {
      title: 'Spot the Silent Profit Leak',
      objective: 'Stop giving margins away accidentally.',
      scenario: 'Offering "Free Shipping + 20% Off Sitewide!".',
      actions: [
        'Take your sample ₹600 product with ₹200 COGS and ₹90 courier.',
        'Apply 20% Discount (`₹480`) minus COGS (`₹200`) minus Free Shipping (`₹90`) minus ₹10 Gateway = ₹180 left BEFORE ads/rent/tax!',
        'Design a smarter "Free Shipping Above ₹999" duo bundle protecting healthy margin.',
      ],
      expectedOutput: 'Calculated margin comparison showing bundle win.',
      reflection: 'Why do smart e-commerce sites set Free Shipping thresholds just slightly above 1 single item’s price?',
    },
    mistakes: [
      { mistake: 'Pricing by copying an unverified competitor without knowing their bulk factory costs', why: 'You might copy someone silently losing cash.', fix: 'Calculate strictly from YOUR actual Landed COGS + desired margin.' },
      { mistake: 'Running frequent 30% discount codes on thin margins', why: 'Trains buyers to wait for sales and wipes out profit.', fix: 'Use value-added bundles or gift minis instead.' },
    ],
    takeaways: [
      'Include packaging, labels, inserts, breakage cushion, courier, and payment gateway % inside Unit Cost math.',
      'Aim for healthy ~60–75%+ gross margins (`3x–4x` COGS) on physical goods so marketing & retail scaling remain possible.',
      'Protect profit using AOV-boosting bundles and free-shipping thresholds rather than slashing prices continuously.',
    ],
    assignment: {
      title: 'Full Landed COGS & Margin Pricing Sheet',
      brief: 'Build a clean Google Sheet breaking down full unit costs, Gross Margin % across 3 price points, and 1 profit-protecting Duo Bundle.',
      deliverable: 'Google Sheets Unit Margin Calculator',
      submissionChecklist: ['Every packaging & gateway micro-cost included', 'Gross Margin % formula accurate', 'Free-shipping bundle modeled'],
    },
    quiz: {
      mcqQuestion: 'A founder pays ₹180 for wax/jar, ₹40 for box/label/insert, ₹80 courier, and ₹15 payment fee (Total ₹315) and sells for ₹400 on "Free Shipping". How much remains to cover brand rent, photography, marketing, taxes, and founder salary?',
      mcqOptions: [
        '₹220 profit',
        'Only ₹85 per candle—dangerously thin if an ad click or breakage occurs',
        '₹400 pure profit',
        '₹1,000',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Forgetting packaging, shipping, and fee math turns busy sales into tiny stressed margins.',
      tfStatement: 'True or False: Raising Average Order Value (AOV) via a thoughtful 2-product bundle spreads fixed shipping costs across two items and strengthens profit.',
      tfIsTrue: true,
      tfExplanation: 'Paying courier and box costs once for a double order lifts net margin noticeably.',
      scenarioQuestion: 'How does setting "Free Shipping on Orders Above ₹999" help a brand whose single hero bottle costs ₹650?',
      scenarioOptions: [
        'Encourages shoppers pleasantly to add a second item or travel kit, lifting order profit enough to comfortably absorb courier fees',
        'Chases shoppers away',
        'Removes shipping companies',
        'Lowers bottle cost automatically',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Threshold bundles turn shipping perks into higher-margin multi-unit orders.',
      shortQuestion: 'Why do D2C physical product brands typically aim for retail prices at least 3×–4× production COGS?',
      shortAnswer: 'Because healthy gross margins must cover marketing/customer acquisition, shipping/packaging, overhead, damaged returns, taxes, and potential retail wholesale cuts.',
    },
    externalKeys: ['google_workspace', 'shopify', 'razorpay'],
    relatedIds: ['ENT08', 'FIN06', 'PROD11'],
  },
  ENT12: {
    id: 'ENT12',
    audience: 'Home-based women founders starting lean on modest personal savings',
    priorKnowledge: 'Helpful after ENT01 and ENT11.',
    toolAlternatives: 'Free-tier SaaS stack (Canva, Notion, Google Workspace, WhatsApp Business).',
    introMeaning:
      'Bootstrapping means building a profitable, customer-funded business from home on minimal upfront savings—spending cash strictly on things directly driving buyer trust or delivery while refusing vanity expenses like premature office rent or custom software.',
    whyMatters:
      'Keeping burn near zero buys you 12+ months of calm learning runway instead of panicking at Month 3 because fancy office rent ate your savings.',
    realLifeScenario:
      'Starting a design studio, e-commerce test brand, or AI tool from your dining table with under ₹10,000–₹25,000 total budget.',
    objectives: [
      'Separate essential "Revenue-Driving" early costs from tempting "Ego/Vanity" wastes.',
      'Assemble a $0–Low-Cost Modern Tech & Operations Stack cleanly.',
      'Protect personal sanity and household boundaries when launching from home.',
      'Reinvest Month 1–3 profits smartly to self-fund Batch 2 growth without debt.',
    ],
    concepts: [
      {
        title: 'Vanity Spend vs. Revenue-Driving Spend',
        meaning: 'Fancy embossed business cards, paid PR plaques, early co-working offices, and custom logo merchandise feel exciting—yet generate ZERO early revenue.',
        howItWorks: 'Ask before EVERY ₹500 spent in Months 1–3: "Does this directly build the product cleanly OR get it safely to a paying buyer this month?" If No, pause!',
        example: 'Using clean digital sticker labels on kraft bags initially rather than ordering 2,000 rigid gold-foil boxes before testing scent favorites.',
        terms: [
          { term: 'Bootstrapping', definition: 'Growing an independent company cleanly out of modest personal savings and reinvested early customer sales—retaining 100% ownership.' },
          { term: 'Profit Reinvestment Loop', definition: 'Rolling early Batch 1 surplus straight back into better packaging or tools for Batch 2.' },
        ],
      },
      {
        title: 'The Zero-Bloat Free Starter Tech Stack',
        meaning: 'Stop paying 8 monthly SaaS subscriptions on Day 1! Free tiers cover almost everything until revenue flows.',
        howItWorks: 'Google Workspace (Docs/Sheets/Forms) + Canva Free + Notion Free + WhatsApp Business + Payment Links run a clean startup for near ₹0/month software cost.',
        example: 'Running an entire boutique pre-order launch using Canva + Google Forms + WhatsApp Business before ever paying monthly Shopify fees.',
        terms: [
          { term: 'Fixed Overhead', definition: 'Recurring monthly bills (rent, subscriptions) you owe every month even when zero sales arrive—keep this ultra tiny early!' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Self-Funding Batch by Batch',
      example:
        'Using digital Canva labels on kraft packaging for Batch 1 (20 units) funded Batch 2’s custom glass & printed belly bands purely out of happy buyer cash—zero debt taken.',
    },
    demo: {
      title: 'Audit & Slash a Starter Budget by 60% Without Cutting Quality',
      tools: ['Google Sheets'],
      sampleInput: 'Dream startup shopping list (custom website agency ₹40k, office desk ₹15k, 1,000 boxes ₹30k, stationery ₹5k).',
      steps: [
        'List every planned startup expense inside Google Sheets.',
        'Tag each strictly: `Customer-Critical Now` vs `Nice-Later Vanity`.',
        'Replace bloated fixed expenses cleanly with lean free/low-MOQ options (e.g., AI/no-code starter page + 30 sticker labels).',
        'Verify your total Month-1 launch budget stays comfortably inside your ENT01 Affordable Loss ceiling!',
      ],
      expectedOutput: 'Lean zero-debt Month-1 Bootstrapped Launch Budget.',
      aiPrompt: 'Review this Month-1 startup spending wish list [paste list]. Cut unnecessary vanity costs mercilessly while keeping customer quality high—suggest free or low-cost starter swaps for each.',
      troubleshooting: 'Never sacrifice *product safety or food/skin hygiene compliance* when cutting costs! Trim fancy boxes and office desks, NEVER trim safety testing or truthful labeling.',
    },
    activity: {
      title: 'The Free-Stack Challenge',
      objective: 'Prove you can launch smoothly on near-zero recurring software fees.',
      scenario: 'Setting up operations today.',
      actions: [
        'Map 5 digital needs (Landing Page, Form, Tracking Sheet, Graphics, Customer Messaging) using strictly free tiers.',
        'Verify total recurring monthly software overhead sits under ₹1,000/month.',
      ],
      expectedOutput: 'Complete Free-Tier Startup Stack map.',
      reflection: 'Why does holding 100% equity cleanly without external debt feel liberating when running Batch 1–3?',
    },
    mistakes: [
      { mistake: 'Spending 80% of starter budget on offices, merch, and giant bulk packaging before sale #1', why: 'Drains cash before learning what buyers actually prefer.', fix: 'Keep fixed overhead near zero; order tiny flexible batches.' },
      { mistake: 'Cutting safety/compliance corners to save money', why: 'Dangerous and illegal.', fix: 'Trim ego expenses cleanly while maintaining full safety integrity.' },
    ],
    takeaways: [
      'Protect cash ruthlessly in Months 1–3: spend only on product craft/safety and direct customer reach.',
      'Free tools (Canva, Google Forms/Sheets, Notion, WhatsApp Business) run lean early launches effortlessly.',
      'Roll Batch 1 profits directly into Batch 2 upgrades—owning 100% of your growing venture.',
    ],
    assignment: {
      title: 'Lean Bootstrapped Launch Budget & Free Tech Stack',
      brief: 'Submit a 1-page Month-1 Budget cutting vanity overhead down strictly to essential launch spend paired with a Free-Tier Tool Stack.',
      deliverable: 'Lean Budget Sheet + Free Stack Map',
      submissionChecklist: ['Every item tagged Essential vs Vanity', 'Zero unnecessary recurring software bloat', 'Inside Affordable Loss ceiling'],
    },
    quiz: {
      mcqQuestion: 'Which Month-1 expense is usually a "Vanity Cost" a home-based founder should skip at first?',
      mcqOptions: [
        'Testing product packaging safety and courier durability',
        'Leasing a dedicated private office and printing 2,000 embossed folders before winning Client/Order #1',
        'Buying essential raw ingredients for a 20-unit test batch',
        'Keeping a separate business tracking ledger',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Fixed office leases and oversized early print runs burn runway without proving customer demand.',
      tfStatement: 'True or False: Bootstrapping gives founders complete ownership and freedom from premature investor pressure while iterating Product v1.',
      tfIsTrue: true,
      tfExplanation: 'Zero debt and 100% ownership keep decision-making calm and customer-focused.',
      scenarioQuestion: 'A solo builder thinks she must spend ₹45,000 hiring an agency to code a simple showcase site before testing her service offer. What bootstrapped swap works today?',
      scenarioOptions: [
        'Build a crisp 1-page Notion, Framer, or v0 waitlist site cleanly in one weekend for near ₹0 and invest saved cash into customer outreach/testing',
        'Borrow ₹45,000 on credit card',
        'Wait 2 years saving up',
        'Launch with zero contact details',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Lean no-code pages validate offers swiftly while keeping cash reserves intact.',
      shortQuestion: 'Which costs should you NEVER cut when bootstrapping a physical product?',
      shortAnswer: 'Product safety, hygiene, truthful compliant ingredient/usage labeling, and safe protective shipping packaging.',
    },
    externalKeys: ['canva', 'notion', 'whatsapp_business'],
    relatedIds: ['ENT01', 'ENT11', 'FIN05'],
  },
  ENT13: {
    id: 'ENT13',
    audience: 'Founders partnering with friends, spouses, classmates, or co-builders',
    priorKnowledge: 'Helpful after ENT07.',
    toolAlternatives: 'Google Docs Founder Agreement Checklist, Slicing Pie / Vesting concepts.',
    introMeaning:
      'Co-founder alignment means having awkward, crystal-clear conversations *before* money arrives—agreeing cleanly on roles, weekly hour commitments, 4-year equity vesting with a 1-year cliff, and graceful exit paths if life shifts.',
    whyMatters:
      'Co-founder breakups kill more promising startups than competitors! Splitting equity "50/50 purely out of friendship" on Day 1 without a 1-year vesting cliff leaves a working founder stuck carrying someone who quit after 6 weeks owning half the company forever.',
    realLifeScenario:
      'Teaming up with a best friend or sibling on an exciting venture and wanting to protect BOTH the business AND your friendship long term.',
    objectives: [
      'Complete the 10-Question Co-Founder Alignment Audit covering hours, money, and exit goals.',
      'Explain why 4-Year Equity Vesting with a 1-Year Cliff protects BOTH co-founders fairly.',
      'Understand why lazy Day-1 "50/50 forever with zero vesting" splits fail so painfully.',
      'Draft a clear written Memorandum of Understanding (MOU) checklist before sharing equity.',
    ],
    concepts: [
      {
        title: 'Vesting + 1-Year Cliff (Your Friendship Insurance Policy)',
        meaning: 'Imagine giving your friend 50% ownership upfront and she lands a dream overseas job in Month 2—without vesting, she walks away keeping 50% permanently while you sweat for 5 years!',
        howItWorks: 'Standard 4-Year Vesting with 1-Year Cliff: If someone leaves before Month 12, they keep 0% equity (or small fair advisory tiny sliver); at Month 12, 25% vests cleanly, then monthly over Years 2–4.',
        example: 'Even solo founders committing together should apply identical mutual vesting—fairness cuts both ways cleanly!',
        terms: [
          { term: 'Equity Vesting', definition: 'Earning your agreed ownership shares steadily over 3–4 years of real active contribution rather than all on Day 1.' },
          { term: '1-Year Cliff', definition: 'Minimum 12-month active probation period before the first 25% of founder equity locks in permanently.' },
        ],
      },
      {
        title: 'The 3 Alignment Checkpoints Every Pair Avoids',
        meaning: 'Friendly chats skip hard stuff—ask cleanly upfront: 1) Weekly hours committed? 2) Who holds tie-breaker say in which domain? 3) What happens if one partner needs cash salary in Month 6 while the other waits?',
        howItWorks: 'Put honest answers into a signed plain-English Co-Founder Alignment Sheet first, then formalize legally with a qualified startup lawyer when incorporating.',
        example: 'Founder A owns Product & Operations (`CEO/Ops Lead`); Founder B owns Brand, Growth & Partnerships (`Growth Lead`)—clear lanes prevent duplicate clashes.',
        terms: [
          { term: 'Deadlock Tie-Breaker', definition: 'Explicit rule deciding how split 50/50 votes resolve calmly without freezing the company.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Protecting Friendships With Clear Expectations',
      example:
        'Two college friends who initially assumed equal full-time excitement discovered via a 30-minute Co-Founder Alignment Audit that one could commit 35 hrs/wk while the other only had 6 hrs/wk—adjusting cleanly to Founder (85%) + Early Part-Time Advisor (15% vested) saved both venture and friendship.',
    },
    demo: {
      title: 'Walk Through a 6-Question Co-Founder Alignment Discussion',
      tools: ['Google Docs Alignment Sheet'],
      sampleInput: 'Hypothetical or real 2-person founding pair.',
      steps: [
        'Each partner writes answers *privately* first to 6 questions (Weekly Hours, Cash Needed Month 6, Exit vs Lifestyle Goal, Domain Ownership, Stress Trigger, Leave Scenario) so nobody just copies the louder voice.',
        'Swap docs calmly and discuss differences warmly.',
        'Write down clean Domain Ownership + Vesting Clause expectation into a draft Founder Alignment Sheet.',
      ],
      expectedOutput: 'Honest completed Co-Founder Alignment Sheet.',
      aiPrompt: 'Give me 8 thoughtful, zero-awkwardness Co-Founder Alignment questions two friends should answer separately before splitting startup roles or equity.',
      troubleshooting: 'Never feel awkward asking for vesting! Anyone insulted by earning ownership fairly over 4 years of real work is waving a huge warning flag upfront.',
    },
    activity: {
      title: 'Role Lane + Tie-Breaker Test',
      objective: 'Eliminate "both of us decide everything" bottlenecks.',
      scenario: 'Dividing responsibilities on a 2-person startup.',
      actions: [
        'List 6 core startup buckets (Product/Tech, Marketing/Brand, Finance/Tax, Customer Support, Operations, Strategy).',
        'Assign exactly ONE Primary Owner per bucket.',
        'Write 1 clear Deadlock Resolution rule if two founders ever disagree sharply.',
      ],
      expectedOutput: 'Clear Ownership Matrix + Deadlock Rule.',
      reflection: 'Why does having one clear decision owner per lane speed execution while staying respectful?',
    },
    mistakes: [
      { mistake: 'Splitting equity 50/50 casually on WhatsApp without vesting cliffs', why: 'Creates catastrophic dead-equity traps if someone leaves early.', fix: 'Always build standard 4-year vesting + 1-year cliff into formal agreements.' },
      { mistake: 'Avoiding money/workload talks because "We’re close friends!"', why: 'Unspoken mismatch ruins friendships fast once real cash arrives.', fix: 'Talk openly and kindly while stakes are low.' },
    ],
    takeaways: [
      '4-year vesting with a 1-year cliff protects every co-founder’s fairness equally.',
      'Answer workload, cash timeline, and role lane questions *separately* first before launching.',
      'Consult a real local startup lawyer before signing formal company equity filings.',
    ],
    assignment: {
      title: 'Co-Founder Alignment & Ownership Charter Draft',
      brief: 'Complete the 8-Question Alignment Audit, 6-Bucket Ownership Split, and Draft Vesting/Exit Checklist (for review with legal counsel when incorporating).',
      deliverable: 'Co-Founder Alignment Charter',
      submissionChecklist: ['Clear separate role owners', '4-year / 1-year vesting principle noted', 'Deadlock & exit scenario addressed'],
    },
    quiz: {
      mcqQuestion: 'What happens if two friends split startup equity 50/50 on Day 1 WITHOUT vesting, and one friend quits cleanly in Week 6?',
      mcqOptions: [
        'Her shares automatically return seamlessly',
        'She legally retains 50% ownership forever ("dead equity") while the remaining founder does 100% of the work—making investment or fairness nearly impossible',
        'Equity doubles cleanly',
        'The company auto-deletes',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Standard vesting + 1-year cliff prevent unvested departures from permanently owning half a company.',
      tfStatement: 'True or False: Answering alignment questions about weekly hours and financial needs privately before comparing notes helps prevent friends from simply agreeing out of politeness.',
      tfIsTrue: true,
      tfExplanation: 'Private written answers surface honest discrepancies early when they are easy to solve.',
      scenarioQuestion: 'Two partners want to co-found: Meera has 40 hrs/wk and drives product & sales; Priya loves helping 5 hrs/wk on weekends around her full-time corporate job. How should equity & roles reflect reality?',
      scenarioOptions: [
        'Align ownership proportionately with committed effort/risk (e.g., Majority Lead Founder + Minority Part-Time Co-Founder/Advisor, both vested cleanly)',
        'Force fake 50/50 anyway out of guilt',
        'Never write anything down',
        'Ban Priya from working',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Proportionate vested ownership matches real contribution and stops silent resentment.',
      shortQuestion: 'How does a 1-Year Cliff inside a 4-year vesting schedule work?',
      shortAnswer: 'Zero shares vest permanently until completing 12 months of active commitment; at Month 12, 25% locks in, and the remaining 75% vests steadily month by month over Years 2–4.',
    },
    externalKeys: ['startup_india', 'notion'],
    relatedIds: ['PERS16', 'ENT14', 'ADV03'],
  },
  ENT14: {
    id: 'ENT14',
    audience: 'Indian and global startup founders planning formal registrations & brand safety',
    priorKnowledge: 'Helpful after ENT10.',
    toolAlternatives: 'Official Govt Portals (Startup India, Udyam Registration), trademark search, licensed CA guidance.',
    introMeaning:
      'Business legal basics demystify when to stay a simple Sole Proprietorship vs. register an LLP or Private Limited company, how free government portals like Udyam & Startup India work, and how to check brand names/trademarks before falling in love with one.',
    whyMatters:
      'Beginners either paralyze for 6 months thinking they need ₹30,000 Private Limited incorporations before testing a ₹500 product—or scale recklessly with zero brand trademark checks until receiving a cease-and-desist letter!',
    realLifeScenario:
      'Your pilot worked cleanly! Now you want to understand simple legal setup steps, trademark checks, and avoiding middleman registration scams.',
    objectives: [
      'Compare Sole Proprietorship, Partnership, LLP, and Private Limited structures at a beginner overview level.',
      'Know when zero-fee official portals (Udyam MSME Registration / Startup India) apply cleanly.',
      'Run basic Domain + Handle + Public Trademark searches BEFORE printing packaging or buying inventory.',
      'Recognize fake third-party `.org`/`.com` clone portals charging hidden fees for free government registrations.',
    ],
    concepts: [
      {
        title: 'Matching Legal Complexity Strictly to Business Stage',
        meaning: 'You do NOT need a complex Private Limited company with annual audit fees to test a small pilot or sell 20 candles! Start simple and upgrade neatly when investors, liability, or scale demand it.',
        howItWorks: 'Stage 1 Validation: Simple compliant Sole Proprietorship / local trade norms + current account + CA advice. Stage 2 Venture/Partners/Risk: Incorporate LLP or Private Limited cleanly with qualified CA/CS.',
        example: 'Verifying Udyam MSME registration strictly on `udyamregistration.gov.in` (`.gov.in` official domain = free government filing!).',
        terms: [
          { term: 'Official `.gov` Verification', definition: 'Checking `.gov.in` or official national government domains so lookalike ad agencies never charge fake fees.' },
          { term: 'Trademark Clearance', definition: 'Searching official public trademark databases across relevant product classes BEFORE printing labels or buying domains.' },
        ],
      },
      {
        title: 'Essential Brand & Customer Policy Hygiene',
        meaning: 'Every public website, digital tool, or e-commerce brand needs basic Privacy Policy, Terms, Shipping/Refund terms, and product safety/licensing compliance tailored to its category.',
        howItWorks: 'Verify food/cosmetic/skin category rules (e.g., FSSAI for packaged foods, cosmetic licensing & INCI labels for skincare like ESSÉNORA) strictly via official government authorities or certified consultants.',
        example: 'Running a quick official public trademark class check (Class 3 Cosmetics/Candles vs Class 41 Education) before finalizing a brand logo.',
        terms: [
          { term: 'Limited Liability', definition: 'Legal separation (in LLP/Pvt Ltd entities) protecting personal household assets from ordinary business debts.' },
        ],
      },
    ],
    table: {
      headers: ['Structure (Overview)', 'Compliance Load', 'Best Typical Stage'],
      rows: [
        ['Sole Proprietorship', 'Lowest; simple filings', 'Solo freelancers, early tiny pilot D2C tests'],
        ['LLP (Limited Liability Partnership)', 'Moderate; protects personal assets', 'Co-founder agencies, studios, services not raising VC'],
        ['Private Limited (Pvt Ltd)', 'High; strict audits & board filings', 'Funded tech startups raising angel/VC equity'],
      ],
    },
    realWorldCase: {
      label: 'Trademark & Label Safety Check (ESSÉNORA & CARMEN)',
      example:
        'Before investing in packaging dies for skincare or fragrance concepts, checking official domain/trademark availability and cosmetic safety compliance protects founders from forced expensive rebrands later.',
    },
    demo: {
      title: 'Run a 4-Step Brand Name Safety & Official Portal Check',
      tools: ['Startup India portal (startupindia.gov.in)', 'Udyam official `.gov.in` portal', 'Official Trademark public search'],
      sampleInput: 'A candidate startup or brand name.',
      steps: [
        'Search exact candidate name on Google in quotes (`"Brand Name"`) + domain `.com`/`.in` + social handles.',
        'Check your country’s official public Trademark Registry inside relevant categories (e.g., Class 3 cosmetics/candles, Class 9/42 software, Class 41 education).',
        'Verify that any government schemes (Udyam, Startup India) end cleanly in official `.gov.in` / government domains—never sponsored ad lookalikes!',
        'List 2 concrete questions to verify with a qualified local Chartered Accountant before opening tax registrations.',
      ],
      expectedOutput: 'Brand safety check + list of real CA/legal questions tailored to your model.',
      aiPrompt: 'Act as an educational business guide (include a reminder to confirm with a local CA/lawyer). Explain in plain language the compliance and labeling checklist a small [candle / skincare / SaaS / freelance] business should review before launching publicly in India.',
      troubleshooting: 'Educational Academy notes are NOT substitutes for formal legal or tax advice! Always confirm regional GST thresholds, food/cosmetic permits, and entity setup directly with a certified CA/CS.',
    },
    activity: {
      title: 'Spot Official vs. Lookalike Scams',
      objective: 'Save thousands of rupees lost to misleading ad middlemen.',
      scenario: 'Searching "Udyam registration" or "Trademark filing" on Google.',
      actions: [
        'Bookmark official `.gov.in` portals (`startupindia.gov.in`, `udyamregistration.gov.in`) directly.',
        'Spot how top paid Google Ad results often imitate government logos charging ₹3,500+ fees for free forms.',
      ],
      expectedOutput: 'Verified official bookmarks saved.',
      reflection: 'Why is checking the actual `.gov` domain bar before entering personal IDs or paying online crucial?',
    },
    mistakes: [
      { mistake: 'Spending ₹25k incorporating a Private Limited company before validating 1 paying buyer', why: 'Creates expensive annual compliance bills even on zero revenue.', fix: 'Validate lean first; incorporate cleanly when scale or equity requires.' },
      { mistake: 'Falling for sponsored `.org` / `.in` clone websites posing as government portals', why: 'Ad agencies buy top Google spots legally above real `.gov.in` links.', fix: 'Always inspect URL endings (`*.gov.in`) carefully.' },
    ],
    takeaways: [
      'Start lean (Proprietorship/solo compliance) while validating early; adopt LLP/Pvt Ltd cleanly when partners, risk, or VC funding dictate.',
      'Check public trademark registries & handles BEFORE printing packaging or locking brand domains.',
      'Verify `.gov.in` / official government domains directly and consult a qualified CA/CS for regional filings.',
    ],
    assignment: {
      title: 'Brand Clearance & Compliance Question Brief',
      brief: 'Run name/domain/trademark checks on 2 candidate venture names and prepare a 5-question consultation brief for a local CA/legal advisor.',
      deliverable: 'Clearance Check + 5-Question CA Brief',
      submissionChecklist: ['Official `.gov` links verified', 'Name conflicts checked across handles & class', 'Category-specific permits listed for CA check'],
    },
    quiz: {
      mcqQuestion: 'Which step should happen BEFORE ordering printed labels or boxes for a new skincare or candle brand name?',
      mcqOptions: [
        'Pick whichever name rhymes first',
        'Check official public trademark registries in your product class, domain availability, and conflicting active brands',
        'Order 5,000 boxes blind and pray',
        'Pay an unverified ad link claiming instant trademarks',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Early trademark and domain checks avoid devastating legal rebrands later.',
      tfStatement: 'True or False: All websites appearing at the very top of Google search when typing "Udyam Registration" are official free government websites.',
      tfIsTrue: false,
      tfExplanation: 'Private agencies often run paid Google Ads above real `.gov.in` links—always verify the official `.gov.in` URL.',
      scenarioQuestion: 'A founder tests a weekend digital Notion pack planning ₹10,000 monthly side sales initially. Should she spend ₹25,000 incorporating a complex Private Limited company before launching weekend #1?',
      scenarioOptions: [
        'No—validate demand leanly under simple local compliance / Sole Proprietorship guidance first, then upgrade structure when scale warrants it',
        'Yes—incorporate 3 international holdings immediately',
        'Never keep tax records',
        'Skip all sales forever',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Matching entity complexity to actual venture stage preserves precious starter cash.',
      shortQuestion: 'Why check official Startup India (`startupindia.gov.in`) directly instead of random WhatsApp forwards?',
      shortAnswer: 'Official portals publish accurate eligibility, recognition steps, and authentic government women-entrepreneurship schemes free from middleman fees.',
    },
    externalKeys: ['startup_india', 'udyam'],
    relatedIds: ['ENT12', 'ENT13', 'FIN10'],
  },
  ENT15: {
    id: 'ENT15',
    audience: 'Founders fulfilling recurring orders smoothly without constant firefighting',
    priorKnowledge: 'Helpful after ENT10 and ENT11.',
    toolAlternatives: 'Notion/Google Sheets Vendor & Order Tracker, Google Forms.',
    introMeaning:
      'Lightweight operations mean building simple repeatable checklists (SOPs), reliable backup vendor sheets, and batch quality gates so every customer order ships cleanly—even on hectic weeknights when you’re tired.',
    whyMatters:
      'Winning Customer #10 feels thrilling until forgetting an instruction card, running out of jars on Friday, or shipping a scratched bottle sparks refunds. Lightweight systems scale calm execution.',
    realLifeScenario:
      'Managing weekly supplies, customer shipments, vendor lead times, and quality inspection neatly as orders climb from 5 to 50.',
    objectives: [
      'Document 3 essential mini-SOPs (Production/Delivery · Quality Inspection · Order Dispatch).',
      'Build a 2-Supplier Backup Sheet tracking MOQs, Lead Times, and Unit Costs.',
      'Calculate simple Reorder Points so hero supplies never suddenly run empty mid-drop.',
      'Spot quality flaws *before* orders ever leave your desk.',
    ],
    concepts: [
      {
        title: 'The Backup Vendor & Lead-Time Rule',
        meaning: 'Relying on 1 mysterious vendor for bottles, labels, or printing leaves your entire store frozen when that vendor gets sick or runs late.',
        howItWorks: 'Always vet at least 1 Primary Vendor + 1 Tested Backup Vendor for every critical input; track Lead Time in days so you reorder while buffer stock still covers 2+ weeks.',
        example: 'Tracking `Reorder Trigger = Weekly Sales × Lead Weeks + 1 Week Safety` cleanly in Google Sheets.',
        terms: [
          { term: 'MOQ (Minimum Order Quantity)', definition: 'Smallest batch size a supplier agrees to sell per order.' },
          { term: 'Safety Buffer Stock', definition: 'Extra cushion units kept in reserve covering supplier delays or surprise sales spikes.' },
        ],
      },
      {
        title: '5-Box Dispatch QA Checklist',
        meaning: 'A 30-second physical or digital quality check saves 50-dollar headache replacements.',
        howItWorks: 'Print/pin 5 crisp check boxes beside your packing station (Correct Item/Size? Clean Seal/Label Straight? Care Card Inside? Protected Padding? Address/Tracking Logged?).',
        example: 'Checking every CARMEN glass vessel seal + cotton padding + scent safety sticker cleanly before sealing tape.',
        terms: [
          { term: 'SOP (Standard Operating Procedure)', definition: 'Short numbered checklist making quality effortless and easy to hand off later.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Operations Hygiene in Physical & Digital Fulfillment',
      example:
        'Keeping a 1-page Dispatch QA Sheet and 2 vetted label suppliers prevents chaotic scramble drops during festive sales.',
    },
    demo: {
      title: 'Create a Vendor Tracker + 5-Point QA Dispatch SOP',
      tools: ['Google Sheets', 'Google Docs'],
      sampleInput: '3 essential supplies or freelance workflows.',
      steps: [
        'In Google Sheets, create tabs: `01_Vendor_List` (Primary + Backup, MOQ, Lead Days, Contact) and `02_Order_Log`.',
        'Add a `Reorder At` column using simple lead-time math (`Weekly usage × Lead weeks + safety buffer`).',
        'Write a clean 6-line Fulfillment QA SOP in Docs anyone could follow in 5 minutes without calling you.',
      ],
      expectedOutput: 'Working Ops Sheet + Printable 6-Line QA Checklist.',
      aiPrompt: 'Create a clean 6-step Quality Assurance & Packing SOP checklist plus a 7-column Vendor & Inventory Google Sheet layout for a small startup selling [product or digital kit].',
      troubleshooting: 'Test your actual packing box once by dropping a sample tightly packed dummy jar gently onto carpet from waist height—catching weak corners before couriers toss it saves disasters!',
    },
    activity: {
      title: 'Single-Point-of-Failure Audit',
      objective: 'Spot hidden fragile dependencies before busy days expose them.',
      scenario: 'Your current startup or freelance desk.',
      actions: [
        'Name your top 3 critical dependencies (e.g., bottle supplier, local print shop, main Canva/hosting tool).',
        'Identify where NO backup exists yet and add 1 vetted alternative contact/method cleanly.',
      ],
      expectedOutput: 'Backup resilience list covering top 3 operational dependencies.',
      reflection: 'Why does organizing SOPs early for a 1-person team feel effortless compared to panicking when orders triple?',
    },
    mistakes: [
      { mistake: 'Buying supplies only after completely hitting zero inventory', why: 'Forces panic express air shipping or halting orders for 10 days.', fix: 'Set simple Google Sheets Reorder Trigger points.' },
      { mistake: 'Keeping vendor phone numbers and special instructions solely in your head or random chats', why: 'Impossible to delegate or troubleshoot quickly.', fix: 'Centralize inside 1 clean shared sheet.' },
    ],
    takeaways: [
      'Maintain 1 Primary + 1 Backup vendor for every critical material or print step.',
      'Calculate simple Reorder Triggers (`Usage × Lead Time + Safety Cushion`) so hero items stay stocked.',
      'A 30-second 5-point Dispatch QA checklist slashes breakage, wrong-item returns, and stress.',
    ],
    assignment: {
      title: 'Lightweight Operations & Vendor Resilience Hub',
      brief: 'Build a 2-vendor backup sheet with Reorder Math + 1 printable 6-step Quality & Dispatch SOP.',
      deliverable: 'Vendor Sheet + Printable QA SOP',
      submissionChecklist: ['Backup vendor per key input', 'Reorder trigger formula set', '6-step QA checklist tested'],
    },
    quiz: {
      mcqQuestion: 'If a supplier takes 2 weeks to deliver jars and you sell ~15 candles weekly, when should you place your next jar reorder?',
      mcqOptions: [
        'Wait until you hold 0 jars left',
        'At least around ~40–45 jars remaining (2 weeks delivery lead + ~1 week safety buffer)',
        'Only once customers complain',
        'Never track inventory',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Ordering by lead time plus safety buffer prevents stockouts cleanly.',
      tfStatement: 'True or False: Writing simple repeatable checklists (SOPs) is useful only after hiring 20 employees.',
      tfIsTrue: false,
      tfExplanation: 'SOPs eliminate errors and fatigue for solo founders immediately and make future hiring seamless.',
      scenarioQuestion: 'Your sole packaging box printer suddenly shuts for family holidays right before a seasonal launch. How does smart operations planning prevent meltdown?',
      scenarioOptions: [
        'Switch calmly to your pre-vetted Backup Vendor from your Vendor Sheet or temporary digital sticker run',
        'Cancel all customer orders permanently',
        'Ship fragile glass in thin paper envelopes',
        'Ghost customers for 3 weeks',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Pre-vetted backups keep fulfillment flowing calmly through surprises.',
      shortQuestion: 'What does MOQ stand for, and why check it before locking suppliers?',
      shortAnswer: 'Minimum Order Quantity—knowing MOQ prevents small startups from getting trapped buying 5,000 units before testing Batch 1.',
    },
    externalKeys: ['notion', 'google_workspace'],
    relatedIds: ['ENT12', 'PROD08', 'PROD12'],
  },
  ENT16: {
    id: 'ENT16',
    audience: 'Founders ready to convert strangers and warm leads into their first 10 genuine buyers',
    priorKnowledge: 'Helpful after ENT10.',
    toolAlternatives: 'WhatsApp Business, LinkedIn, Referral/Thank-You Note templates.',
    introMeaning:
      'Getting your first 10 paying customers almost NEVER comes from fancy Facebook ads or viral luck—it comes from unscalable human hustle: warm personal conversations, targeted communities, local pop-ups, and turning Buyer #1’s delight into Buyer #2’s referral.',
    whyMatters:
      'Running paid ads before perfecting your pitch burns money fast. Manually winning your first 10 real paying buyers gives priceless face-to-face feedback on objections, phrasing, and delight.',
    realLifeScenario:
      'You built your MVO and pricing sheet cleanly—now how do you get those crucial first 10 genuine sales without begging friends awkwardly?',
    objectives: [
      'Execute 4 high-trust First-10 acquisition tactics (Discovery Re-Engagement, Niche Micro-Communities, Partner Bundles, Warm Referral Loops).',
      'Invite early buyers warmly without pushy guilt ("Do you know anyone struggling with X?").',
      'Run the "Delight + 1 Question" check right after Order #1 delivers.',
      'Handle price/timing objections smoothly with curiosity rather than defensive discounts.',
    ],
    concepts: [
      {
        title: 'Do Things That Don’t Scale (Buyers 1–10)',
        meaning: 'Handwritten thank-you cards, a 2-minute personal setup call, or dropping sample sets personally at a nearby salon build magical early word-of-mouth.',
        howItWorks: 'List 25 real contacts/communities → Reach out individually referencing real problems discovered in ENT04 → Over-deliver gently for the first 10 buyers → Ask warmly for honest review + 1 peer intro.',
        example: 'Sending Discovery Interview participants from ENT04 a first-access message: "Remember how you hated clunky packaging labels? We finally fixed it cleanly—want first look?"',
        terms: [
          { term: 'Referral Loop', definition: 'Asking delighted early buyers warmly for 1 peer intro right at peak excitement (never awkwardly before delivering value!).' },
          { term: 'Objection Diagnostic', definition: 'Treating a "No/Not now" politely ("Totally fine! Just out of curiosity, was it timing, unclear fit, or price?").' },
        ],
      },
      {
        title: 'Guilt-Free Selling Means Serving Cleanly',
        meaning: 'Women often feel shy "bothering people to sell." If your product genuinely solves a real problem cleanly, withholding it out of shyness helps nobody!',
        howItWorks: 'Frame every invite around fit & outcome ("If this solves X for your week, here’s how to grab spot #3; if not needed right now, zero worries at all!").',
        example: 'Zero pushiness makes buyers relax and actually tell friends about you.',
        terms: [
          { term: 'No-Pressure Fit Frame', definition: 'Inviting buyers clearly while welcoming an honest "Not right now" warmly.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'First 10 Through Trust & Discovery Callbacks',
      example:
        'Following back up with the exact 10 people interviewed during Customer Discovery converts 3–5 immediately into founding buyers because the product visibly reflects their own words.',
    },
    demo: {
      title: 'Map Your Exact 30-Person First-10 Acquisition Sprint',
      tools: ['Google Sheets Tracker', 'WhatsApp Business / LinkedIn / Email'],
      sampleInput: 'Your MVO ready to buy today.',
      steps: [
        'Bucket 1: List 8 ENT04 interview/waitlist contacts to message first.',
        'Bucket 2: List 12 warm extended network peers (ask "Who do you know dealing with [pain]?"—never forcing *them* to buy personally!).',
        'Bucket 3: List 10 micro-community members or local partner leads.',
        'Write 1 warm No-Pressure Invite script + 1 Post-Delivery "Any surprise + referral ask" follow-up.',
      ],
      expectedOutput: '30-contact First-10 Action List + 2 warm scripts.',
      aiPrompt: 'Write a super respectful, non-pushy 55-word message re-contacting someone I interviewed 3 weeks ago for market research, letting them know our Batch-1 solution is ready cleanly without hard-selling.',
      troubleshooting: 'Ask friends "Do you know *anyone* struggling with [problem]?" rather than "Please buy my thing!" People love connecting helpful fixes to friends even when they don’t personally need the item.',
    },
    activity: {
      title: 'Ask "Who Do You Know?" Twice Today',
      objective: 'Break awkwardness around inviting buyers.',
      scenario: 'Warm outreach practice.',
      actions: [
        'Draft your No-Pressure Fit Invite naming exact problem solved and introductory batch limit.',
        'Send to 2 real warm contacts asking softly if *anyone in their circle* needs this.',
      ],
      expectedOutput: '2 non-pushy connector asks sent cleanly.',
      reflection: 'Why does asking "Who do you know?" lift awkward friendship pressure instantaneously?',
    },
    mistakes: [
      { mistake: 'Launching paid Meta/Google ads to fix zero organic interest', why: 'Paid ads amplify leaky pages and burn starter savings rapidly.', fix: 'Win Buyers 1–10 personally first so pitch & product convert reliably.' },
      { mistake: 'Pressuring close family to pity-buy things they don’t genuinely use', why: 'Distorts real demand data cleanly.', fix: 'Ask friends for *introductions* to real target buyers instead.' },
    ],
    takeaways: [
      'Unscalable personal touches win Buyers 1–10 faster and teach far more than early paid ads.',
      'Re-engage Customer Discovery interviewees and waitlist leads first.',
      'Ask friends "Who do you know struggling with [problem]?" rather than forcing pity sales.',
    ],
    assignment: {
      title: 'First-10 Customers Sprint Tracker & Scripts',
      brief: 'Assemble your 30-Lead First-10 Sprint Sheet across Waitlist, Connector Intros, and Niche Hubs + 2 respectful invite/follow-up messages.',
      deliverable: '30-Lead Sprint Sheet + 2 Scripts',
      submissionChecklist: ['Non-pushy framing used', 'Waitlist/interview leads prioritized', 'Post-delivery delight check planned'],
    },
    quiz: {
      mcqQuestion: 'Where should a new startup usually win its very first 10 paying buyers?',
      mcqOptions: [
        'Spending ₹50,000 on blind broad billboards',
        'Direct personal outreach to discovery interviewees, waitlist signups, warm connector introductions, and targeted niche communities',
        'Waiting silently on Page 8 of Google',
        'Pressuring close relatives into pity buys',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Direct high-trust conversations validate messaging fast without wasting ad cash.',
      tfStatement: 'True or False: Asking a supportive friend "Do you know anyone struggling with X?" gets better real buyers than pressuring your friend into buying something they don’t need.',
      tfIsTrue: true,
      tfExplanation: 'Connector introductions unlock genuine target users without awkwardness.',
      scenarioQuestion: 'Buyer #2 just messaged loving her Batch-1 order! When is the smartest moment to politely ask for a brief review and peer referral?',
      scenarioOptions: [
        'Right now while her delight is fresh—thanking her warmly and sharing a 1-click feedback/share note',
        '8 months later when she barely remembers buying',
        'Before shipping the order',
        'Never ask for feedback',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Peak post-delivery delight generates natural heartfelt testimonials and referrals.',
      shortQuestion: 'Why avoid running paid ads before winning your first 10 buyers manually?',
      shortAnswer: 'Direct early conversations expose confusing wording, missing product value, and real objections for free before ads amplify wasted clicks.',
    },
    externalKeys: ['whatsapp_business', 'linkedin'],
    relatedIds: ['ENT10', 'MKT05', 'MKT10'],
  },
  ENT17: {
    id: 'ENT17',
    audience: 'Founders learning to read real startup health numbers without MBA jargon',
    priorKnowledge: 'Helpful after ENT11.',
    toolAlternatives: 'Google Sheets Startup Scorecard Dashboard.',
    introMeaning:
      'Core Startup Metrics cut past useless "Vanity Metrics" (like empty social follower counts or total page hits) to track true survival vitality: Unit Economics (profit per unit after CAC), Repeat Retention, Cash Runway, and Net Monthly Profit.',
    whyMatters:
      'A business celebrating 10,000 Instagram followers or rising gross revenue can still quietly bleed bankrupt if Customer Acquisition Cost (CAC) exceeds Lifetime Value (LTV) or zero buyers come back twice.',
    realLifeScenario:
      'Reviewing your monthly startup sheet and knowing cleanly in 3 numbers whether you are growing healthy or pouring water into a leaky bucket.',
    objectives: [
      'Spot misleading Vanity Metrics vs. actionable Decision Metrics.',
      'Calculate simple Unit Economics: Gross Margin per order vs. Customer Acquisition Cost (CAC).',
      'Measure Repeat Purchase / Retention Rate to check genuine product-market love.',
      'Maintain a calm 5-Row Monthly Startup Vital Signs Sheet.',
    ],
    concepts: [
      {
        title: 'LTV vs. CAC (Does One Buyer Bring Back More Than They Cost?)',
        meaning: 'If you spend ₹400 on ads/promotions to acquire one buyer whose order only yields ₹250 gross profit—and she never buys again—scaling only accelerates losses!',
        howItWorks: 'Check `LTV (Lifetime Gross Profit per Customer) > 3 × CAC (Cost to Acquire Customer)` cleanly over time.',
        example: 'Improving scent quality + unboxing card so 35% of CARMEN buyers reorder gift sets raises LTV cleanly without buying new ads!',
        terms: [
          { term: 'Vanity Metric', definition: 'Feel-good big numbers (raw likes, total registered emails, gross GMV before costs) that fail to predict true survival.' },
          { term: 'Retention / Repeat Rate', definition: 'Percentage of customers coming back a second time—strongest signal of genuine value.' },
        ],
      },
      {
        title: 'Your 5-Number Monthly Founder Checkup',
        meaning: 'Early startups don’t need 45 dashboard gauges—watch 5 real truths monthly.',
        howItWorks: 'Track strictly: 1) Active Paying Customers, 2) Repeat / Retention %, 3) Gross Margin %, 4) Marketing Spend per New Customer (CAC), 5) Cash Left in Bank + Runway Months.',
        example: 'Spotting immediately when courier prices crept up 15% and nibbled net profit.',
        terms: [
          { term: 'Cash Runway', definition: 'How many months the business survives cleanly at current monthly net burn (`Bank Balance ÷ Net Monthly Burn`). Profitable businesses have infinite runway!' },
        ],
      },
    ],
    table: {
      headers: ['Vanity Metric (Caution)', 'Vital Health Metric (Track Closely)'],
      rows: [
        ['10,000 social likes', 'Email signups / Paying conversion %'],
        ['Gross sales ignoring refunds/costs', 'Net Profit after COGS, shipping & ads'],
        ['Total cumulative signups ever', '30-Day Active Users / Repeat Buyer %'],
      ],
    },
    realWorldCase: {
      label: 'Fixing the Leaky Bucket Early',
      example:
        'Tracking Retention revealed buyers loved a skincare cleanser yet forgot when to reorder—adding a friendly 45-day refill reminder lifted repeat sales cleanly without higher ad CAC.',
    },
    demo: {
      title: 'Build a 5-Metric Monthly Startup Dashboard in Sheets',
      tools: ['Google Sheets'],
      sampleInput: 'Sample Month 1–3 data (Orders, Revenue, COGS, Promo Spend, Repeat Orders).',
      steps: [
        'Add 5 clean rows: Paying Buyers, Repeat Buyers %, Unit Gross Profit, Promo Spend per New Buyer (CAC), Ending Cash Reserve.',
        'Add clean formulas computing Gross Profit % and LTV:CAC ratio.',
        'Notice what single lever moves net cash fastest next month (hint: boosting repeat retention!).',
      ],
      expectedOutput: 'Working 5-metric Monthly Startup Health Dashboard.',
      aiPrompt: 'Create exact beginner-friendly Google Sheets formulas for Gross Profit %, CAC (`Marketing Spend ÷ New Buyers`), Repeat Purchase %, and Runway Months so I track startup vitality cleanly.',
      troubleshooting: 'Remember: CAC uses *Marketing & Promo Spend ÷ New Customers Acquired*—keep organic vs paid split clearly so organic friends don’t mask terrible ad cost!',
    },
    activity: {
      title: 'Separate Vanity From Sanity',
      objective: 'Think critically when reading startup brag posts online.',
      scenario: 'Evaluating business milestones.',
      actions: [
        'List 2 impressive-sounding Vanity Metrics people post publicly.',
        'Write the sharp Sanity Metric question you’d ask beside each (e.g., "100k downloads -> How many open it twice in Week 2?").',
      ],
      expectedOutput: 'Vanity vs. Sanity Audit Table.',
      reflection: 'Why does having 200 loyal repeat buyers beat shouting about 5,000 one-time freebies?',
    },
    mistakes: [
      { mistake: 'Bragging about Gross Revenue ("Did ₹1 Lakh in sales!") while silently losing ₹15k on ads & courier fees', why: 'Top-line vanity masks bottom-line danger.', fix: 'Celebrate Net Margin and Cash Retained.' },
      { mistake: 'Pouring new ads into a product with 0% repeat usage', why: 'Leaky bucket drains bank fast.', fix: 'Fix product delight & retention before scaling traffic.' },
    ],
    takeaways: [
      'Watch Unit Profit, Customer Acquisition Cost (CAC), Repeat Retention, and Net Cash—not likes or gross hype.',
      'Fixing retention (repeat orders) boosts lifetime profit far cheaper than hunting endless new strangers.',
      'Five clean monthly rows in Google Sheets protect founder clarity cleanly.',
    ],
    assignment: {
      title: '5-Metric Startup Health Dashboard',
      brief: 'Set up a Google Sheets monthly tracker calculating Gross Margin %, Repeat Rate %, CAC, LTV:CAC, and Net Cash Runway across 3 test months.',
      deliverable: 'Formula-Driven Startup Health Sheet',
      submissionChecklist: ['No hardcoded totals (formulas active)', 'Vanity metrics excluded', 'CAC & Repeat Rate clear'],
    },
    quiz: {
      mcqQuestion: 'Which metric proves strongest real customer satisfaction for a skincare or software startup?',
      mcqOptions: [
        'Random viral views from non-buyers',
        'High Repeat Purchase / Active 60-Day Retention Rate',
        'Number of fonts on homepage',
        'Founder’s follower count',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Returning willingly to buy or log in again proves lasting real value.',
      tfStatement: 'True or False: If it costs ₹600 in paid ads to acquire one new customer who only generates ₹250 gross profit and never returns, scaling ads faster will make the startup lose money faster.',
      tfIsTrue: true,
      tfExplanation: 'Negative unit economics magnify losses automatically with scale.',
      scenarioQuestion: 'A startup founder celebrates crossing 5,000 free waitlist emails, yet only 3 people upgraded to the ₹499 pilot. What should her dashboard flag?',
      scenarioOptions: [
        'An urgent Conversion & Value-Alignment bottleneck between free curiosity and paid utility',
        'Total unstoppable success—scale waitlist ads 10x',
        'Hide the paid count',
        'Buy merchandise',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Low free-to-paid conversion signals either misaligned audience or unclear paid value.',
      shortQuestion: 'How do you calculate simple CAC (Customer Acquisition Cost)?',
      shortAnswer: 'Total Sales & Marketing Spend in a period divided by the number of New Paying Customers acquired in that same period.',
    },
    externalKeys: ['google_workspace', 'shopify'],
    relatedIds: ['ENT07', 'FIN06', 'FIN08'],
  },
  ENT18: {
    id: 'ENT18',
    audience: 'Women founders exploring grants, fellowships, incubators & early capital fairly',
    priorKnowledge: 'Helpful after ENT12 and ENT17.',
    toolAlternatives: 'Startup India Seed Fund/Women portal, university incubators, grant criteria checklists.',
    introMeaning:
      'Startup funding isn’t one magical VC check—smart women founders explore an honest Capital Ladder starting with Customer Revenue & Bootstrapping, moving to Non-Dilutive Women Grants, University/Govt Incubators (like Startup India), and only raising Equity Angel/VC capital when hyper-growth demands it.',
    whyMatters:
      'Giving away 30% of your company prematurely for small seed cash—or taking high-interest debt—causes deep regret, whereas non-dilutive grants and revenue-based scaling preserve ownership cleanly.',
    realLifeScenario:
      'Exploring women-entrepreneurship grants, university incubators, or deciding whether your business even *wants* venture capital.',
    objectives: [
      'Understand the crucial difference between Non-Dilutive Funding (Grants/Revenue) and Dilutive Equity (Angels/VC).',
      'Identify authentic women-founder grants, incubators, and ecosystem programs in India & globally.',
      'Evaluate honestly whether your startup fits a profitable Calm Bootstrapped Brand vs. High-Burn VC Rocket.',
      'Avoid predatory "Pay ₹50k to win guaranteed investor pitch!" scam events.',
    ],
    concepts: [
      {
        title: 'The Honest Capital Ladder (Least Dilution First)',
        meaning: 'Always seek free customer cash and equity-free grants before selling shares of your dream!',
        howItWorks: 'Rung 1: Customer Sales & Pre-orders (0% equity lost) · Rung 2: Women/Impact Grants & Pitch Competitions (0% equity lost) · Rung 3: Startup Incubators / Subsidized Govt Schemes (e.g., Startup India Seed Fund / Mudra/Stand-Up info via official portals) · Rung 4: Angel/VC Equity.',
        example: 'An artisan brand like CARMEN thrives cleanly on profitable customer sales + small non-dilutive MSME/craft grants rather than chasing Silicon Valley VC growth mandates.',
        terms: [
          { term: 'Non-Dilutive Capital', definition: 'Customer revenue, fellowships, awards, and government grants that fund growth without taking ownership shares.' },
          { term: 'Equity Dilution', definition: 'Selling permanent percentage ownership slices of your company in exchange for investor cash.' },
        ],
      },
      {
        title: 'Spotting Predatory "Investor Showcase" Scams',
        meaning: 'Real reputable accelerators, Startup India programs, and authentic angel networks DO NOT charge struggling founders steep upfront cash fees just to audition.',
        howItWorks: 'Verify programs directly on official university, government (`.gov`), or reputable accelerator domains; read fine print carefully for hidden equity grabs.',
        example: 'Ignoring cold DMs asking for "₹15,000 nomination pass to meet guaranteed billionaire VCs".',
        terms: [
          { term: 'Venture-Scale Fit', definition: 'High-tech scalable businesses targeting huge 100x growth—unlike profitable boutique businesses better kept wholly owned.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Applying Grants Before Dilution',
      example:
        'Preparing crisp Impact Metrics + Prototype Proof early lets early-stage women builders apply cleanly to reputable government seed funds & women-in-tech fellowships keeping 100% equity intact.',
    },
    demo: {
      title: 'Map Your Ideal Capital Path + Vet 2 Official Programs',
      tools: ['Startup India portal (startupindia.gov.in)', 'Google Docs Funding Checklist'],
      sampleInput: 'Your current venture model (Boutique Brand / Service / Tech Product).',
      steps: [
        'Decide honestly: Is this a Profitable Cashflow Business (aim 0% VC dilution) OR a High-Scale Tech Startup?',
        'Visit `startupindia.gov.in` directly to browse current verified women entrepreneur schemes & incubator directories.',
        'Check required prerequisites honestly (prototype ready? registered entity? pilot users?) into a 1-page Grant Readiness Sheet.',
      ],
      expectedOutput: 'Honest Capital Fit choice + 2 vetted real grant/incubator requirements checked.',
      aiPrompt: 'Help me evaluate whether a [Boutique Brand / SaaS Micro-App] fits Bootstrapping + Non-Dilutive Grants vs. Angel VC Equity cleanly, and list 5 standard documents legitimate incubators ask for.',
      troubleshooting: 'Don’t spend 6 months endlessly writing grant essays while neglecting paying customer #3! Grants reward momentum—winning customers makes grant applications 10x stronger.',
    },
    activity: {
      title: 'Check Genuine Grant Eligibility Early',
      objective: 'Replace vague rumors with verified portal facts.',
      scenario: 'Planning Year 1 capital.',
      actions: [
        'Browse `startupindia.gov.in` for 10 minutes noting exact official eligibility criteria (age of entity, innovation requirement).',
        'Write down 3 milestone proofs you need BEFORE applying (e.g., live MVP, 5 pilot users, unit margin sheet).',
      ],
      expectedOutput: 'Fact-checked Grant Readiness Checklist.',
      reflection: 'Why do most grants & angels fund momentum you *already started* rather than blank ideas on napkins?',
    },
    mistakes: [
      { mistake: 'Assuming EVERY successful business has to raise Venture Capital', why: 'Great profitable boutique businesses get ruined forcing unnatural hyper-growth.', fix: 'Keep profitable lifestyle/D2C brands cleanly bootstrapped or grant-assisted.' },
      { mistake: 'Paying shady middlemen "guaranteed grant approval" fees', why: 'Frequent fraud.', fix: 'Apply directly through verified official incubators and `.gov` portals.' },
    ],
    takeaways: [
      'Prioritize Customer Revenue and Non-Dilutive Grants before giving away permanent equity.',
      'Not every strong company wants VC—profitable wholly owned ventures create tremendous wealth.',
      'Verify grant/incubator opportunities directly on official `.gov` or university portals; beware pay-to-pitch middlemen.',
    ],
    assignment: {
      title: 'Capital Strategy & Grant Readiness Checklist',
      brief: 'Define your Capital Ladder preference (Bootstrapped vs Grant-Assisted vs Equity), inspect 2 verified incubator/grant criteria, and list missing readiness proofs.',
      deliverable: '1-Page Capital Strategy & Readiness Sheet',
      submissionChecklist: ['Non-dilutive vs Equity explained cleanly', 'Official verified eligibility checked', 'Concrete readiness proof gaps listed'],
    },
    quiz: {
      mcqQuestion: 'Which form of startup funding gives growth cash WITHOUT forcing the founder to give away ownership equity?',
      mcqOptions: [
        'Selling 35% shares to an angel investor',
        'Customer revenue, pre-orders, and legitimate non-dilutive grants/fellowships',
        'High-interest payday loans',
        'Giving away co-founder equity casually',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Customer cash and authentic grants fund operations while preserving 100% founder equity.',
      tfStatement: 'True or False: Almost every small business—including handmade candles or freelance studios—needs Silicon Valley Venture Capital to succeed.',
      tfIsTrue: false,
      tfExplanation: 'Profitable D2C, service, and boutique ventures thrive best wholly owned on customer cashflow and selective grants.',
      scenarioQuestion: 'An unknown agency emails promising "Guaranteed Startup Grant + Angel Checks tomorrow if you transfer ₹18,000 processing fee today." What do you do?',
      scenarioOptions: [
        'Decline and block immediately—verify authentic grants strictly through official `.gov` portals and accredited incubators',
        'Send ₹18,000 urgently via personal UPI',
        'Give bank passwords',
        'Invite friends to pay too',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Legitimate incubators and government grant programs operate through transparent official portals, never random advance-fee cold emails.',
      shortQuestion: 'Why do customer sales make winning grants or angel investments much easier later?',
      shortAnswer: 'Real paying customers prove authentic market demand and founder execution—investors back existing momentum far faster than untested napkins.',
    },
    externalKeys: ['startup_india', 'udyam'],
    relatedIds: ['ENT12', 'FIN12', 'ADV06'],
  },
  ENT19: {
    id: 'ENT19',
    audience: 'Founders pitching incubators, grants, cohort demo days & early partners',
    priorKnowledge: 'Helpful after DES07, ENT07, and ENT17.',
    toolAlternatives: 'Canva (free), Google Slides, Loom.',
    introMeaning:
      'A crisp 7-Slide Startup Pitch Deck distills months of customer learning into a calm visual story: 1) Hook & Identity · 2) Urgent Problem · 3) Clear Product/Demo · 4) Real Traction/Proof · 5) Target Market & Model · 6) Competitive Edge · 7) Founder Fit & Next Ask.',
    whyMatters:
      'Audiences remember clear visual demos and human customer truth—never 28 dense unreadable spreadsheet slides rushed at 200 words per minute.',
    realLifeScenario:
      'Presenting at an incubator interview, grant pitch, or SheCodesHerWay Cohort Showcase in 4–5 minutes.',
    objectives: [
      'Structure a crisp, disciplined 7-Slide Pitch narrative answering every key stakeholder question.',
      'Feature actual product screenshots, pilot quotes, or demo loops over bloated bullet lists.',
      'Write Insight Headlines (per `DES07`) carrying the full story across all 7 slides cleanly.',
      'Handle tough Q&A cleanly using calm verified facts and honest "Here’s what we’re testing next" openness.',
    ],
    concepts: [
      {
        title: 'The Disciplined 7-Slide Sequence',
        meaning: 'Every slide earns ~35–45 seconds in a 5-minute pitch—keep margins open and text large!',
        howItWorks: 'S1: Brand + 1-Line Outcome · S2: Urgent Real Pain (Human Story) · S3: Our Solution + Real Visual/Demo · S4: Validation & Pilot Proof · S5: How We Earn & Reach Buyers · S6: Why Our Niche Wins · S7: Founder Advantage + Clear Next Step/Ask.',
        example: 'Putting a genuine 10-second live screenshot of your working prototype on Slide 3 beats 6 abstract architectural diagrams.',
        terms: [
          { term: 'Traction Slide', definition: 'Honest proof of momentum—interviews run, waitlist % conversion, pilot buyers, or batch feedback (never padded hype!).' },
          { term: 'The Ask', definition: 'Exact specific support desired on Slide 7 (Pilot testers, mentorship intro, ₹X micro-grant, or feedback).' },
        ],
      },
      {
        title: 'Handling Tough Jury Q&A Calmly',
        meaning: 'Never bluff or get defensive when judges poke weak spots—they’re testing how you think under real pressure.',
        howItWorks: 'Say warmly: "Great catch! Right now our pilot shows X; next month we are testing Y specifically to close that gap."',
        example: 'Admitting calmly that courier cost on Batch 1 stays high until doubling bundle volume wins immense respect.',
        terms: [
          { term: 'Bridge-to-Next-Test Answer', definition: 'Honest Q&A reply pairing real current fact with your planned next validation milestone.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Honest Traction on Slide 4',
      example:
        'A beginner founder pitching a brand-new venture showed "8 Customer Interviews + 22% Waitlist Signup + 3 Paid Pilot Orders + ₹420 Unit Margin" cleanly—winning louder applause than flashy unverified billion-dollar estimates.',
    },
    demo: {
      title: 'Assemble & Time a 7-Slide Visual Deck in Canva/Slides',
      tools: ['Canva or Google Slides', '4-minute timer'],
      sampleInput: 'Your Business Model Canvas (`ENT07`) + Pilot/Waitlist metrics (`ENT09`/`ENT10`).',
      steps: [
        'Draft the 7 Insight Headlines first in Google Docs checking narrative flow.',
        'Build 7 crisp slides limiting body copy strictly under 25–30 words per slide.',
        'Drop 1 crisp product/prototype screenshot or mock visual on Slide 3 and real honest pilot proof on Slide 4.',
        'Practice delivering the whole 7-slide deck standing up inside 4:30 minutes max.',
      ],
      expectedOutput: '7-slide visual pitch PDF + timed 4:30 spoken rehearsal.',
      aiPrompt: 'Turn my Business Model Canvas [paste] into crisp 7-slide Pitch Deck copy following: Insight Headline (<10 words) + max 3 short visual cues/bullets (<10 words each) per slide—strictly zero fake stats.',
      troubleshooting: 'Watch out for "Bottom-Up vs Top-Down" market fluff! Never write "The global wellness market is $4 trillion so getting 1% makes us rich!" Instead count real reachable local/regional buyers ("40,000 solo creative studios in metro India...").',
    },
    activity: {
      title: 'Bottom-Up Market Reality Check',
      objective: 'Replace embarrassing fake "1% of China/Global Trillions" slides cleanly.',
      scenario: 'Writing Slide 5 Market Opportunity.',
      actions: [
        'Estimate realistically how many true ICP buyers exist inside your reachable Region/Channel × Realistic Annual Spend.',
        'Practice answering 2 spicy Q&A objections cleanly using Bridge-to-Next-Test answers.',
      ],
      expectedOutput: 'Honest Bottom-Up Market line + 2 Q&A responses.',
      reflection: 'Why do experienced mentors respect honest Bottom-Up math infinitely more than flashy trillion-dollar headlines?',
    },
    mistakes: [
      { mistake: 'Claiming "We just need 1% of the $500B global industry!"', why: 'Classic inexperienced pitch cliché showing zero realistic acquisition strategy.', fix: 'Use grounded Bottom-Up customer counts (`Target Reachable Segment × Price`).' },
      { mistake: 'Cramming tiny 11pt paragraphs onto 18 ugly slides', why: 'Judges read tiredly and stop listening.', fix: 'Cap strictly at 7 clean visual slides with 20pt+ text.' },
    ],
    takeaways: [
      'Seven crisp visual slides cover Identity, Pain, Product Visual, Honest Proof, Business Model, Niche Edge, and Founder/Ask.',
      'Show real prototype screenshots and honest pilot proof rather than fake trillion-dollar hype.',
      'Answer tough Q&A honestly bridging straight to your next small experiment.',
    ],
    assignment: {
      title: '7-Slide Visual Startup Pitch Deck',
      brief: 'Build and export your 7-slide PDF pitch deck applying Insight Headlines, Bottom-Up customer math, and crisp visual mockups/screenshots.',
      deliverable: '7-Slide Pitch Deck PDF',
      submissionChecklist: ['Strictly 7–8 clean visual slides', 'Honest Bottom-Up market logic', 'Zero 10pt text walls'],
    },
    quiz: {
      mcqQuestion: 'Which Market Opportunity statement earns genuine respect from startup mentors and angels?',
      mcqOptions: [
        '"The global internet market is $6 Trillion—if we grab just 1%, we win!"',
        '"There are ~25,000 active independent boutiques in our target metro/online directories; reaching 400 buyers at ₹2,500/yr yields a concrete ₹10L Year-1 beachhead."',
        '"Everyone on planet Earth is our customer"',
        '"Markets don’t matter"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Grounded Bottom-Up counting shows realistic strategic clarity.',
      tfStatement: 'True or False: Showing 8 honest customer discovery takeaways and 3 real paid pilots on Slide 4 beats hiding empty traction behind fake hype.',
      tfIsTrue: true,
      tfExplanation: 'Authentic early momentum signals real execution and integrity.',
      scenarioQuestion: 'A pitch judge asks: "What stops a big competitor from copying your gift bundle next quarter?" How should you respond calmly?',
      scenarioOptions: [
        '"Fair question! Giants rarely prioritize hyper-specific curation, transparent education, and fast personal community trust—plus our repeat feedback loop keeps upgrading Batch 2."',
        '"Nobody is smart enough to copy us!"',
        'Get angry and refuse to answer',
        'Admit your business is doomed and walk off',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Calm acknowledgement paired with concrete focus advantages shows executive maturity.',
      shortQuestion: 'What belongs on Slide 7 ("The Ask") even for a brand-new bootstrapped venture?',
      shortAnswer: 'Specific realistic help needed next—such as 10 pilot tester intros, mentor guidance in supply chains, or micro-grant alignment.',
    },
    externalKeys: ['canva', 'google_workspace', 'startup_india'],
    relatedIds: ['DES07', 'ENT18', 'ENT20'],
  },
  ENT20: {
    id: 'ENT20',
    audience: 'Graduating Dept 06 founders uniting every module into an actionable launch plan',
    priorKnowledge: 'Combines skills from ENT01–ENT19.',
    toolAlternatives: 'Notion/Google Docs + 7-Slide Deck + Margin Sheet.',
    introMeaning:
      'Your Department 06 Capstone connects your entire entrepreneurial journey—Problem Discovery, ICP & Positioning, Lean Canvas, Unit Pricing, Lightweight Ops, and 7-Slide Pitch—into ONE unified Validated Startup Blueprint & 90-Day Execution Calendar.',
    whyMatters:
      'Ideas without a dated 90-day action calendar drift into wishful folders forever. Completing this Capstone turns theoretical enthusiasm into Day-1 commercial launch readiness.',
    realLifeScenario:
      'Graduating Phase 3 foundation ready to build your prototype/storefront cleanly in Departments 07 & 08 and showcase your venture plan proudly.',
    objectives: [
      'Audit consistency across every block: ICP ↔ Value Prop ↔ Pricing Math ↔ Marketing Channel ↔ Ops.',
      'Draft a concrete 30-60-90 Day Launch Action Plan with weekly measurable milestones.',
      'Define explicit "Go / Pivot / Pause" checkpoints protecting your Affordable Loss limits.',
      'Deliver a proud end-to-end Startup Blueprint Showcase ready for mentors, grants, or launch week.',
    ],
    concepts: [
      {
        title: 'The Coherence Audit Across Your Blueprint',
        meaning: 'Before rushing into Department 07 (Marketing) or 08 (Building), verify your puzzle fits: does ICP budget match your retail price? Does delivery fit your weekly hours?',
        howItWorks: 'Check 4 connections: 1) Does `ENT04` pain match `ENT05` Hero headline? 2) Does `ENT11` unit margin fund `ENT16` channel? 3) Do `ENT15` ops handle Pilot orders smoothly? 4) Are claims honest?',
        example: 'Spotting cleanly that your 90-day timeline allows 2 weeks strictly for Batch-1 QA before public ads.',
        terms: [
          { term: 'Go / Pivot Gate', definition: 'Pre-set Day-30 and Day-60 review benchmarks deciding whether to double down, adjust angle, or stop cleanly.' },
        ],
      },
      {
        title: 'From Blueprint Straight Into Build & Brand Execution',
        meaning: 'This Capstone directly bridges into AI Business Builder Deliverables #4–#9 (Brand Kit, Prototype/Website, Financial Model, Marketing Launch).',
        howItWorks: 'Break Days 1–30 (Finalize Brand & MVO Prototype) · Days 31–60 (Win Buyers 1–10 + Log Margin/Feedback) · Days 61–90 (Refine v2 + Lock Steady Channel).',
        example: 'Pairing your Startup Blueprint seamlessly with Department 07 `MKT03` Brand Kit and Department 08 `TECH03` Prototype.',
        terms: [
          { term: '90-Day Launch Roadmap', definition: 'Twelve weekly milestones translating vision cleanly into concrete shipped actions.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Connected AI Business Builder Journey',
      example:
        'A woman completing Dept 06 carries a validated Market Report, Lean Canvas, Pricing Sheet, and 7-Slide Deck straight into building her brand (`Dept 07`) and working prototype (`Dept 08`).',
    },
    demo: {
      title: 'Assemble Your Final Startup Blueprint + 90-Day Milestone Grid',
      tools: ['Notion or Google Docs', 'Google Sheets Margin Tab', '7-Slide PDF'],
      sampleInput: 'All deliverables created across ENT01–ENT19.',
      steps: [
        'Combine into 1 tidy Master Blueprint Doc: Executive Summary · ICP & Problem Proof · Lean Canvas · Unit Economics Summary · Risk & Pivot Gate · 12-Week Milestone Table.',
        'Set concrete numbers on Week 4, Week 8, and Week 12 checkpoints (e.g., "Week 8 Gate: 5 paying pilots delivered with >=4/5 feedback").',
        'Verify link to your 7-slide deck and test reading everything cleanly.',
      ],
      expectedOutput: 'Complete portfolio-worthy Startup Blueprint ready for launch execution.',
      aiPrompt: 'Audit my 90-Day Startup Blueprint summary [paste summary] for blind spots, overly crowded Week 1 tasks, or missing customer checkpoints—tighten into 12 realistic weekly milestones fitting [X] hours/week.',
      troubleshooting: 'Don’t cram 10 launches into Week 1! Pick max 2 key deliverables per week so progress remains joyful and steady.',
    },
    activity: {
      title: 'Write Your Honest Day-45 Pivot Rule',
      objective: 'Commit upfront to following real market data over stubborn ego.',
      scenario: 'Setting launch guardrails.',
      actions: [
        'Write 1 crisp benchmark sentence: "By Day 45, if fewer than [X] target people book/buy after [Y] direct invites, I will interview 5 non-buyers and pivot offer or audience cleanly rather than burning cash."',
      ],
      expectedOutput: 'Written Day-45 Go/Pivot Gate.',
      reflection: 'Why does writing an objective Pivot Trigger ahead of launch free you from stubborn anxiety later?',
    },
    mistakes: [
      { mistake: 'Treating a startup blueprint as a museum trophy instead of executing Week 1 immediately', why: 'Paper wins zero customers.', fix: 'Commit to completing Week 1 action within 48 hours!' },
      { mistake: 'Scheduling unrealistic 40-hour task weeks alongside a full-time job/caregiving', why: 'Misses deadlines week two and breaks morale.', fix: 'Cap weekly tasks strictly to available hours.' },
    ],
    takeaways: [
      'Your Startup Blueprint locks Customer Need, Business Model, Unit Margins, and Lightweight Ops into one coherent plan.',
      'Pre-set Day-30 and Day-60 Go/Pivot Gates protect cash and time cleanly.',
      'Move smoothly straight into Departments 07 & 08 to craft your Brand Kit and Working Product.',
    ],
    assignment: {
      title: 'Dept 06 Capstone: Validated Startup Blueprint & 90-Day Plan',
      brief: 'Submit your integrated Master Startup Blueprint linking Problem Proof, Lean Canvas, Unit Economics Sheet, 7-Slide Pitch Deck, and 12-Week Action Plan.',
      deliverable: 'Master Blueprint Package + 90-Day Plan',
      submissionChecklist: ['Consistent across ICP, Canvas & Margins', 'Honest Go/Pivot checkpoint set', '12 realistic weekly steps scheduled'],
    },
    quiz: {
      mcqQuestion: 'Why include explicit Day-30 and Day-60 Go/Pivot checkpoints inside a 90-Day Startup Launch Plan?',
      mcqOptions: [
        'To quit permanently at the first tiny hiccup',
        'To ensure real customer feedback and margin math—rather than stubborn ego—guide when to double down, refine, or pivot early',
        'To avoid tracking metrics',
        'To impress nobody',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Clear data gates protect founder energy and resources calmly.',
      tfStatement: 'True or False: Coherence checking verifies that your pricing, distribution channel, and weekly available hours actually support one another realistically.',
      tfIsTrue: true,
      tfExplanation: 'Contradictions between channel cost, unit price, and capacity break startups early when ignored.',
      scenarioQuestion: 'A founder finishes a crisp 50-page plan, frames it proudly, and waits 6 months before contacting Buyer #1 or building an MVO. What is missing?',
      scenarioOptions: [
        'A dated Week-1 action step getting the offer in front of real buyers within 7 days',
        'Even thicker binding paper',
        'Three more competitor charts',
        'A bigger logo',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Plans exist solely to launch real customer action quickly and calmly.',
      shortQuestion: 'Which 2 Academy departments follow naturally right after validating your Startup Blueprint in Dept 06?',
      shortAnswer: 'Department 07 (Branding, Marketing & E-commerce) to build your visual identity & growth engine, and Department 08 (Build & Create) to craft your working prototype or product.',
    },
    externalKeys: ['strategyzer_bmc', 'startup_india', 'notion'],
    relatedIds: ['ENT19', 'MKT01', 'TECH01'],
  },
};
