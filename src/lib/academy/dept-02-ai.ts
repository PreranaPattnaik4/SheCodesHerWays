import { TopicBlueprint } from './blueprint-types';

export const DEPT_02_BLUEPRINTS: Record<string, TopicBlueprint> = {
  AI01: {
    id: 'AI01',
    audience: 'Total beginners, students, non-tech professionals & career returners',
    priorKnowledge: 'Zero coding or math background required—only basic web browsing.',
    toolAlternatives: 'Free web access to Google Gemini (gemini.google.com) or ChatGPT.',
    introMeaning:
      'Artificial Intelligence (AI) refers to computer systems trained on massive examples to recognize patterns, summarize information, generate drafts, and assist human decision-making—not thinking robots with human feelings.',
    whyMatters:
      'Understanding what modern generative AI actually does removes intimidation and hype so you use AI smartly for study, careers, freelancing, and business without falling for false claims.',
    realLifeScenario:
      'When friends debate whether AI will replace jobs or feel overwhelmed by headlines, you understand how tools like Gemini work under the hood and where human judgment always leads.',
    objectives: [
      'Explain how Large Language Models (LLMs) predict patterns from training data in simple English.',
      'Compare traditional rule-based software with modern generative AI tools.',
      'Identify three everyday areas where AI saves hours safely—and two areas where humans must lead.',
      'Run your first structured test prompt to observe pattern-based AI behavior firsthand.',
    ],
    concepts: [
      {
        title: 'Rule-Based Software vs. Generative AI',
        meaning: 'Traditional software follows rigid human-written "if-then" steps (like a calculator); generative AI learns statistical language/visual patterns to create original-looking drafts.',
        howItWorks: 'During training, an LLM reads billions of texts and learns which ideas, words, and formats connect reliably—predicting the clearest next words tailored to your prompt.',
        example: 'A spreadsheet formula calculates exact totals (`=SUM`); Gemini drafts a clear customer apology email matching your tone.',
        terms: [
          { term: 'Generative AI', definition: 'AI systems capable of producing new text, summaries, images, audio, or code drafts from prompts.' },
          { term: 'LLM (Large Language Model)', definition: 'AI model trained on vast text datasets to understand context and generate helpful responses.' },
        ],
      },
      {
        title: 'Pattern Prediction Means Brilliant Helper—Not Infallible Oracle',
        meaning: 'Because LLMs predict plausible patterns rather than checking an absolute database of truth, they can sound super confident even when inventing details.',
        howItWorks: 'Treat AI like an enthusiastic, fast research intern: brilliant at first drafts, formatting, and brainstorming—always verify key numbers, dates, and laws yourself.',
        example: 'Asking AI for 5 workshop theme ideas works wonderfully; trusting AI blindly on local tax percentages without checking an official portal is risky.',
        terms: [
          { term: 'Human-in-the-Loop', definition: 'Keeping real human verification, taste, and ethics in charge of final outputs.' },
        ],
      },
    ],
    table: {
      headers: ['Dimension', 'Traditional Software', 'Modern Generative AI'],
      rows: [
        ['How it works', 'Exact pre-written formulas & rules', 'Learned patterns from massive data'],
        ['Best used for', 'Exact math, banking balances, records', 'Drafting, summarizing, brainstorming, prototyping'],
        ['Consistency', '100% identical every time', 'Creative variations; requires human verification'],
      ],
    },
    realWorldCase: {
      label: 'Everyday Confidence Over AI Hype',
      example:
        'A community educator who feared "AI is only for engineers" used plain-English prompts to draft bilingual parent notices in 5 minutes while checking every date personally.',
    },
    demo: {
      title: 'Observe Pattern Prediction & Context Sensitivity Live',
      tools: ['Google Gemini (free web account)'],
      sampleInput: 'Short vague prompt vs. detailed context prompt.',
      steps: [
        'Open Google Gemini and type a vague prompt: "Write an event invite." Observe the generic output.',
        'Now add real context: "Write a warm 60-word WhatsApp invite for women career-returners joining a free Saturday CV workshop in Bengaluru at 11 AM. No hype emojis."',
        'Compare how specifically providing audience, length, and tone transformed the output.',
      ],
      expectedOutput: 'Clear firsthand proof that AI mirrors the clarity of your instructions.',
      aiPrompt: 'Explain how a Large Language Model works using a kitchen cooking analogy in under 120 words for a beginner.',
      troubleshooting: 'If an AI gives robotic or overly formal phrasing, simply reply: "Make this sound warmer and shorter, like two friends talking."',
    },
    activity: {
      title: 'Spot Human vs. AI Strengths',
      objective: 'Clarify where AI assists you vs. where your judgment stays essential.',
      scenario: 'A typical week in your studies, job search, or business.',
      actions: [
        'List 3 repetitive drafting/organizing tasks you do weekly (e.g., email outlines, study notes, brainstorms).',
        'List 2 tasks requiring genuine human judgment/verification (final pricing, empathy, legal checks).',
        'Test 1 drafting task in Gemini and note 2 edits you had to make personally.',
      ],
      expectedOutput: '3 AI-ready tasks + 2 human-lead tasks + 1 tested comparison.',
      reflection: 'Did seeing AI’s strengths and limits together make it feel much less intimidating?',
    },
    mistakes: [
      { mistake: 'Treating AI like Google Search for hard legal/medical facts without checking sources', why: 'AI predicts fluent sentences, not guaranteed official records.', fix: 'Always verify facts on official portals.' },
      { mistake: 'Pasting private passwords, bank numbers, or sensitive client data into free public chats', why: 'Public chat histories may be reviewed or used per platform settings.', fix: 'Replace real names and sensitive IDs with placeholders like [Client A].' },
    ],
    takeaways: [
      'Generative AI works by learning patterns—not human consciousness—so your prompt context steers quality.',
      'Think of AI as a fast first-draft intern; you remain the Editor-in-Chief.',
      'Never paste private passwords or confidential customer IDs into AI chats.',
    ],
    assignment: {
      title: 'AI Basics Exploration & Edit Log',
      brief: 'Test 1 vague vs 1 contextual prompt on a real life/work task and record 3 improvements you applied personally.',
      deliverable: '1-page Prompt Comparison & Human Edit Log',
      submissionChecklist: ['Both prompts compared', 'Tone & clarity evaluated', 'Personal edits noted'],
    },
    quiz: {
      mcqQuestion: 'Which mental model best describes how to collaborate safely with modern AI tools?',
      mcqOptions: [
        'An infallible magic genie whose outputs never need checking',
        'A fast, enthusiastic junior assistant great at first drafts that you always review and verify',
        'Only usable by PhD mathematicians',
        'A traditional calculator that cannot handle text',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Treating AI as a fast drafting assistant keeps human accuracy and judgment firmly in control.',
      tfStatement: 'True or False: Large Language Models guarantee 100% factual accuracy on every statistic or legal detail they output.',
      tfIsTrue: false,
      tfExplanation: 'LLMs predict likely text patterns and can fabricate plausible-sounding errors; always verify important facts.',
      scenarioQuestion: 'Sunita wants AI to summarize a confidential employee health dispute with full names and phone numbers. What should she do?',
      scenarioOptions: [
        'Remove all real names, phone numbers, and confidential IDs first—use anonymized labels like [Employee A]',
        'Paste everything publicly without editing',
        'Publish the raw transcript online',
        'Skip anonymizing because AI forgets everything instantly',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Anonymizing sensitive details protects privacy before leveraging AI for structure.',
      shortQuestion: 'Why did adding audience, word count, and tone drastically improve our Gemini invite test?',
      shortAnswer: 'Specific context narrows statistical predictions toward the exact voice, length, and reader needs you want.',
    },
    externalKeys: ['gemini', 'chatgpt'],
    relatedIds: ['AI02', 'AI03', 'AI12'],
  },
  AI02: {
    id: 'AI02',
    audience: 'Beginners choosing between major AI platforms for career & business',
    priorKnowledge: 'Helpful after AI01.',
    toolAlternatives: 'Free web tiers of Google Gemini, ChatGPT, and Claude.',
    introMeaning:
      'Gemini, ChatGPT, and Claude are the three leading conversational AI assistants—each with distinct strengths in Google Workspace integration, general versatility, and nuanced writing or coding.',
    whyMatters:
      'Instead of paying blindly for multiple subscriptions or getting frustrated when one tool feels robotic, knowing which free partner shines for each task saves time and money.',
    realLifeScenario:
      'You need to analyze a 20-page PDF report, organize research inside Google Docs, or draft warm brand storytelling.',
    objectives: [
      'Identify the unique practical strengths of Google Gemini, ChatGPT, and Claude.',
      'Compare how the exact same prompt performs across two AI platforms.',
      'Evaluate free tier limits cleanly without unnecessary paid upgrades.',
      'Choose the right default AI partner for writing, research, or workflow speed.',
    ],
    concepts: [
      {
        title: 'Comparing the Big Three Calmly',
        meaning: 'Each model family brings different defaults: Gemini integrates tightly with Google Search/Docs/Drive; ChatGPT excels at broad versatility & tools; Claude excels at natural human tone and clean structured prose.',
        howItWorks: 'Run critical tasks in two tools side by side for 5 minutes rather than guessing from hype threads.',
        example: 'Using Gemini when pulling directly alongside Google Docs/Sheets, and testing Claude for warm editorial essays.',
        terms: [
          { term: 'Context Window', definition: 'How much text or document length an AI can hold in memory during one conversation.' },
        ],
      },
      {
        title: 'Starting Free Smartly Before Paying',
        meaning: 'All three platforms offer genuinely capable free access for beginners.',
        howItWorks: 'Master clear prompting on free tiers first; only upgrade when daily usage caps genuinely slow paid client or business revenue.',
        example: 'Using free Gemini + free NotebookLM covers 95% of student and early-founder research needs.',
        terms: [
          { term: 'Model Switching', definition: 'Taking the exact same brief to a second AI when output #1 feels stiff.' },
        ],
      },
    ],
    table: {
      headers: ['Platform', 'Standout Strengths', 'Best Starter Use Case'],
      rows: [
        ['Google Gemini', 'Google Workspace links, multimodal, Search grounding', 'Research, Docs/Sheets helpers, quick visual/text tasks'],
        ['ChatGPT', 'Broad general ecosystem, strong structured brainstorming', 'General Q&A, coding snippets, structured checklists'],
        ['Claude', 'Natural editorial tone, long-doc nuance, clean formatting', 'Brand voice copy, long PDF review, thoughtful editing'],
      ],
    },
    realWorldCase: {
      label: 'Cross-Checking Brand Copy',
      example:
        'A newsletter writer tests opening hooks in both Gemini and Claude—picking Claude’s warmer phrasing while using Gemini to export clean structured calendars.',
    },
    demo: {
      title: 'Run a Side-by-Side 2-Tool Bake-Off',
      tools: ['Google Gemini (free)', 'Claude or ChatGPT (free)'],
      sampleInput: '"Draft a welcoming 100-word About paragraph for a handmade botanical candle brand focused on calm evenings—warm tone, zero clichés."',
      steps: [
        'Paste the exact prompt into Gemini.',
        'Paste the exact same prompt into Claude or ChatGPT.',
        'Score both outputs 1–5 on: Warmth, Specificity, Less Cliché, Ease of Editing.',
      ],
      expectedOutput: 'Direct experience seeing each AI’s natural personality.',
      aiPrompt: 'Draft a welcoming 100-word brand paragraph for a slow-crafted home fragrance label focused on quiet evenings—avoid words like "elevate", "unlock", or "luxury redefined".',
      troubleshooting: 'Free limits on Claude reset every few hours; keep a free Gemini tab open as your always-ready workhorse.',
    },
    activity: {
      title: 'Pick Your Primary + Backup AI Pair',
      objective: 'Stop tool paralysis by locking a clean 2-tool workflow.',
      scenario: 'Your everyday workflow.',
      actions: [
        'Bookmark 2 free AI tools in your browser.',
        'Test one real career or creative prompt in both.',
        'Note which handled structure best and which sounded most human.',
      ],
      expectedOutput: 'Saved browser bookmarks + short comparison verdict.',
      reflection: 'Did banning cliché words ("elevate", "unleash") immediately improve both tools?',
    },
    mistakes: [
      { mistake: 'Subscribing to 3 paid AI plans before practicing free prompting', why: 'Paid models don’t fix vague prompts.', fix: 'Practice clear prompting on free tiers for 30 days first.' },
      { mistake: 'Assuming one AI’s weak draft means AI "doesn’t work"', why: 'Different models respond very differently to tone prompts.', fix: 'Switch tools or refine your constraints.' },
    ],
    takeaways: [
      'Free tiers of Gemini, ChatGPT, and Claude are plenty for building real skill.',
      'Gemini shines for Google-connected work; Claude for natural editorial tone; ChatGPT for versatile general tasks.',
      'Running one important prompt in two tools quickly reveals which fits your style.',
    ],
    assignment: {
      title: 'Personal AI Partner Comparison Matrix',
      brief: 'Test 2 real tasks across 2 platforms and log which wins for Writing, Research, and Planning.',
      deliverable: '3-task comparison sheet',
      submissionChecklist: ['Identical prompts tested', 'Scored on clarity & tone', 'Primary + backup choice logged'],
    },
    quiz: {
      mcqQuestion: 'When should a beginner pay for a monthly AI subscription?',
      mcqOptions: [
        'On Day 1 before writing a single prompt',
        'Only after mastering clear prompts on free tiers and hitting genuine workflow caps',
        'Because paid AI never makes factual errors',
        'To collect badges',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Free tiers handle almost all learning; pay only when real projects justify the cost.',
      tfStatement: 'True or False: Using the exact same prompt across two different AI platforms can give very different writing tones.',
      tfIsTrue: true,
      tfExplanation: 'Each model has distinct training defaults and voice tendencies.',
      scenarioQuestion: 'Priya already lives inside Google Docs and Gmail daily and wants quick free research/drafting help. Which tool fits seamlessly first?',
      scenarioOptions: [
        'Google Gemini',
        'Installing an enterprise Linux server',
        'Buying 5 random mobile apps',
        'Avoiding browsers',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Gemini connects smoothly with Google accounts and Workspace workflows.',
      shortQuestion: 'What simple prompt rule immediately stops AI copy from sounding generic?',
      shortAnswer: 'Explicitly banning AI cliché words (like "delve", "elevate", "unlock") and naming your exact audience.',
    },
    externalKeys: ['gemini', 'chatgpt', 'claude'],
    relatedIds: ['AI01', 'AI03', 'AI04'],
  },
  AI03: {
    id: 'AI03',
    audience: 'Every Academy learner—from writers and designers to builders and job seekers',
    priorKnowledge: 'Helpful after AI01.',
    toolAlternatives: 'Gemini, ChatGPT, or Claude.',
    introMeaning:
      'Prompt engineering is simply giving clear, complete instructions—assigning a helpful Role, specific Context, firm Constraints, and 1–2 Examples (R-C-C-E)—so AI delivers usable drafts on the first or second try.',
    whyMatters:
      '90% of disappointing AI responses happen because of vague 5-word prompts. Mastering R-C-C-E turns generic fluff into ready-to-polish work across every domain.',
    realLifeScenario:
      'Asking AI to prepare mock interview questions, rewrite a product page, or draft a project schedule without getting robotic nonsense.',
    objectives: [
      'Apply the 4-part R-C-C-E prompt formula (Role · Context · Constraints · Examples).',
      'Use "Few-Shot" examples to teach AI your exact brand or writing voice.',
      'Practice iterative follow-up prompts rather than restarting from blank chats.',
      'Build 3 reusable master prompts for your top daily tasks.',
    ],
    concepts: [
      {
        title: 'The R-C-C-E Prompt Formula',
        meaning: 'Four clean lines replace guesswork with laser clarity.',
        howItWorks: 'Role ("Act as a...") + Context (who/goal) + Constraints (word limit, format, banned words, reading level) + Examples (paste 1 sample you love).',
        example: '"Act as an HR recruiter (R). I’m applying for Junior Content Strategist after a 2-year break (C). Ask me 5 realistic behavioral questions one by one without giving generic tips yet (C)."',
        terms: [
          { term: 'Few-Shot Prompting', definition: 'Giving AI 1–2 real examples of your desired output style inside the prompt.' },
          { term: 'Constraint', definition: 'Explicit boundaries like length, format (table vs bullets), reading level, or forbidden clichés.' },
        ],
      },
      {
        title: 'Conversational Steering Beats One-Shot Magic',
        meaning: 'Don’t throw away an 80% good response—steer the remaining 20% cleanly.',
        howItWorks: 'Reply specifically: "Keep points 1 and 3, cut bullet 2, and convert the ending into a 3-column comparison table."',
        example: 'Asking AI: "Before answering, ask me 3 quick questions if anything in my goal is unclear."',
        terms: [
          { term: 'Clarify-First Prompt', definition: 'Instructing AI to ask 2–3 clarifying questions before generating a big draft.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Brand Voice Consistency',
      example:
        'Pasting two paragraphs of BELLA CULT-style editorial copy as an Example inside a prompt trains AI to match calm magazine elegance immediately instead of loud sales jargon.',
      ventureTieIn: {
        brandId: 'bella-cult',
        brandName: 'BELLA CULT',
        statusNote: 'Learning Example',
        application: 'Using 2 short editorial paragraphs as few-shot examples keeps fashion and lifestyle article drafts consistently refined.',
      },
    },
    demo: {
      title: 'Upgrade a Weak 6-Word Prompt Using R-C-C-E',
      tools: ['Gemini or Claude', 'Google Docs'],
      sampleInput: 'Weak prompt: "Give me Instagram ideas for candles."',
      steps: [
        'Add Role: "Act as a calm D2C brand strategist for artisan botanical candles."',
        'Add Context: "We are launching 3 evening scents for stressed remote professionals."',
        'Add Constraints: "Create a 5-post table with Post Type, Hook (<10 words), and Value Angle. Zero hype emojis."',
        'Run it, then refine 1 row using a follow-up prompt.',
      ],
      expectedOutput: 'A sharp 5-post strategic calendar instead of generic "Post candle photos!" fluff.',
      aiPrompt: 'Act as a senior brand strategist. Context: [describe product/audience]. Constraints: Give me 5 content ideas in a Markdown table (Format | Hook under 10 words | Reader Value), plain warm English, no clichés. Before generating, confirm if you need 1 extra detail.',
      troubleshooting: 'If outputs still feel too long, add: "Strict limit: maximum 15 words per bullet point."',
    },
    activity: {
      title: 'Build Your First R-C-C-E Template Library',
      objective: 'Stop retyping prompts from scratch every day.',
      scenario: 'Your weekly study, job, or startup workflow.',
      actions: [
        'Pick 2 recurring tasks (e.g., summarizing articles, polishing LinkedIn posts).',
        'Write each using Role, Context, Constraints, and 1 Example.',
        'Save both inside a "My Prompt Kit" note.',
      ],
      expectedOutput: '2 reusable R-C-C-E prompts tested live.',
      reflection: 'Which element—Role, Constraints, or Example—improved your result fastest?',
    },
    mistakes: [
      { mistake: 'Writing tiny vague prompts ("Help me with my resume")', why: 'Forces AI to guess your role, level, and target industry.', fix: 'Supply role, target job, and desired format.' },
      { mistake: 'Expecting perfection on turn #1 instead of refining in turn #2', why: 'Iteration is where great results happen.', fix: 'Give direct surgical edits in reply.' },
    ],
    takeaways: [
      'Role + Context + Constraints + Example (R-C-C-E) cures 90% of generic AI responses.',
      'Adding 1 short writing sample teaches AI your exact voice instantly.',
      'Always tell AI what format you want back (table, checklist, 3 bullets, under 120 words).',
    ],
    assignment: {
      title: '3-Prompt R-C-C-E Personal Playbook',
      brief: 'Create and test 3 R-C-C-E prompts (Career, Learning, Creative/Business) with before-and-after comparison notes.',
      deliverable: '3-Prompt Playbook + sample outputs',
      submissionChecklist: ['All 4 R-C-C-E parts clear', 'Length/format constraints added', 'Tested with at least 1 follow-up refinement'],
    },
    quiz: {
      mcqQuestion: 'Which addition is the fastest way to make AI stop sounding generic and match your exact style?',
      mcqOptions: [
        'Typing everything in ALL CAPS',
        'Pasting 1–2 short real examples of your desired style alongside clear constraints',
        'Writing only 3 words',
        'Repeating "please be awesome" ten times',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Few-shot examples + crisp constraints anchor tone and structure accurately.',
      tfStatement: 'True or False: Asking AI to ask you 2–3 clarifying questions before writing a big plan prevents off-target outputs.',
      tfIsTrue: true,
      tfExplanation: 'Clarifying questions surface missing context before generating long drafts.',
      scenarioQuestion: 'Gemini wrote a 500-word dense paragraph when you wanted quick scannable options. What is the fastest fix?',
      scenarioOptions: [
        'Reply: "Convert this into a 4-row table with under 12 words per cell."',
        'Delete your browser',
        'Type the whole original prompt again silently',
        'Give up on AI',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Iterative formatting constraints reshape existing content in seconds.',
      shortQuestion: 'What do the 4 letters of R-C-C-E stand for?',
      shortAnswer: 'Role, Context, Constraints, and Examples.',
    },
    externalKeys: ['gemini', 'claude', 'chatgpt'],
    relatedIds: ['AI02', 'AI04', 'AI07'],
  },
  AI04: {
    id: 'AI04',
    audience: 'Students, researchers, marketers, founders & lifelong learners',
    priorKnowledge: 'Helpful after AI01.',
    toolAlternatives: 'Google NotebookLM (free), Google Gemini.',
    introMeaning:
      'Source-grounded research means letting AI read, synthesize, and cross-examine ONLY your trusted PDFs, articles, and interview transcripts—with clickable citations back to exact passages.',
    whyMatters:
      'Normal chatbots can hallucinate facts from random internet memory. NotebookLM locks answers strictly to sources you upload, making study, customer-interview synthesis, and competitor research vastly more trustworthy.',
    realLifeScenario:
      'You have 6 long industry PDFs, 8 customer discovery notes, or 100 pages of exam reading due by Friday.',
    objectives: [
      'Understand why source-grounded AI dramatically lowers hallucination risk.',
      'Organize notebooks in Google NotebookLM around specific projects or research questions.',
      'Query multiple uploaded documents together using inline citations.',
      'Generate crisp study guides, FAQs, and audio overviews from verified notes.',
    ],
    concepts: [
      {
        title: 'Closed-Book vs. Open-Web AI',
        meaning: 'Standard AI pulls from wide training memory (prone to guesses); NotebookLM acts like an open-book researcher pointing straight to line numbers in YOUR files.',
        howItWorks: 'Upload PDFs, Google Docs, or web URLs → Ask a focused question → Click every numbered citation badge to verify exact original text.',
        example: 'Uploading 5 customer discovery interview transcripts and asking: "What 3 frustrations appear in at least 3 different interviews? Cite exact speakers."',
        terms: [
          { term: 'Source-Grounded AI', definition: 'AI constrained to answer primarily from user-provided verified sources with traceable citations.' },
          { term: 'Citation Verification', definition: 'Clicking source numbers to confirm the AI didn’t misread a quote or table.' },
        ],
      },
      {
        title: 'Turn Raw Notes Into Structured Study Tools',
        meaning: 'Upload messy notes once and convert them into comparison tables, glossaries, or podcast-style audio recaps for commutes.',
        howItWorks: 'Use NotebookLM’s Studio panel to create Briefing Docs, Study Guides, or Audio Overviews from selected sources.',
        example: 'Listening to a 6-minute Audio Overview of your own research notes while preparing dinner.',
        terms: [
          { term: 'Synthesis Note', definition: 'Combining themes across 4–10 separate documents into one unified summary.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Skincare Ingredient & Compliance Research',
      example:
        'An ESSÉNORA learner studying cosmetic labeling regulations uploads official regional guidelines into one NotebookLM workspace so every label checklist question points straight to cited official pages.',
      ventureTieIn: {
        brandId: 'essenora',
        brandName: 'ESSÉNORA',
        statusNote: 'Learning Example',
        application: 'Using source-grounded notebooks ensures ingredient safety notes and INCI checklist rules stay tied directly to official documents.',
      },
    },
    demo: {
      title: 'Create Your First Grounded Research Notebook in NotebookLM',
      tools: ['Google NotebookLM (free with Google account)', '2–3 Docs, PDFs, or trusted links'],
      sampleInput: '2–3 articles or class notes on a topic you’re studying.',
      steps: [
        'Open notebooklm.google.com and click "+ Create new".',
        'Upload 2–3 Google Docs, PDFs, or pasted website links.',
        'Ask: "Summarize the top 3 shared themes and list any contradictions across these sources with citations."',
        'Click at least 2 numbered citation chips to verify accuracy against the source pane.',
      ],
      expectedOutput: 'A multi-source synthesis with verified clickable citations.',
      aiPrompt: 'Based ONLY on the uploaded sources, create a 3-column table listing Key Finding | Which Source Mentions It | Practical Action for a Beginner. Flag clearly if anything is not covered in the sources.',
      troubleshooting: 'If a webpage blocks direct scraping, select the clean article text, paste into a Google Doc, and import that Google Doc cleanly into NotebookLM.',
    },
    activity: {
      title: 'Multi-Interview Pattern Finder',
      objective: 'Experience turning scattered documents into crisp insights in minutes.',
      scenario: 'Preparing study exam notes or startup market research.',
      actions: [
        'Gather 3 separate docs or notes into one NotebookLM notebook.',
        'Ask 2 comparison questions across the sources.',
        'Click "Save to note" on the best synthesis and generate a quick Study Guide.',
      ],
      expectedOutput: '1 grounded Notebook + 1 saved synthesis note.',
      reflection: 'How did clickable citations change how confident you felt trusting the summary?',
    },
    mistakes: [
      { mistake: 'Uploading random low-quality blogs and treating citations as gospel', why: 'Garbage in = neatly cited garbage out.', fix: 'Curate reputable official sources before uploading.' },
      { mistake: 'Not clicking citation chips to verify key numbers', why: 'AI can occasionally compress nuance around exceptions.', fix: 'Always inspect the highlighted source snippet for key specs.' },
    ],
    takeaways: [
      'Source-grounded AI keeps research tied to verified files instead of internet guesses.',
      'NotebookLM excels at comparing 3–15 interviews, PDFs, or syllabus docs simultaneously.',
      'Click citation numbers before quoting any finding externally.',
    ],
    assignment: {
      title: 'Grounded Research Briefing Note',
      brief: 'Create a 3-source NotebookLM research project on your chosen topic and export a cited 1-page Briefing Doc.',
      deliverable: '1-page Source-Cited Briefing Doc',
      submissionChecklist: ['Minimum 3 verified sources loaded', 'Inline citations checked', 'Action takeaways written in plain English'],
    },
    quiz: {
      mcqQuestion: 'Why does NotebookLM typically hallucinate far less on specific study or compliance questions than an open web chat?',
      mcqOptions: [
        'It anchors answers strictly to the verified documents you upload and shows clickable citations',
        'It blocks you from asking questions',
        'It searches unverified social rumors faster',
        'It never reads PDFs',
      ],
      mcqCorrectIndex: 0,
      mcqExplanation: 'Constraining responses to uploaded trusted sources with inline citations keeps answers verifiable.',
      tfStatement: 'True or False: If you upload unreliable rumor sites into a source-grounded AI, citations guarantee the underlying claims are factual.',
      tfIsTrue: false,
      tfExplanation: 'Citations only prove which uploaded file said something—you must still upload credible primary sources.',
      scenarioQuestion: 'You just interviewed 6 potential customers and took messy notes. How can AI extract real demand signals reliably?',
      scenarioOptions: [
        'Load all 6 interview docs into NotebookLM and ask which pain points appeared across at least 4 interviews with citations',
        'Ask a chatbot to invent 6 new fake interviews',
        'Guess from memory',
        'Read only interview #1',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Cross-source synthesis reveals genuine patterns without losing links to real transcripts.',
      shortQuestion: 'What should you do when a source website blocks direct import into NotebookLM?',
      shortAnswer: 'Copy the readable article text into a clean Google Doc and import that Doc into your notebook.',
    },
    externalKeys: ['notebooklm', 'gemini', 'google_workspace'],
    relatedIds: ['AI03', 'AI12', 'ENT04'],
  },
  AI05: {
    id: 'AI05',
    audience: 'Office professionals, students, remote workers & solo founders',
    priorKnowledge: 'Helpful after AI03.',
    toolAlternatives: 'Gemini + Google Docs/Gmail, Notion.',
    introMeaning:
      'Everyday AI productivity means offloading repetitive administrative friction—cleaning messy voice notes, drafting routine replies, planning realistic schedules, and summarizing long threads—so your best hours go to deep creative work.',
    whyMatters:
      'Many women juggle jobs, caregiving, and side projects simultaneously. Reclaiming 4–6 hours weekly from inbox clutter creates massive breathing room.',
    realLifeScenario:
      'Facing a 45-email thread, unorganized meeting scribblings, or an overwhelming Monday task list.',
    objectives: [
      'Convert messy meeting bullet dumps into clean Action Summaries in 60 seconds.',
      'Use AI to draft routine replies while preserving your human warmth.',
      'Break overwhelming goals into realistic time-blocked weekly schedules.',
      'Verify every generated date, name, and commitment before hitting Send.',
    ],
    concepts: [
      {
        title: 'Clean-Up Before Create',
        meaning: 'AI shines brightest when cleaning up messy raw material you already produced—not inventing thoughts from nothing.',
        howItWorks: 'Brain-dump voice notes or rough bullets → Prompt: "Extract Decisions Made, Action Owners, and Unresolved Questions in crisp bullets."',
        example: 'Turning 2 pages of chaotic brainstorming into a 12-line shareable team recap.',
        terms: [
          { term: 'Brain-Dump Structuring', definition: 'Speaking or typing unstructured ideas fast, then letting AI sort them cleanly.' },
        ],
      },
      {
        title: 'Realistic Time-Blocking With Buffers',
        meaning: 'Listing 18 tasks causes burnout; asking AI to schedule 3 priorities + 30% buffer fits real human life.',
        howItWorks: 'Feed your available hours, non-negotiable family/work blocks, and top 3 priorities → ask for a gentle realistic week plan.',
        example: 'Fitting a 1-hour Academy lesson cleanly into Tue/Thu mornings without breaking work.',
        terms: [
          { term: 'Buffer Block', definition: 'Unscheduled cushion time protecting schedules from inevitable interruptions.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Reclaiming Admin Hours',
      example:
        'A freelance consultant records a 2-minute spoken summary right after client calls and converts it into clean client recap emails in 3 minutes flat.',
    },
    demo: {
      title: 'Turn Raw Voice-Style Notes Into a Client Recap Email',
      tools: ['Google Gemini or ChatGPT', 'Google Docs'],
      sampleInput: '"okay spoke with Ananya she liked sage green not pink wants banner by thurs also wait ask about exact photo size and invoice goes out monday"',
      steps: [
        'Paste the messy stream-of-consciousness note into Gemini.',
        'Prompt: "Extract 1) Decisions Confirmed, 2) Action Items with Owners, 3) Question to Clarify, and draft a warm 70-word email to Ananya."',
        'Double-check Thursday date and Monday invoice mention before sending.',
      ],
      expectedOutput: 'Zero admin stress—clean structured recap in 30 seconds.',
      aiPrompt: 'Turn these raw post-meeting notes into: (A) Decisions Confirmed, (B) Next Actions with deadlines, and (C) a warm 70-word client confirmation email. Never invent dates I didn’t provide: [paste notes].',
      troubleshooting: 'Always explicitly add "Never invent dates or names I didn’t state"—otherwise AI might fill a blank deadline with "tomorrow".',
    },
    activity: {
      title: 'Morning Inbox + Schedule Reset',
      objective: 'Clear mental clutter in 15 minutes.',
      scenario: 'Your actual tasks for the next 3 days.',
      actions: [
        'Write a messy list of everything nagging at you.',
        'Ask AI to sort them into Must-Do Today (max 3), Delegate/Delay, and Tiny 5-Minute Wins.',
        'Block those top 3 cleanly on your calendar.',
      ],
      expectedOutput: 'A calm, realistic 3-day action schedule.',
      reflection: 'Did capping Must-Do Today to 3 items increase how much actually got finished?',
    },
    mistakes: [
      { mistake: 'Letting AI send automated emails completely unread', why: 'Tiny misunderstandings or wrong names embarrass professionals.', fix: 'Always read final drafts for 15 seconds before clicking Send.' },
      { mistake: 'Using AI to schedule 14 hours of back-to-back tasks daily', why: 'Zero-buffer calendars collapse instantly.', fix: 'Keep at least 20–30% daily buffer.' },
    ],
    takeaways: [
      'Brain-dump fast, let AI organize structure, then review critically.',
      'Explicitly forbid AI from inventing missing names or deadlines.',
      'Capping daily priorities to 3 produces steadier results than 20-item wishlists.',
    ],
    assignment: {
      title: '3-Workflow Everyday Productivity Pack',
      brief: 'Test and save your 3 time-saving templates: Messy-Note Cleaner, Thread Summarizer, and Buffered Week Planner.',
      deliverable: '3 saved prompts + 1 real cleaned recap',
      submissionChecklist: ['No fabricated details left behind', 'Warm natural tone preserved', 'Buffer blocks included in planner'],
    },
    quiz: {
      mcqQuestion: 'Which safeguard belongs in every meeting-summary prompt?',
      mcqOptions: [
        '"Make up plausible deadlines if none were mentioned"',
        '"Only include dates, names, and commitments explicitly present in my notes; flag missing gaps as TBD"',
        '"Make it 8 pages long"',
        '"Add random emojis everywhere"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Instructing AI to mark missing items as TBD stops silent invented deadlines.',
      tfStatement: 'True or False: AI productivity saves the most time when you speak or brain-dump raw notes first and let AI format them cleanly.',
      tfIsTrue: true,
      tfExplanation: 'Structuring raw human ideas removes blank-page friction while preserving your real intent.',
      scenarioQuestion: 'You face a chaotic 25-reply email thread where you need only final decisions. What is the quickest safe prompt?',
      scenarioOptions: [
        '"Summarize this thread into 1) Final Decisions Agreed, 2) Open Questions Remaining, and 3) What I personally need to do next (anonymized)."',
        'Ask AI to write a poem about email',
        'Reply "sounds good!" without reading',
        'Forward it to 10 strangers',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Structured extraction highlights decisions and personal actions in seconds.',
      shortQuestion: 'Why should AI-assisted daily schedules always include buffer blocks?',
      shortAnswer: 'Real life includes unexpected delays and errands; zero-buffer schedules collapse at the first surprise.',
    },
    externalKeys: ['gemini', 'google_workspace', 'notion'],
    relatedIds: ['AI03', 'PERS08', 'CAR12'],
  },
  AI06: {
    id: 'AI06',
    audience: 'Marketers, designers, students, teachers & small business founders',
    priorKnowledge: 'Helpful after AI03.',
    toolAlternatives: 'Canva (free tier), Google Slides, Gemini image generation / Adobe Express.',
    introMeaning:
      'AI visual & presentation tools let you describe concepts, moods, lighting, and deck outlines in plain words to create custom moodboards, slides, and product mockups quickly—while human taste curates consistency.',
    whyMatters:
      'Small ventures and job seekers often stall because hiring photographers or starting blank slide decks feels costly. AI visuals break creative block while real design sense ensures polish.',
    realLifeScenario:
      'Building a clean 7-slide pitch deck by tomorrow or generating warm lifestyle moodboards for a product packaging concept.',
    objectives: [
      'Write clear visual prompts specifying Subject, Style/Lighting, Composition, and Palette.',
      'Draft presentation outlines in AI before designing final slides in Canva or Google Slides.',
      'Identify typical AI visual glitches (garbled text, extra fingers, mismatched brand colors).',
      'Combine AI moodboards responsibly with clean human typography.',
    ],
    concepts: [
      {
        title: 'The 4-Part Visual Prompt Formula',
        meaning: 'Good image prompts describe photography/illustration clearly rather than shouting "4K hyperrealistic trending!"',
        howItWorks: 'Subject + Setting/Action + Lighting & Mood + Style/Colors ("Warm soft morning sunlight, minimal ceramic bottle on linen table, sage and cream palette, clean editorial product photo").',
        example: 'Generating warm botanical packaging inspiration before shooting real sample bottles.',
        terms: [
          { term: 'Visual Consistency', definition: 'Keeping identical lighting, palette, and framing across images so a brand looks unified.' },
        ],
      },
      {
        title: 'Never Present AI Mockups as Real Delivered Photos of Physical Products',
        meaning: 'AI concepts are wonderful for moodboards and early pitches; real physical brands must shoot honest real product photos before selling.',
        howItWorks: 'Use AI images for ideation, blog headers, and abstract backgrounds; use Canva + real smartphone photography for actual skincare/candle SKUs.',
        example: 'Using AI moodboards during CARMEN’s early scent story planning, then shooting genuine sample candle burn photos for customers.',
        terms: [
          { term: 'Ideation Mockup vs. Product Proof', definition: 'Early visual concept explorations vs. truthful photos of actual sold physical goods.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Moodboarding & Slide Speed',
      example:
        'Using AI to draft a 7-slide narrative structure in 5 minutes frees up 85% of your time to polish readable typography and real screenshots inside Canva.',
    },
    demo: {
      title: 'Generate a Slide Outline + Cohesive Visual Moodboard Prompt',
      tools: ['Gemini / Adobe Express', 'Canva or Google Slides'],
      sampleInput: '7-slide pitch outline for a women’s remote skill cohort.',
      steps: [
        'Prompt Gemini for a 7-slide deck outline (1 short headline + max 3 bullets per slide + visual suggestion).',
        'Write 2 matching image prompts sharing identical lighting & color words ("warm cream #FCFAF8 and sage #5C9E7E tones, soft daylight").',
        'Assemble slides cleanly inside Canva using readable 24pt+ body fonts.',
      ],
      expectedOutput: 'Cohesive slide outline + matched visual concept assets.',
      aiPrompt: 'Create a 7-slide pitch presentation outline on [topic]. For each slide give: Title (max 6 words), 3 bullets (max 10 words each), and 1 specific clean visual image prompt sharing the exact palette [colors].',
      troubleshooting: 'AI-generated images frequently distort small text inside signs or labels—add clean text overlays afterward inside Canva instead of asking image generators to spell paragraphs.',
    },
    activity: {
      title: 'Moodboard Cohesion Test',
      objective: 'Keep 3 visual images feeling like one unified brand.',
      scenario: 'Concepting a newsletter or product page.',
      actions: [
        'Define 3 fixed style words (e.g., "minimal editorial daylight, cream linen, warm botanical").',
        'Write 3 image prompts locking those exact words at the end of each.',
        'Drop your results into a 3-box Canva collage and add 1 clean headline.',
      ],
      expectedOutput: 'Unified 3-tile moodboard inside Canva.',
      reflection: 'Why did locking identical lighting and background words instantly unify the 3 images?',
    },
    mistakes: [
      { mistake: 'Cramming AI text-stuffed slides with 12pt walls of text', why: 'Crowded slides lose audiences immediately.', fix: 'Keep slides to 1 idea + large clean visuals.' },
      { mistake: 'Using distorted AI photos featuring 6 fingers or garbled gibberish labels', why: 'Breaks brand trust immediately.', fix: 'Inspect every generated image at 100% zoom and add typography in Canva.' },
    ],
    takeaways: [
      'Prompt visual Subject + Setting + Lighting + Palette cleanly; avoid cliché buzzwords.',
      'Draft slide logic in text AI first, then design visuals in Canva/Slides.',
      'Keep physical product sales photos honest and real; use AI visuals for concepts and editorial art.',
    ],
    assignment: {
      title: 'Mini Moodboard + 5-Slide Visual Draft',
      brief: 'Generate a cohesive 5-slide outline and assemble a clean 3-tile brand moodboard in Canva or Google Slides.',
      deliverable: '5-slide draft + 3-tile moodboard image/PDF',
      submissionChecklist: ['Consistent palette words used', 'Zero garbled text artifacts', 'Readable typography over clean space'],
    },
    quiz: {
      mcqQuestion: 'Where should you add headlines, product names, and text overlays onto an AI-generated image?',
      mcqOptions: [
        'Inside a design tool like Canva or Adobe Express afterward for razor-sharp typography',
        'Hope tiny 8pt text inside an image generator spells accurately',
        'Write text by hand on paper over the screen',
        'Never include titles',
      ],
      mcqCorrectIndex: 0,
      mcqExplanation: 'Dedicated design tools produce crisp, editable, perfectly aligned typography every time.',
      tfStatement: 'True or False: Using AI-generated images to misrepresent what an actual handmade physical skincare jar looks like to buyers is ethical.',
      tfIsTrue: false,
      tfExplanation: 'Use AI for early concept moodboards and background art, and real honest photography for actual sold physical products.',
      scenarioQuestion: 'You generated 3 visual illustrations for your website that clash wildly (1 neon cartoon, 1 dark moody oil painting, 1 bright photo). What fixes this?',
      scenarioOptions: [
        'Lock identical style, lighting, and color-palette phrases at the end of all 3 prompts',
        'Add 4 more totally random styles',
        'Shrink images to 10 pixels',
        'Give up on visual cohesion',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Shared lighting and palette descriptors ensure cohesive brand art direction.',
      shortQuestion: 'What are the 4 building blocks of a strong visual prompt?',
      shortAnswer: 'Subject, Setting/Action, Lighting & Mood, and Style/Color Palette.',
    },
    externalKeys: ['canva', 'adobe_express', 'gemini'],
    relatedIds: ['AI03', 'DES01', 'DES07'],
  },
  AI07: {
    id: 'AI07',
    audience: 'Freelancers, educators, creators & team leads repeating workflows weekly',
    priorKnowledge: 'Helpful after AI03.',
    toolAlternatives: 'Google Gemini Gems, ChatGPT Custom GPTs, or Notion/Doc System Prompt snippets.',
    introMeaning:
      'Custom AI assistants (like Google Gems or Custom GPTs) let you save your Role, Brand Voice rules, templates, and checklist permanently into a reusable mini-tool so you never retype long instructions twice.',
    whyMatters:
      'Instead of pasting a 15-line prompt every Monday morning, you open your custom "LinkedIn Editor" or "Lesson Quiz Checker" assistant and get consistent output in one click.',
    realLifeScenario:
      'You rewrite client social captions, grade practice assignments, or draft weekly newsletter formats every single week.',
    objectives: [
      'Recognize when a repeated task deserves a dedicated custom assistant vs. a regular chat.',
      'Write crisp permanent System Instructions covering role, rules, tone, and output format.',
      'Attach 1–2 reference files (style guides or checklists) safely without secrets.',
      'Test and debug a custom assistant on 3 edge-case inputs.',
    ],
    concepts: [
      {
        title: 'Anatomy of Strong System Instructions',
        meaning: 'System instructions act like a permanent job description guiding every chat inside that assistant.',
        howItWorks: 'Define: 1) Identity & Purpose, 2) Step-by-Step Workflow, 3) Strict Output Format & Tone Rules, 4) What to NEVER do (e.g., never invent facts).',
        example: 'An assistant called "Newsletter Formatter" trained always to output: Subject Line + 150-word Intro + 3 Key Links + Reflective Question.',
        terms: [
          { term: 'System Instruction', definition: 'Persistent behind-the-scenes guidelines steering every response of a custom assistant.' },
          { term: 'Edge-Case Test', definition: 'Testing messy or unusual inputs to verify your assistant handles surprises reliably.' },
        ],
      },
      {
        title: 'The "Build Once, Reuse All Year" Rule',
        meaning: 'Any workflow you prompt more than 3 times a month deserves its own saved assistant or prompt template.',
        howItWorks: 'Start with a normal R-C-C-E prompt; once it works 3 times in a row, save those instructions into a Gemini Gem, Custom GPT, or saved folder.',
        example: 'Creating a "Proposal Scope Checker" that flags missing deadlines and payment milestones before sending freelance quotes.',
        terms: [
          { term: 'Workflow Specialization', definition: 'Building small single-purpose assistants instead of one bloated jack-of-all-trades bot.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Freelance Proposal Reviewer',
      example:
        'A freelance writer saved her pricing rules and 2 past winning pitches inside a private assistant—cutting proposal drafting from 60 minutes down to 10.',
    },
    demo: {
      title: 'Design a Reusable "Client Scope & Tone Reviewer" Assistant',
      tools: ['Google Gemini Gems or saved System Prompt doc'],
      sampleInput: 'A draft freelance email or proposal.',
      steps: [
        'Write a 4-section System Instruction block (Role, Review Checklist, Tone Rules, Output Format).',
        'Include an explicit guardrail: "Ask for missing timelines or deliverables if omitted."',
        'Test it on a messy 4-line draft proposal and tighten one rule where it missed nuance.',
      ],
      expectedOutput: 'A repeatable custom assistant catching errors automatically.',
      aiPrompt: 'Act as a Prompt Architect. Help me write clear System Instructions for a custom assistant named "[Name]" that helps me [task] while strictly following these 3 rules: [rules].',
      troubleshooting: 'Don’t upload private client contracts or tax IDs as reference docs—use anonymized templates instead.',
    },
    activity: {
      title: 'Identify & Build Your #1 Weekly Assistant',
      objective: 'Save at least 45 minutes every week cleanly.',
      scenario: 'Audit your last 7 days of repetitive writing or structuring.',
      actions: [
        'Pick 1 task you repeat at least weekly.',
        'Draft its 4-part System Instruction block.',
        'Test it on 2 different inputs and adjust one formatting constraint.',
      ],
      expectedOutput: '1 working custom assistant or saved system-prompt blueprint.',
      reflection: 'Why did single-purpose focus outperform trying to make one assistant do ten things?',
    },
    mistakes: [
      { mistake: 'Trying to make one giant assistant do marketing, coding, accounting, and fitness', why: 'Conflicting rules confuse responses.', fix: 'Build small sharp single-purpose helpers.' },
      { mistake: 'Skipping testing on messy real inputs', why: 'Edge cases reveal missing instructions immediately.', fix: 'Test with incomplete, rushed, and long inputs.' },
    ],
    takeaways: [
      'If you repeat a prompt 3+ times a month, turn it into a reusable custom assistant.',
      'Small focused assistants beat bloated all-in-one assistants.',
      'Include explicit "Flag missing info instead of guessing" guardrails.',
    ],
    assignment: {
      title: 'Custom AI Assistant Spec & Edge-Case Test Log',
      brief: 'Document full System Instructions for 1 custom workflow assistant and test it across 2 inputs.',
      deliverable: 'Assistant Spec Sheet + 2 test results',
      submissionChecklist: ['Clear single purpose', 'Tone & format rules locked', 'Verified on 2 test drafts'],
    },
    quiz: {
      mcqQuestion: 'Which task is the strongest candidate for turning into a custom AI assistant (Gem/GPT)?',
      mcqOptions: [
        'A one-time question you will never ask again',
        'A structured weekly review or formatting workflow you repeat with identical brand rules',
        'Storing private banking passwords',
        'Replacing human empathy in grief counseling',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Repeated structured workflows with stable rules deliver maximum return from custom assistants.',
      tfStatement: 'True or False: Creating three focused mini-assistants works better than cramming twenty unrelated jobs into one assistant.',
      tfIsTrue: true,
      tfExplanation: 'Focused instructions produce reliable, clean outputs.',
      scenarioQuestion: 'Your custom "Quiz Builder" assistant keeps forgetting to output short explanations below each answer. What fixes this permanently?',
      scenarioOptions: [
        'Add an explicit Format Rule inside System Instructions showing the exact Answer + Explanation template',
        'Give up on custom assistants',
        'Change its profile icon',
        'Delete all questions',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Putting format requirements and a mini template into System Instructions enforces consistency every run.',
      shortQuestion: 'Why should custom assistant reference files use anonymized templates instead of confidential client data?',
      shortAnswer: 'To protect client privacy and adhere to confidentiality agreements.',
    },
    externalKeys: ['gemini', 'chatgpt', 'claude'],
    relatedIds: ['AI03', 'AI08', 'AI11'],
  },
  AI08: {
    id: 'AI08',
    audience: 'Operations learners, freelancers, small business owners & no-code builders',
    priorKnowledge: 'Helpful after AI05.',
    toolAlternatives: 'Zapier (free tier), Make (free tier), Google Forms + Sheets.',
    introMeaning:
      'No-code AI automation connects everyday tools (like Google Forms, Gmail, Sheets, and Slack) using simple "When X happens → Send to AI → Put result in Y" recipes without writing backend server scripts.',
    whyMatters:
      'Small teams waste hours copying inquiry emails into spreadsheets or summarizing form feedback manually. Simple 3-step automations handle busywork cleanly while leaving final approval in human hands.',
    realLifeScenario:
      'Every time someone fills your workshop feedback form, an automation summarizes the top takeaway cleanly into a Google Sheet.',
    objectives: [
      'Understand Trigger → Filter/AI Action → Destination Output workflow logic.',
      'Design a safe 3-step automation workflow on paper before clicking inside Zapier or Make.',
      'Include human review steps before sending automated customer emails.',
      'Compare Zapier and Make free starting plans accurately.',
    ],
    concepts: [
      {
        title: 'Triggers, Actions, and Safety Approvals',
        meaning: 'Every automation starts with one event (Trigger) and fires one or more steps (Actions).',
        howItWorks: 'Trigger ("New Google Form row") → AI Step ("Categorize inquiry into Tech, Sales, or Press + draft reply") → Action ("Save draft in Gmail / row in Sheet").',
        example: 'Saving an AI-drafted reply inside Gmail *Drafts* rather than auto-sending prevents awkward automated blunders.',
        terms: [
          { term: 'Trigger', definition: 'The starting event (e.g., new form submission, starred email) that wakes up a workflow.' },
          { term: 'Draft-Not-Send Guardrail', definition: 'Stopping automations at a Draft folder or Sheet row so a human approves before external contact.' },
        ],
      },
      {
        title: 'Zapier vs. Make for Beginners',
        meaning: 'Zapier uses simple linear step chains great for quick starts; Make uses visual flowcharts great for branching logic.',
        howItWorks: 'Map your workflow in 3 boxes on paper first—tool choice becomes trivial once steps are clear.',
        example: 'Form → Summarize → Notion row works cleanly in either tool.',
        terms: [
          { term: 'API Rate/Task Limit', definition: 'The monthly quota of workflow runs allowed on a tool’s free or starter plan.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Smart Inquiry Triage Without Auto-Spam',
      example:
        'A community manager sorts workshop questions automatically into categorized Google Sheet tabs and saves polite Gmail draft replies for her 5-minute daily approval.',
    },
    demo: {
      title: 'Map & Prototype a 3-Step Form-to-Sheet Triage Flow',
      tools: ['Google Forms + Sheets (free)', 'Zapier or Make (free starter tier)'],
      sampleInput: 'Contact form asking Name, Email, Topic, Message.',
      steps: [
        'Sketch on paper: Box 1 (Trigger: New Google Form Entry) → Box 2 (AI: Tag Category + 1-line Summary) → Box 3 (Output: Append to Google Sheet).',
        'Verify no private customer passwords pass through unnecessary apps.',
        'Test with 1 fake test submission ("Test Tester") and inspect the Sheet row cleanly.',
      ],
      expectedOutput: 'Verified blueprint + 1 tested trigger-to-output flow.',
      aiPrompt: 'Design a safe 3-step Zapier or Make workflow for "[describe repetitive admin chore]". Identify Trigger, AI Transform prompt, Destination, and where to place human approval.',
      troubleshooting: 'Always test new automations with dummy rows first—never run an untested email automation against a real customer list!',
    },
    activity: {
      title: 'Automate-Ready Audit',
      objective: 'Spot safe vs. risky workflows before automating.',
      scenario: 'Your weekly digital admin.',
      actions: [
        'Write down 3 manual copy-paste routines you do weekly.',
        'Draw a 3-box Trigger → Process → Destination map for the simplest one.',
        'Add one clear Human Safety Checkpoint before anything customer-facing.',
      ],
      expectedOutput: '3-box automation blueprint with explicit safety checkpoint.',
      reflection: 'Why is "save as Gmail Draft" safer than "auto-send email instantly"?',
    },
    mistakes: [
      { mistake: 'Auto-emailing strangers directly from an untested AI prompt', why: 'One strange form input can trigger embarrassing automated replies.', fix: 'Keep external emails in Draft mode until human review.' },
      { mistake: 'Automating broken chaotic workflows without simplifying first', why: 'Automating clutter creates faster clutter.', fix: 'Clean the manual process first, then automate.' },
    ],
    takeaways: [
      'Every no-code automation is simply Trigger → Action → Destination.',
      'Draft-not-send guardrails give you speed without risking reputation.',
      'Test every new flow on dummy data first.',
    ],
    assignment: {
      title: '3-Step No-Code Automation Blueprint',
      brief: 'Design a complete Trigger–Transform–Output plan solving 1 real form, inbox, or spreadsheet chore.',
      deliverable: '1-page Workflow Diagram + Prompt Step',
      submissionChecklist: ['Clear Trigger named', 'Strict AI output tags specified', 'Human approval step defined'],
    },
    quiz: {
      mcqQuestion: 'Where should a beginner place human approval in a customer-inquiry AI automation?',
      mcqOptions: [
        'Save the AI-suggested reply in Drafts or a Review Sheet before sending externally',
        'Auto-send to 500 leads unchecked at 3 AM',
        'Delete customer emails automatically',
        'Never test with sample data',
      ],
      mcqCorrectIndex: 0,
      mcqExplanation: 'Human sign-off on drafts captures 90% of speed gains with near-zero risk.',
      tfStatement: 'True or False: You should clean and simplify a manual workflow before automating it.',
      tfIsTrue: true,
      tfExplanation: 'Clear simple processes automate cleanly; messy steps break constantly.',
      scenarioQuestion: 'Your automation runs 400 times a month on a free plan capped at 100 tasks, stopping mid-month. What simple fix helps?',
      scenarioOptions: [
        'Add a Filter step upfront so the automation skips spam or empty entries before using tasks',
        'Restart the broken trigger 50 times',
        'Delete your whole account',
        'Ignore missed inquiries',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Filtering irrelevant triggers early conserves task quotas dramatically.',
      shortQuestion: 'What are the 3 core parts of every Zapier or Make automation?',
      shortAnswer: 'A Trigger event, one or more Action/Transform steps, and a Destination output.',
    },
    externalKeys: ['zapier', 'make', 'google_workspace'],
    relatedIds: ['AI05', 'AI07', 'PROD06'],
  },
  AI09: {
    id: 'AI09',
    audience: 'Students, content creators, researchers & hybrid workers',
    priorKnowledge: 'Helpful after AI01 and AI04.',
    toolAlternatives: 'Google Gemini, NotebookLM, Descript (limited free tier).',
    introMeaning:
      'Multimodal AI can process more than plain text—analyzing uploaded screenshots, voice notes, handwritten pages, audio recordings, and PDF tables together inside one workflow.',
    whyMatters:
      'Real life rarely arrives as clean typed text: it arrives as handwritten whiteboard notes, long video workshops, scanned receipts, or UX screenshots needing quick clear analysis.',
    realLifeScenario:
      'Photographing messy whiteboard sketches after a study session or transcribing a 20-minute voice memo into crisp blog outlines.',
    objectives: [
      'Understand how multimodal AI turns images, audio, and documents into structured text.',
      'Convert messy whiteboard photos or screenshots into clean tables and checklists.',
      'Transform spoken audio notes into structured outlines while checking key terms.',
      'Recognize accuracy limits on blurry handwriting and tiny dense tables.',
    ],
    concepts: [
      {
        title: 'From Screen & Paper Back to Editable Structure',
        meaning: 'Snapping a clean photo of handwritten workshop notes or a competitor pricing screenshot lets AI transcribe and organize rows instantly.',
        howItWorks: 'Upload crisp high-contrast photo → Prompt: "Transcribe these handwritten headings into a clean checklist; mark unclear words as [unclear]." ',
        example: 'Photographing recipe testing notes or brainstorm sticky notes and converting them into a Notion table.',
        terms: [
          { term: 'Multimodal Prompting', definition: 'Combining text instructions with uploaded images, audio, or video files in one request.' },
          { term: 'OCR + Reasoning', definition: 'Reading printed/handwritten text from an image AND understanding its structure.' },
        ],
      },
      {
        title: 'Audio-First Drafting for Fast Thinkers',
        meaning: 'Speaking naturally for 3 minutes often produces richer ideas than staring silently at a blinking cursor.',
        howItWorks: 'Record a clean voice memo → Upload audio/transcript → Ask AI to extract themes while preserving your natural examples.',
        example: 'Speaking a heartfelt founder story while walking, then turning it into a structured About page.',
        terms: [
          { term: 'Voice-to-Outline', definition: 'Converting raw spoken audio into clean editable headings and bullets.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Candle Testing & Lecture Capture',
      example:
        'A maker photographing a handwritten CARMEN burn-test paper sheet asks Gemini to format the columns into CSV—then manually double-checks every decimal weight before saving.',
      ventureTieIn: {
        brandId: 'carmen',
        brandName: 'CARMEN',
        statusNote: 'Learning Example',
        application: 'Transcribing handwritten batch-test sheets digitally speeds up documentation when every number is verified afterward.',
      },
    },
    demo: {
      title: 'Turn a Screenshot or Paper Sketch Into Clean Structured Data',
      tools: ['Google Gemini', 'Smartphone camera'],
      sampleInput: 'Photo of 5 handwritten sticky notes or a webpage screenshot.',
      steps: [
        'Take a sharp well-lit photo of 4–5 handwritten notes.',
        'Upload to Gemini with: "Convert these notes into clean categories + checklist items. Mark any unreadable word [check] rather than guessing."',
        'Verify every line against the physical note before copying into Docs.',
      ],
      expectedOutput: 'Structured editable digital notes from physical paper in 20 seconds.',
      aiPrompt: 'Look closely at this uploaded image/document. Extract the visible text into a clean 2-column table (Topic | Action Item). If any word is blurry, write [UNCLEAR] instead of guessing.',
      troubleshooting: 'Bad shadow across paper ruins transcription—shoot in bright even light directly over the page.',
    },
    activity: {
      title: 'Voice-to-Outline 3-Minute Drill',
      objective: 'Break writer’s block using spoken audio.',
      scenario: 'Drafting a tutorial reflection or LinkedIn story.',
      actions: [
        'Record a 90-second voice memo explaining one concept you learned this week.',
        'Transcribe/paste into Gemini and ask for a crisp 150-word LinkedIn post keeping your voice.',
        'Edit 2 sentences manually to polish authenticity.',
      ],
      expectedOutput: 'Published-ready post drafted from natural speech.',
      reflection: 'Did speaking out loud produce warmer examples than typing from blank screen?',
    },
    mistakes: [
      { mistake: 'Trusting transcribed financial decimals blindly without proofreading', why: 'Handwritten "3" and "8" look similar to vision models.', fix: 'Always double-check numbers, prices, and weights manually.' },
      { mistake: 'Uploading blurry dark photos tilted sideways', why: 'Garbage lighting lowers accuracy.', fix: 'Hold camera flat in bright daylight.' },
    ],
    takeaways: [
      'Multimodal AI bridges paper, voice, screenshots, and clean spreadsheets effortlessly.',
      'Instruct AI to write [UNCLEAR] rather than guessing illegible scribbles.',
      'Voice-first drafting cures blank-page anxiety fast.',
    ],
    assignment: {
      title: 'Multimodal Capture Portfolio Piece',
      brief: 'Convert either 1 paper sketch/photo or 1 2-minute audio memo into a verified digital guide or table.',
      deliverable: 'Cleaned editable document + verification check note',
      submissionChecklist: ['Clear lighting/audio source', 'Numbers/spelling verified manually', 'Clean structured formatting'],
    },
    quiz: {
      mcqQuestion: 'Which instruction prevents AI vision tools from silently guessing blurry handwritten numbers?',
      mcqOptions: [
        '"Guess the most common number cleanly"',
        '"If any digit or word is blurry, write [UNCLEAR] rather than guessing"',
        '"Translate to poetry"',
        '"Skip checking digits"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Forcing explicit uncertainty flags stops silent transcription errors.',
      tfStatement: 'True or False: Speaking an explanation for 2 minutes before organizing with AI can help overcome blank-page writer’s block.',
      tfIsTrue: true,
      tfExplanation: 'Speech flows naturally and captures real human stories cleanly.',
      scenarioQuestion: 'You snapped a dark angled photo of an invoice receipt and Gemini misread total ₹840 as ₹340. What fixes the workflow?',
      scenarioOptions: [
        'Re-shoot flat in good light AND always manually verify numeric totals',
        'Submit ₹340 into tax filings unchecked',
        'Stop keeping receipts',
        'Blame accounting software',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Good lighting improves capture, and human verification protects financial accuracy.',
      shortQuestion: 'Name two everyday non-text inputs multimodal AI can convert into structured work.',
      shortAnswer: 'Handwritten whiteboard/notebook photos and spoken voice memos.',
    },
    externalKeys: ['gemini', 'notebooklm', 'descript'],
    relatedIds: ['AI04', 'AI05', 'CRE08'],
  },
  AI10: {
    id: 'AI10',
    audience: 'Job seekers, career returners, students & bootcamp graduates',
    priorKnowledge: 'Helpful after AI03.',
    toolAlternatives: 'Gemini/Claude, Google Docs, LinkedIn.',
    introMeaning:
      'AI career copilots help you decode complex job descriptions, highlight real transferable skills you forgot to emphasize, prepare tailored mock interviews, and spot keyword gaps—without ever inventing fake experience.',
    whyMatters:
      'Hiring managers and applicant systems look for clear overlap between your proof and their exact problem. Using AI ethically cuts tailoring time from 2 hours per job down to 20 thoughtful minutes.',
    realLifeScenario:
      'Tailoring your master CV for an exciting internship or returning after a 3-year career break without feeling overwhelmed.',
    objectives: [
      'Extract top employer priorities and skill keywords from any job description.',
      'Use AI ethically to reframe genuine past achievements—never fabricating jobs or metrics.',
      'Run realistic voice or text mock HR/role interviews customized to the company.',
      'Prepare crisp cover notes and career-gap explanations with dignity.',
    ],
    concepts: [
      {
        title: 'Keyword Alignment Without Fabrication',
        meaning: 'If a job asks for "cross-functional coordination" and you led 4 college or household vendor schedules, AI helps you phrase your *real* experience clearly in employer vocabulary.',
        howItWorks: 'Paste target job post + your honest CV → Prompt: "Compare these honestly. Which 5 real skills do I already have that aren’t phrased clearly, and what genuine gaps exist?"',
        example: 'Renaming "Managed college fest stalls" → "Coordinated 12 external vendors, tracked budgets, and delivered event on schedule."',
        terms: [
          { term: 'Honest Reframing', definition: 'Communicating true experience in industry-clear language without inflating fake roles or fake numbers.' },
          { term: 'ATS Alignment', definition: 'Ensuring exact skill terms present in your real history appear clearly for automated resume screeners.' },
        ],
      },
      {
        title: 'AI as a Tough, Encouraging Mock Interviewer',
        meaning: 'Reading sample answers quietly doesn’t prepare you for follow-up pressure; interactive AI drills do.',
        howItWorks: 'Prompt: "Act as hiring manager for [Role]. Ask me 1 question at a time, wait for my reply, then critique my STAR clarity before asking the next."',
        example: 'Running 15 minutes of tailored interview practice the night before a real call.',
        terms: [
          { term: 'Sequential Mock Drill', definition: 'One-question-at-a-time live Q&A simulating real conversation rhythm.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Ethical Resume Tailoring',
      example:
        'A career returner stopped sending 1 generic CV to 50 jobs and instead used AI keyword gap checks to craft 8 sharply tailored applications—earning 3 screening calls.',
    },
    demo: {
      title: 'Run a Job Description Gap Analysis + Tailored Bullet Upgrade',
      tools: ['Gemini or Claude', 'Google Docs'],
      sampleInput: '1 real job posting + 3 honest resume bullets.',
      steps: [
        'Paste a real job posting and prompt: "Extract the top 5 repeated skills and business problems in plain language."',
        'Paste your real experience bullets and ask: "Which real bullets match those 5 priorities, and how can I make the action verbs sharper WITHOUT adding any fake metrics or duties?"',
        'Inspect every word manually so you can defend 100% of your CV in live conversation.',
      ],
      expectedOutput: '5 extracted role priorities + sharpened honest resume bullets.',
      aiPrompt: 'Here is a job description [paste] and my real background [paste]. Do NOT invent experience or fake stats. List: 1) Top 5 employer priorities, 2) 3 ways to word my real experience more clearly, 3) 2 genuine skill gaps I should highlight learning.',
      troubleshooting: 'Never copy-paste an entire AI-written resume unedited—recruiters instantly spot generic robot phrasing ("spearheaded dynamic synergies"). Keep your human voice.',
    },
    activity: {
      title: 'Live 3-Question Mock Interview',
      objective: 'Test your STAR stories against realistic pressure.',
      scenario: 'Your next target role.',
      actions: [
        'Pick 1 target job posting.',
        'Instruct Gemini/ChatGPT to ask 3 tailored interview questions ONE BY ONE and wait for your answer.',
        'Answer honestly, then apply 1 feedback tip.',
      ],
      expectedOutput: 'Completed 3-question interview transcript + 1 feedback upgrade.',
      reflection: 'Did one question catch you off guard—showing exactly what to prep before real interviews?',
    },
    mistakes: [
      { mistake: 'Letting AI invent fake metrics ("Increased revenue by 400%")', why: 'You will get caught immediately in technical or HR follow-ups.', fix: 'Use `[X%]` placeholders for numbers only YOU fill truthfully, or stick to honest qualitative outcomes.' },
      { mistake: 'Sending robotic AI cover letters verbatim', why: 'Hiring managers read dozens of identical "I am thrilled to express my enthusiasm" letters daily.', fix: 'Write opening sentences in your natural voice mentioning 1 genuine detail.' },
    ],
    takeaways: [
      'Use AI to translate true experience into employer vocabulary—never invent work.',
      'Interactive one-by-one mock drills build far stronger interview calm than reading blogs.',
      'Always personalize opening lines so you never read like a template.',
    ],
    assignment: {
      title: 'Tailored Job Match Analysis & Mock Interview Log',
      brief: 'Match your honest CV against 1 real role, refine 3 bullets ethically, and log 3 mock interview answers.',
      deliverable: 'Gap Analysis + 3 Upgraded Bullets + Mock Q&A Log',
      submissionChecklist: ['100% truthful experience', 'Strong action verbs', 'STAR feedback noted'],
    },
    quiz: {
      mcqQuestion: 'Which guardrail MUST you include when using AI to polish resume bullets?',
      mcqOptions: [
        '"Add impressive fake percentages to every job"',
        '"Strictly use only facts present in my real background; never fabricate roles, tools, or numbers"',
        '"Make me sound like a CEO of 5 companies"',
        '"Hide my career break completely"',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: '100% integrity protects your reputation and lets you speak confidently in every interview.',
      tfStatement: 'True or False: Using AI to ask one tailored interview question at a time and critique your STAR answer is an effective solo practice habit.',
      tfIsTrue: true,
      tfExplanation: 'Sequential mock drills mimic real conversation pacing and uncover weak spots early.',
      scenarioQuestion: 'AI changes your resume line "Helped design 3 Canva flyers" into "Architected enterprise omnichannel brand ecosystems driving 80% ROI." What should you do?',
      scenarioOptions: [
        'Reject the exaggerated rewrite immediately and write honestly: "Designed 3 promotional Canva flyers supporting campus event turnout"',
        'Submit the fake rewrite',
        'Double the fake ROI to 160%',
        'Delete all projects',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Specific, honest proof beats inflated buzzwords in real interviews.',
      shortQuestion: 'How does AI save hours when tailoring applications responsibly?',
      shortAnswer: 'By quickly surfacing the core keywords and pain points in a job post so you emphasize your most relevant real achievements.',
    },
    externalKeys: ['linkedin', 'gemini', 'google_workspace'],
    relatedIds: ['PERS13', 'CAR02', 'CAR07'],
  },
  AI11: {
    id: 'AI11',
    audience: 'Small business owners, Etsy/Shopify sellers, solopreneurs & freelancers',
    priorKnowledge: 'Helpful after AI03 and AI07.',
    toolAlternatives: 'Gemini, Canva, WhatsApp Business, Google Sheets.',
    introMeaning:
      'Small business AI operations mean using simple assistants to standardize FAQs, draft clear product descriptions, organize customer feedback, and streamline daily workflows without hiring a big agency.',
    whyMatters:
      'Women running lean businesses from home wear six hats daily. Turning repetitive marketing, FAQ replies, and packaging checklists into clean AI workflows protects energy for growth and product craft.',
    realLifeScenario:
      'Answering 15 similar customer shipping questions daily on WhatsApp while trying to launch a seasonal bundle.',
    objectives: [
      'Identify the 3 highest-leverage small business areas for AI assistance (Support, Content, Ops).',
      'Build a consistent FAQ & Quick-Reply bank for customer messaging channels.',
      'Draft benefit-led product pages and Standard Operating Procedures (SOPs) cleanly.',
      'Maintain strict privacy and quality review across all customer-facing outputs.',
    ],
    concepts: [
      {
        title: 'Consistent Support Without Robotic Tone',
        meaning: 'Drafting a 10-question FAQ bank with warm brand phrasing makes WhatsApp/Instagram replies 5x faster and accurate.',
        howItWorks: 'List top 10 customer questions (shipping time, returns, usage, bulk orders) → Craft warm template replies → Store inside WhatsApp Business Quick Replies.',
        example: 'Warm care instructions ready in 2 taps when a candle customer asks how long to trim wicks.',
        terms: [
          { term: 'Quick Reply Bank', definition: 'Approved, warm message snippets handling common buyer questions accurately in seconds.' },
          { term: 'SOP (Standard Operating Procedure)', definition: 'A repeatable step-by-step checklist ensuring identical quality every order.' },
        ],
      },
      {
        title: 'Turning Scattered Notes Into Operations Checklists',
        meaning: 'Everything in your head breaks when orders spike or a helper joins; AI turns rough steps into clean printable checklists.',
        howItWorks: 'Record how you pack, inspect, and label orders → Turn into a 6-step Packing & QA Checklist.',
        example: 'Creating a pre-dispatch label & safety check sheet for CARMEN sample sets.',
        terms: [
          { term: 'Batch QA Checklist', definition: 'Pre-shipping inspection points guaranteeing zero missing items or label errors.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'WhatsApp Catalog & Packing SOPs for CARMEN',
      example:
        'As a planned CARMEN business workflow, drafting warm candle-care Quick Replies and a 6-step fragile-vessel packing checklist before launch keeps early small-batch orders smooth.',
      ventureTieIn: {
        brandId: 'carmen',
        brandName: 'CARMEN',
        statusNote: 'Planned Venture Activity',
        application: 'Developing pre-written care instructions and packing checklists reduces errors when small-batch candle orders arrive.',
      },
    },
    demo: {
      title: 'Build a 5-Answer Customer FAQ Bank + Packing SOP',
      tools: ['Gemini', 'Google Docs / WhatsApp Business'],
      sampleInput: 'Brand type (e.g., handmade stationery, digital planners, or scented candles).',
      steps: [
        'List 5 honest customer questions buyers always ask before ordering.',
        'Prompt Gemini using your brand tone to draft warm <60-word replies including real policies (shipping days, return rules).',
        'Ask Gemini to turn your packaging steps into a 6-box checkbox SOP.',
      ],
      expectedOutput: '5 verified customer Quick Replies + 1 printable packing checklist.',
      aiPrompt: 'Act as an operations advisor for a small boutique brand selling [product]. Help me write warm <55-word replies for these 5 customer questions: [list]. Leave [DAYS] or [FEE] as brackets wherever policy numbers go so I fill exact facts.',
      troubleshooting: 'Never let AI invent your shipping days or refund promises—use brackets `[X days]` and lock your exact business policies personally.',
    },
    activity: {
      title: 'Small Business Friction Finder',
      objective: 'Cut daily owner bottlenecks cleanly.',
      scenario: 'A small product or freelance service business.',
      actions: [
        'Identify 1 daily customer friction (repetitive DMs, messy invoicing, unclear onboarding).',
        'Draft a 5-step checklist + 3 warm template replies.',
        'Verify every policy detail matches real cost and capacity.',
      ],
      expectedOutput: '1 mini SOP + 3 Quick Replies.',
      reflection: 'How much stress disappears when key replies are pre-written cleanly before busy sale days?',
    },
    mistakes: [
      { mistake: 'Letting AI make up return policies or shipping guarantees', why: 'Inaccurate promises trigger angry disputes.', fix: 'Lock real policies in your prompt manually.' },
      { mistake: 'Sounding cold and corporate like a giant telecom bot', why: 'Small brands win on human warmth.', fix: 'Keep replies personal, concise, and friendly.' },
    ],
    takeaways: [
      'FAQ banks + WhatsApp Quick Replies give solo founders fast, consistent support.',
      'AI converts founder know-how into crisp printable SOP checklists in minutes.',
      'Always verify every price, policy, and turnaround commitment yourself.',
    ],
    assignment: {
      title: 'Small Business AI Operations Starter Kit',
      brief: 'Create 5 customer FAQ templates + 1 order-fulfillment SOP tailored to a product or freelance offer.',
      deliverable: '5 FAQ Templates + 1 Printable SOP Checklist',
      submissionChecklist: ['Accurate verified policies', 'Warm boutique tone', 'Clear step-by-step fulfillment check'],
    },
    quiz: {
      mcqQuestion: 'When drafting small-business customer support replies with AI, what must you always verify personally?',
      mcqOptions: [
        'Exact shipping timelines, return terms, prices, and product safety notes',
        'Only font colors',
        'Nothing—publish blind',
        'Whether there are 20 exclamation marks',
      ],
      mcqCorrectIndex: 0,
      mcqExplanation: 'Operational commitments create legal and customer-trust obligations; never outsource policy accuracy.',
      tfStatement: 'True or False: Turning your messy order-packing habits into a 6-step written checklist helps prevent mistakes when order volume grows.',
      tfIsTrue: true,
      tfExplanation: 'Clear SOP checklists ensure consistent quality across every order and future helper.',
      scenarioQuestion: 'Buyers constantly DM asking "Do you gift-wrap?" and "How long does delivery take?" What is the cleanest fix?',
      scenarioOptions: [
        'Save warm 2-line Quick Replies in WhatsApp Business AND add both answers clearly on your product page',
        'Ignore DMs for 4 days',
        'Re-type long explanations awkwardly each night',
        'Say "Figure it out yourself"',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Combining clear storefront info with pre-saved Quick Replies cuts friction cleanly.',
      shortQuestion: 'Name three core areas where AI assists small lean businesses effectively.',
      shortAnswer: 'Customer support templates/FAQs, content/product copywriting, and operational SOP checklists.',
    },
    externalKeys: ['whatsapp_business', 'shopify', 'notion'],
    relatedIds: ['AI07', 'MKT10', 'ENT15'],
  },
  AI12: {
    id: 'AI12',
    audience: 'Every AI user—writers, researchers, coders, founders & students',
    priorKnowledge: 'Helpful after AI01.',
    toolAlternatives: 'Official portals (e.g., startupindia.gov.in, rbi.org.in, Google Search).',
    introMeaning:
      'AI hallucinations happen when an AI tool fabricates statistics, quotes, URLs, court cases, or study citations cleanly and persuasively—even though they do not exist.',
    whyMatters:
      'Publishing one invented statistic or fake book quote destroys hard-earned credibility with employers, clients, or regulators. Building fast verification habits protects your reputation.',
    realLifeScenario:
      'AI outputs a tempting statistic ("78% of consumers prefer X according to a 2025 Harvard study") or gives a deep link that returns 404 Not Found.',
    objectives: [
      'Understand why generative models hallucinate convincingly rather than saying "I don’t know."',
      'Spot the 4 highest-risk hallucination categories (Stats, URLs, Quotes/Citations, Local Laws).',
      'Apply the 60-Second Verification Protocol before publishing or presenting AI text.',
      'Write uncertainty-friendly prompts giving AI permission to say "Not verified".',
    ],
    concepts: [
      {
        title: 'The 4 Red-Flag Claims Always Requiring Verification',
        meaning: 'Never publish numbers, external URLs, named studies, or legal/medical rules from AI memory unchecked.',
        howItWorks: 'Check: 1) Exact statistics & percentages, 2) Specific named research papers/books/quotes, 3) Exact URLs/tool pricing, 4) Regional tax, cosmetic, or legal rules.',
        example: 'Instead of keeping an unverified "64% study", search the primary report directly—or remove the percentage completely and explain the real trend honestly.',
        terms: [
          { term: 'AI Hallucination', definition: 'Confidently stated false, invented, or misattributed output generated by an AI model.' },
          { term: 'Primary Source Check', definition: 'Tracing a claim back to the original official report, doc, or live website.' },
        ],
      },
      {
        title: 'Give AI Permission to Admit Gaps',
        meaning: 'Models hallucinate more when forced to answer tricky factual questions without an escape hatch.',
        howItWorks: 'Include in prompts: "If you are uncertain or lack a verified source, explicitly write [NEEDS VERIFICATION] rather than guessing."',
        example: 'Using `[NEEDS VERIFICATION]` marks unverified pricing tiers clearly for quick checking.',
        terms: [
          { term: 'Verification Tag', definition: 'Explicitly marking unverified data points during drafting so nothing slips into final slides.' },
        ],
      },
    ],
    table: {
      headers: ['Risk Category', 'Classic Hallucination Example', '60-Second Check'],
      rows: [
        ['Statistics', '"82% of startups fail in Q2 (MIT, 2025)"', 'Verify real primary study or omit stat'],
        ['External Links', 'Invented `/free-grant-2026` sub-URL', 'Click link live in incognito tab'],
        ['Legal / Taxes', 'Outdated GST threshold or US rule for India', 'Check official `.gov` or regulator site'],
      ],
    },
    realWorldCase: {
      label: 'Honest Brand Compliance (ESSÉNORA Learning Case)',
      example:
        'A beauty founder learning cosmetic labeling rules never trusts unverified chat quotes about preservatives—she checks verified regulatory sources and certified lab guidance directly.',
    },
    demo: {
      title: 'Run the 60-Second Hallucination Audit',
      tools: ['Gemini/ChatGPT', 'New browser tab'],
      sampleInput: 'Prompt asking AI for 3 real government startup portals + key stats in a niche.',
      steps: [
        'Ask an AI tool for 3 specific stats and 3 specific resource URLs on a topic.',
        'Click every suggested URL in a new tab—notice how invented deep links often 404.',
        'Search each quoted statistic in quotes—strip out anything lacking a real primary source.',
      ],
      expectedOutput: 'Practical radar spotting unverified claims in under a minute.',
      aiPrompt: 'Summarize key points about [topic]. Strictly avoid inventing percentages, book quotes, or unverified URLs—mark any point needing a live official check with [VERIFY SOURCE].',
      troubleshooting: 'Remember: asking the *same* chat "Are you sure that stat is real?" does NOT count as verification—AI often apologizes and invents a second fake source! Verify outside the chat.',
    },
    activity: {
      title: 'Fact-Check One Sample Draft',
      objective: 'Build an automatic pre-publish verification filter.',
      scenario: 'Preparing a blog post or client deck.',
      actions: [
        'Generate a 200-word informational summary in AI with stats requested.',
        'Highlight every number, name, date, and URL in yellow.',
        'Verify each yellow item on an official primary website or remove unverified claims.',
      ],
      expectedOutput: 'Cleaned, 100% honest verified draft.',
      reflection: 'Did removing flashy unverified stats actually make your writing clearer and more trustworthy?',
    },
    mistakes: [
      { mistake: 'Asking the chatbot "Is that true?" and trusting its "Yes!"', why: 'Chatbots agree easily or double down on errors.', fix: 'Verify externally on primary sources or Google Search.' },
      { mistake: 'Copying unclicked URLs straight into resource lists', why: 'Dead links frustrate learners and break trust.', fix: 'Click every link yourself before publishing.' },
    ],
    takeaways: [
      'Numbers, quotes, legal rules, and exact URLs are top hallucination targets.',
      'Give AI explicit `[VERIFY SOURCE]` escape hatches inside prompts.',
      'Never verify an AI claim using the same chatbot—check the primary source directly.',
    ],
    assignment: {
      title: 'Pre-Publish Fact-Check Checklist',
      brief: 'Audit one AI-generated article or pitch deck draft, verifying or removing every risky stat, quote, and URL.',
      deliverable: 'Annotated Verification Audit Log',
      submissionChecklist: ['Every stat checked on primary source', 'Every URL clicked live', 'Zero invented quotes remaining'],
    },
    quiz: {
      mcqQuestion: 'Which AI-generated item requires mandatory external checking before appearing in a presentation or article?',
      mcqOptions: [
        'A brainstormed list of blog headline ideas',
        'Specific percentages, named studies, URLs, and legal/compliance rules',
        'Changing passive voice to active voice',
        'Formatting bullets cleanly',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Factual claims, numbers, links, and regulations must always be checked against real primary sources.',
      tfStatement: 'True or False: Asking the same AI chat "Are you completely sure this statistic is accurate?" is enough to verify a fact.',
      tfIsTrue: false,
      tfExplanation: 'Models often hallucinate plausible explanations defending errors; always check external official sources.',
      scenarioQuestion: 'AI drafts a paragraph citing a "2024 Global Women Founders Report" statistic you cannot find anywhere on Google. What do you do?',
      scenarioOptions: [
        'Remove the unverified citation cleanly and verify real public figures from a real report instead',
        'Keep it because it sounds impressive',
        'Change the year to 2026',
        'Blame the audience',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Integrity always comes first—never repeat unverified citations.',
      shortQuestion: 'What phrase can you include in prompts to reduce guessed facts?',
      shortAnswer: '"If a detail or statistic cannot be grounded in provided text, write [NEEDS VERIFICATION] instead of guessing."',
    },
    externalKeys: ['notebooklm', 'startup_india', 'google_search_docs'],
    relatedIds: ['AI01', 'AI04', 'AI13'],
  },
  AI13: {
    id: 'AI13',
    audience: 'Designers, writers, builders, marketers & business owners',
    priorKnowledge: 'Helpful after AI01 and AI12.',
    toolAlternatives: 'Official tool Privacy/Terms pages, Canva, Google Docs.',
    introMeaning:
      'Responsible AI means using artificial intelligence with clear ethics: protecting private data, recognizing hidden training biases, respecting copyright & creators, and remaining transparent where appropriate.',
    whyMatters:
      'Responsible habits protect you legally, prevent tone-deaf biased marketing campaigns, and build deep trust with discerning clients and employers.',
    realLifeScenario:
      'Using AI to polish a client campaign, screen resumes, or create illustrations without stealing artists’ living styles or leaking sensitive customer spreadsheets.',
    objectives: [
      'Protect personal, client, and financial privacy when using cloud AI tools.',
      'Spot gender, cultural, and regional bias patterns in AI-generated text or portraits.',
      'Apply ethical copyright and attribution boundaries (never mimicking living named artists).',
      'Establish a clean 5-point Responsible AI Pledge for personal or team work.',
    ],
    concepts: [
      {
        title: 'Privacy Hygiene & Opt-Out Settings',
        meaning: 'Default consumer AI chats may retain prompts for safety or model improvement unless settings are configured otherwise.',
        howItWorks: 'Check privacy settings (turn off training history if available), and adopt a blanket rule: Zero real client names, phone numbers, medical/financial IDs, or private code keys inside prompts.',
        example: 'Replacing "Meera Sharma, phone 98..." with "[Customer A]" before summarizing a support dispute.',
        terms: [
          { term: 'PII (Personally Identifiable Information)', definition: 'Names, emails, phone numbers, addresses, and IDs identifying real people.' },
          { term: 'Training Bias', definition: 'Stereotypes absorbed from historical internet data (e.g., showing only men as CEOs or narrow Western beauty ideals).' },
        ],
      },
      {
        title: 'Ethical Creative & Attribution Standards',
        meaning: 'Using AI for structure or broad style ("warm watercolor botanical") respects creators; prompting "in the exact signature style of living artist [Name]" crosses ethical boundaries.',
        howItWorks: 'Describe timeless visual principles (palette, lighting, medium) rather than cloning living creators’ livelihoods.',
        example: 'Prompting "minimal flat editorial spot illustration, cream and terracotta palette" instead of copying a contemporary illustrator’s brand.',
        terms: [
          { term: 'Algorithmic Bias Check', definition: 'Auditing outputs deliberately for fairness, representation, and respectful cultural context.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Inclusive Representation & Client Trust',
      example:
        'A marketing lead notices her AI image prompts defaulted to narrow stereotypes; adding explicit diverse Indian & global cultural cues produced visuals her real audience felt seen in.',
    },
    demo: {
      title: 'Audit Prompt Privacy & Check Bias Defaults',
      tools: ['Any AI platform privacy settings page', 'Text prompt audit'],
      sampleInput: 'Prompt containing client name + biased role stereotype.',
      steps: [
        'Inspect privacy settings in your primary AI tool (know where history/training toggles live).',
        'Take 1 sample client document and replace all PII with bracket placeholders `[Client]`, `[Amount]`.',
        'Test generating a visual or story for "a founder" and verify whether you need clearer inclusive descriptors.',
      ],
      expectedOutput: 'Anonymized prompt workflow + conscious representation check.',
      aiPrompt: 'Review this marketing draft for accidental stereotypes, exaggerated unverified claims, or non-inclusive assumptions: [paste draft].',
      troubleshooting: 'Remember: never rely on AI alone to score or auto-reject job resumes—AI hiring filters often replicate historical bias.',
    },
    activity: {
      title: 'Create Your Personal Ethics Guardrail',
      objective: 'Embed clear ethical lines before fast client deadlines hit.',
      scenario: 'Freelancing or launching an agency.',
      actions: [
        'Check your primary AI tool’s data-retention setting today.',
        'Write 3 "Never Paste" items for your desk.',
        'Write 2 "Always Check" checks before publishing AI-assisted work.',
      ],
      expectedOutput: '5-point Ethical AI Desk Card.',
      reflection: 'Why would paying clients trust a freelancer MORE when they know you enforce strict data privacy?',
    },
    mistakes: [
      { mistake: 'Pasting confidential NDAs, client spreadsheets, or student marks directly into public chats', why: 'Breaches privacy trust instantly.', fix: 'Anonymize every PII field first.' },
      { mistake: 'Letting AI make unreviewed high-stakes hiring or credit decisions', why: 'Automated bias creates unfair harm.', fix: 'Keep sensitive human judgments firmly with people.' },
    ],
    takeaways: [
      'Never paste real customer PII, passwords, or NDA files unredacted into public AI tools.',
      'Audit AI outputs consciously for cultural, gender, and stereotype bias.',
      'Respect living creators by describing visual styles broadly rather than cloning named artists.',
    ],
    assignment: {
      title: 'Personal & Team Responsible AI Charter',
      brief: 'Draft a clear 1-page Responsible AI Charter covering privacy, verification, bias checks, and client transparency.',
      deliverable: '1-page Responsible AI Charter',
      submissionChecklist: ['PII redaction rule clear', 'Verification standard stated', 'Inclusive representation check added'],
    },
    quiz: {
      mcqQuestion: 'Which prompt practice violates basic client privacy?',
      mcqOptions: [
        'Using anonymized placeholders like [Brand X] and [Amount]',
        'Pasting an unredacted client contract containing real personal addresses, phone numbers, and confidential revenue into a public chat',
        'Checking tool privacy settings',
        'Drafting generic outline headings',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Real client PII and NDA-protected details must be stripped before interacting with third-party tools.',
      tfStatement: 'True or False: Prompting "in the exact style of [living contemporary illustrator]" respects ethical creative standards.',
      tfIsTrue: false,
      tfExplanation: 'Ethical practice avoids mimicking named living artists’ signature work; describe medium, lighting, and palette instead.',
      scenarioQuestion: 'A startup founder wants AI to automatically filter out 80% of job applicants without human review. What should you advise?',
      scenarioOptions: [
        'Warn against automated rejection due to training bias—keep human reviewers reading real applications',
        'Let AI auto-reject anyone missing one buzzword',
        'Hide how applications are scored',
        'Remove human hiring completely',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Automated resume screening risks unfair bias; humans should always own candidate decisions.',
      shortQuestion: 'What does PII stand for, and why should it stay out of AI chats?',
      shortAnswer: 'Personally Identifiable Information (names, emails, phones, IDs)—keeping it out protects individuals’ privacy and client confidentiality.',
    },
    externalKeys: ['google_ai_studio', 'w3c_wai'],
    relatedIds: ['AI12', 'AI14', 'CAR12'],
  },
  AI14: {
    id: 'AI14',
    audience: 'Curious builders, aspiring PMs, career switchers & tech founders',
    priorKnowledge: 'Helpful after AI01 and AI08.',
    toolAlternatives: 'Google AI Studio, Gemini, Replit, or free cloud docs.',
    introMeaning:
      'Beyond everyday chatbots sits an exciting emerging landscape: AI Agents (systems taking multi-step tool actions), Cloud APIs (building blocks connecting AI inside apps), IoT (smart connected devices), and Spatial Computing.',
    whyMatters:
      'Knowing these terms in simple English lets you read tech industry news confidently, brainstorm modern product ideas, and speak fluently in interviews without getting lost in acronyms.',
    realLifeScenario:
      'An interviewer or founder asks: "How is an AI Agent different from a regular chatbot, and how does an API power an app?"',
    objectives: [
      'Explain AI Agents, APIs, IoT, and Spatial Tools in plain, everyday analogies.',
      'Compare a standard single-turn Chatbot vs. a multi-step AI Agent workflow.',
      'Trace how a frontend app sends a prompt safely through a backend Cloud API.',
      'Spot practical, realistic applications of emerging tech—without chasing sci-fi hype.',
    ],
    concepts: [
      {
        title: 'Chatbot vs. AI Agent vs. API',
        meaning: 'A Chatbot answers a question when prompted; an API is the secure waiter carrying orders between your app and an AI kitchen; an Agent can plan and execute multi-step tasks using tools (search, calendar, email) toward a goal.',
        howItWorks: 'App UI → Backend `/api/ask` (holds private API key safely) → Gemini API → Response returns cleanly to UI.',
        example: 'SheCodesHerWay’s website uses clean frontend cards; any live AI tool sends requests through a protected server route rather than exposing keys in browsers.',
        terms: [
          { term: 'API (Application Programming Interface)', definition: 'A structured bridge allowing two software tools to pass requests and data securely.' },
          { term: 'AI Agent', definition: 'AI equipped with goals and tools (web search, docs, APIs) able to perform multi-step tasks with checkpoints.' },
        ],
      },
      {
        title: 'IoT & Spatial Tools Explained Simply',
        meaning: 'IoT puts internet sensors inside everyday objects (smart thermostats, package cold-chain trackers); Spatial tools blend digital 3D layers into physical environments (AR room previews).',
        howItWorks: 'Think practical business value first: e.g., QR-linked companion skincare instructions or AR "see this candle jar on your desk" previews.',
        example: 'Simple QR packaging linking buyers to digital guides beats expensive gimmicky headsets.',
        terms: [
          { term: 'IoT (Internet of Things)', definition: 'Physical devices equipped with sensors exchanging data over networks.' },
        ],
      },
    ],
    table: {
      headers: ['Technology', 'Plain-English Analogy', 'Practical Realistic Use Case'],
      rows: [
        ['Cloud API', 'Secure kitchen waiter', 'App sending form data safely to Gemini'],
        ['AI Agent', 'Assistant executing multi-step errands', 'Researching competitors → drafting sheet → flagging gaps'],
        ['IoT Sensor', 'Smart thermometer sending alerts', 'Tracking temperature in fragile shipping'],
        ['Spatial / AR', 'Virtual furniture preview', 'Previewing size/look on a desk via phone camera'],
      ],
    },
    realWorldCase: {
      label: 'Understanding Product Architecture Without Fear',
      example:
        'A non-technical founder who learns what an API does stops overpaying agencies because she understands why a simple prototype needs 1 backend route and 1 database.',
    },
    demo: {
      title: 'Trace a Real App Request Flow + Test Google AI Studio',
      tools: ['Google AI Studio (aistudio.google.com)', 'Paper/pen'],
      sampleInput: 'Simple AI Pitch Polisher app.',
      steps: [
        'Open Google AI Studio and inspect how a system prompt + user input generate a structured JSON or text output.',
        'Draw 3 boxes on paper: Browser UI → Protected Server `/api/*` → Gemini API.',
        'Label clearly where the secret API key lives (Box 2 only—NEVER Box 1!).',
      ],
      expectedOutput: 'Clear mental diagram of how modern AI apps connect securely.',
      aiPrompt: 'Explain the difference between a Chatbot, an Automation (Zapier), and an AI Agent using a small bakery example in 150 plain words.',
      troubleshooting: 'Don’t confuse jargon density with difficulty—behind every fancy acronym sits a simple human workflow (Input → Secure Bridge → Tool → Result).',
    },
    activity: {
      title: 'Jargon-Buster Dictionary',
      objective: 'Explain 4 modern tech buzzwords smoothly to a friend.',
      scenario: 'Coffee chat or product interview.',
      actions: [
        'Write 1-sentence plain-English definitions (no buzzwords inside definitions!) for API, AI Agent, Cloud Database, and Spatial UI.',
        'Explain one out loud to a friend or mirror.',
      ],
      expectedOutput: '4 clear beginner-friendly definitions.',
      reflection: 'Which term sounded terrifying last week that feels straightforward today?',
    },
    mistakes: [
      { mistake: 'Chasing flashy tech ("Let’s add blockchain & AR!") with zero user problem', why: 'Complex tech without user need wastes time and budget.', fix: 'Start with real user pain first; pick the simplest tool that solves it.' },
      { mistake: 'Thinking you must write C++ to use AI APIs', why: 'Modern AI builders wire clean API routes visually.', fix: 'Understand the flow clearly even when AI writes the boilerplate.' },
    ],
    takeaways: [
      'APIs are secure bridges letting apps talk to AI and databases cleanly.',
      'AI Agents chain multi-step tool actions—keep human approval checkpoints on high-stakes moves.',
      'Real user problem always determines technology choice, never hype.',
    ],
    assignment: {
      title: 'Emerging Tech Architecture Explainer Sheet',
      brief: 'Draw/write a 1-page explainer mapping how a user’s click flows through UI → Server API → AI Model → Database.',
      deliverable: '1-page Architecture & Term Explainer',
      submissionChecklist: ['4 core terms defined simply', 'Private key placement marked server-side', '1 realistic startup use case included'],
    },
    quiz: {
      mcqQuestion: 'In a modern web app using Gemini AI, where must the secret API key live?',
      mcqOptions: [
        'Inside public browser frontend buttons',
        'Securely inside server-side environment variables accessed only via backend routes',
        'Printed in the website footer',
        'Shared on social media',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Server-side storage keeps private API keys hidden from public browser inspection.',
      tfStatement: 'True or False: An AI Agent differs from a simple Q&A chatbot because it can plan and take multi-step actions using tools toward a goal.',
      tfIsTrue: true,
      tfExplanation: 'Tool-use and multi-step planning define agentic systems.',
      scenarioQuestion: 'A small candle startup asks whether they need a $50,000 custom VR headset app at launch. What makes practical sense?',
      scenarioOptions: [
        'Skip VR hype—use clean mobile product photos, clear scent notes, and simple QR care guides first',
        'Borrow $50k immediately for VR',
        'Delay launch 3 years waiting for spatial specs',
        'Abandon online sales',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Match technology complexity strictly to real customer value.',
      shortQuestion: 'Explain what an API does in one everyday sentence.',
      shortAnswer: 'An API acts like a secure waiter carrying requests from an app’s interface to another service or database and bringing the formatted answer back.',
    },
    externalKeys: ['google_ai_studio', 'firebase', 'mdn'],
    relatedIds: ['AI15', 'TECH01', 'TECH10'],
  },
  AI15: {
    id: 'AI15',
    audience: 'Aspiring women founders, indie hackers, freelancers & product thinkers',
    priorKnowledge: 'Helpful after AI03, AI07, and AI14.',
    toolAlternatives: 'Google Trends (free), Notion/Docs, Google AI Studio.',
    introMeaning:
      'AI micro-products are small, sharply focused software utilities or workflows solving one nagging repetitive problem for a specific audience (like a freelance proposal auditor or wedding budget splitter)—built fast without bloated complexity.',
    whyMatters:
      'You don’t need millions in VC funding or a 20-person team to build a helpful AI product. Women who understand niche real-life frictions spot micro-product opportunities big tech overlooks.',
    realLifeScenario:
      'Noticing fellow teachers, bakers, or HR coordinators waste 3 hours weekly formatting one specific annoying spreadsheet or brief.',
    objectives: [
      'Spot "Small-Pain, High-Frequency" niche opportunities in real workflows.',
      'Compare bloated "AI for Everything" clones vs. sharp Micro-Utility ideas.',
      'Validate demand signals using Google Trends and quick peer checks before coding.',
      'Draft a crisp 1-page AI Business Opportunity Report.',
    ],
    concepts: [
      {
        title: 'Why Niche Micro-Tools Beat Generic Chatbot Wrappers',
        meaning: 'Nobody needs another blank chat screen; people gladly use or pay for a 3-field utility built specifically around their exact job.',
        howItWorks: 'Look for: Specific Person + Painful Weekly Input + Messy Manual Steps + Desired Crisp Output.',
        example: '"Home Bakery Cost-Per-Cake Pricing & Invoice Sheet Generator" beats "General AI Assistant for Food."',
        terms: [
          { term: 'Micro-Product', definition: 'A lightweight single-purpose digital tool solving one concrete problem cleanly.' },
          { term: 'Wrapper Trap', definition: 'Copying a generic chat box without domain workflow structure or real user value.' },
        ],
      },
      {
        title: 'Zero-Cost Demand Checking Before Building',
        meaning: 'Always verify people actively struggle with the problem and search for fixes before spending weekends building.',
        howItWorks: 'Compare topic trends on Google Trends → Read real community questions/complaints → Ask 5 target users if they’d try a clickable demo.',
        example: 'Checking search patterns for "ATS resume checker India" or "candle burn test sheet".',
        terms: [
          { term: 'Willingness-to-Try Signal', definition: 'Users giving email, time, or detailed feedback—stronger than polite "cool idea!" compliments.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Niche Idea From Real Frustration',
      example:
        'Connected directly to the AI Business Builder deliverable: mapping a specific audience’s weekly paperwork headache into a structured 3-field Google AI Studio micro-app.',
    },
    demo: {
      title: 'Generate & Score 3 AI Micro-Product Concepts',
      tools: ['Google Trends (trends.google.com)', 'Gemini', 'Google Docs'],
      sampleInput: 'Target group: First-time boutique Instagram sellers OR college placement coordinators.',
      steps: [
        'List 3 irritating repetitive chores your chosen group complains about weekly.',
        'Search related keyword momentum in Google Trends across regions/12 months.',
        'Score each concept 1–5 on: Frequency, Urgency, Simplicity to Build, Ease of Reaching Buyers.',
      ],
      expectedOutput: '1 top-scored AI Business Opportunity Report ready for validation.',
      aiPrompt: 'Suggest 5 laser-focused AI micro-product ideas specifically helping [niche audience] save 2+ hours weekly—exclude generic chatbots. Specify Exact User, Input Data, Output Artifact, and Potential Revenue.',
      troubleshooting: 'If you can’t name 5 real living humans who experience the problem this week, pick a closer problem you actually witness firsthand.',
    },
    activity: {
      title: 'One-Page Business Opportunity Report',
      objective: 'Complete Deliverable #1 of the AI Business Builder path.',
      scenario: 'Evaluating a real startup micro-idea.',
      actions: [
        'Pick 1 specific community you understand deeply.',
        'Check 2 related search terms in Google Trends.',
        'Write a crisp 1-page Opportunity Brief (Audience · Problem · Current Ugly Workaround · Proposed Micro-Tool).',
      ],
      expectedOutput: '1-page Business Opportunity Report.',
      reflection: 'Why did knowing the customer’s "Current Ugly Workaround" clarify your tool design immediately?',
    },
    mistakes: [
      { mistake: 'Building another generic "Write me anything AI chat"', why: 'Free major platforms already beat generic clones.', fix: 'Solve one specific workflow with tailored inputs and formats.' },
      { mistake: 'Skipping real user checks because friends said "Sounds cool!"', why: 'Polite friends rarely predict paying usage.', fix: 'Observe current workarounds first.' },
    ],
    takeaways: [
      'Specific audience + repetitive ugly spreadsheet/writing chore = ideal AI micro-product.',
      'Structured guided forms beat open blank chat boxes for non-technical users.',
      'Check Google Trends and real workarounds before writing your first prototype prompt.',
    ],
    assignment: {
      title: 'Business Opportunity Report (AI Business Builder #1)',
      brief: 'Submit a structured 1-page opportunity report detailing audience, ugly workaround, Google Trends signal, and micro-product concept.',
      deliverable: '1-page Business Opportunity Report',
      submissionChecklist: ['Specific niche named', 'Current manual workaround documented', 'Structured micro-tool outcome defined'],
    },
    quiz: {
      mcqQuestion: 'Which AI startup idea is strongest for a solo builder?',
      mcqOptions: [
        'Building a general search engine to beat Google tomorrow',
        'A guided 3-field calculator/generator automating client quote breakdowns for freelance event planners',
        'Another blank generic chatbot clone',
        'An app nobody understands for 45 minutes',
      ],
      mcqCorrectIndex: 1,
      mcqExplanation: 'Niche workflow tools deliver immediate, unmistakable value and avoid competing head-on with giant generic chats.',
      tfStatement: 'True or False: Seeing people cobble together messy spreadsheets, sticky notes, and WhatsApp reminders is a good clue that a focused micro-tool could help.',
      tfIsTrue: true,
      tfExplanation: 'Messy manual workarounds prove genuine recurring pain.',
      scenarioQuestion: 'Priya wants to launch an AI startup for "everyone in the world" with 18 features on day one. What advice helps most?',
      scenarioOptions: [
        'Narrow down to ONE urgent user persona and ONE specific weekly headache for MVP v1',
        'Add 12 more unrelated features',
        'Spend 2 years hiding it from users',
        'Skip customer validation completely',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'Focus makes prototypes buildable, testable, and understandable.',
      shortQuestion: 'How does Google Trends support preliminary business research?',
      shortAnswer: 'It shows whether public search interest around a topic or problem is rising, seasonal, or regional across real geographies.',
    },
    externalKeys: ['google_trends', 'google_ai_studio', 'startup_india'],
    relatedIds: ['AI16', 'ENT02', 'TECH01'],
  },
  AI16: {
    id: 'AI16',
    audience: 'Graduating Dept 02 learners ready to showcase a working AI tool or workflow',
    priorKnowledge: 'Combines skills from AI01–AI15.',
    toolAlternatives: 'Google AI Studio, Gemini Gems, Zapier/Make, or Notion.',
    introMeaning:
      'Your Department 02 Capstone proves mastery through building, verifying, and presenting ONE genuinely useful AI workflow or live micro-tool—turning learning into visible portfolio proof.',
    whyMatters:
      'Employers, freelance clients, and startup programs don’t hire based on course certificates alone—they light up when you share a 2-minute live demo solving a real problem safely.',
    realLifeScenario:
      'Presenting a working AI workflow or prototype in a job interview, freelance pitch, or cohort demo.',
    objectives: [
      'Select and scope 1 practical workflow or micro-tool solvable within 60–75 minutes.',
      'Build using verified prompting, clear UX/outputs, and hallucination/privacy safeguards.',
      'Test across 3 realistic scenarios and log observed edge fixes.',
      'Package a crisp 2-minute Loom/written case summary ready for your portfolio.',
    ],
    concepts: [
      {
        title: 'Two Valid Capstone Paths (Workflow or Prototype)',
        meaning: 'Whether you are non-technical or an aspiring builder, your Capstone creates tangible utility.',
        howItWorks: 'Path A (No-Code Workflow): A tested Custom Assistant + NotebookLM/Automation playbook saving 3 hrs/week. Path B (Micro-Tool Prototype): A clean guided app built in Google AI Studio.',
        example: 'Building an "ATS Keyword Matcher & Honest Bullet Polisher" inside AI Studio or a complete "Boutique FAQ + Order Ops Suite".',
        terms: [
          { term: 'Demo Case Study', definition: 'A short 4-part writeup: Problem → How Tool Works → Live Test Output → Safeguards Built In.' },
        ],
      },
      {
        title: 'Pre-Showcase Safety & Reliability Check',
        meaning: 'Before calling a tool finished, test messy inputs, verify factual boundaries, and confirm privacy hygiene.',
        howItWorks: 'Run the 3-Input Stress Test: 1) Ideal neat input, 2) Messy rushed input, 3) Out-of-scope/empty input.',
        example: 'Verifying your tool politely asks for missing inputs instead of crashing or hallucinating.',
        terms: [
          { term: 'Edge Stress Test', definition: 'Deliberately testing weird or incomplete inputs before sharing a tool publicly.' },
        ],
      },
    ],
    realWorldCase: {
      label: 'Portfolio Asset Over Static Certificate',
      example:
        'Graduates linking a 2-minute walkthrough demo of their Capstone inside LinkedIn’s Featured section immediately stand out as practical AI problem-solvers.',
    },
    demo: {
      title: 'Assemble & Stress-Test Your Capstone Deliverable',
      tools: ['Google AI Studio OR Gemini Gem + Docs', 'Loom (optional 2-min video)'],
      sampleInput: 'Your chosen problem brief from AI15.',
      steps: [
        'Build v1 cleanly keeping instructions focused on 1 user pain point.',
        'Run 3 tests (ideal input, messy input, incomplete input) and refine instructions where it slipped.',
        'Write a crisp 1-page Capstone Card: Problem, Target User, How It Works, Ethics/Accuracy Guardrails, Next Step.',
      ],
      expectedOutput: 'Working tested AI workflow or micro-tool + 1-page portfolio showcase card.',
      aiPrompt: 'Act as a senior product reviewer. Here is my AI Capstone brief and sample test output: [paste]. Point out 2 edge cases that could confuse first-time users and suggest 1 UX or guardrail fix.',
      troubleshooting: 'Scope creep is the #1 capstone killer—if building feels overwhelming, strip away extra features until ONE workflow works beautifully.',
    },
    activity: {
      title: 'The 3-Input Stress Test',
      objective: 'Verify your tool handles real-world messiness gracefully.',
      scenario: 'Testing before presenting.',
      actions: [
        'Test 1 clean expected input.',
        'Test 1 sloppy input full of typos/missing info.',
        'Log what adjusted in your prompt or UI to make test #2 succeed cleanly.',
      ],
      expectedOutput: 'Passed 3-Input Test Log.',
      reflection: 'What real bug or weird output did Test #2 catch that clean Test #1 missed?',
    },
    mistakes: [
      { mistake: 'Demoing something you only tested once on ideal dummy text', why: 'Live testers always type messy surprises.', fix: 'Stress-test incomplete inputs beforehand.' },
      { mistake: 'Never documenting how the tool handles accuracy or privacy', why: 'Responsible guardrails separate amateurs from professionals.', fix: 'State your verification and privacy rules explicitly.' },
    ],
    takeaways: [
      'A working, tested small tool beats an ambitious half-broken idea every time.',
      'Stress-test messy inputs before calling your workflow finished.',
      'Document Problem + Solution + Guardrails into a clean 1-page portfolio showcase.',
    ],
    assignment: {
      title: 'Dept 02 Capstone: Live AI Workflow or Micro-Tool Showcase',
      brief: 'Submit your live prototype or custom assistant workflow + 3-test verification log + 1-page showcase summary.',
      deliverable: 'Tested Workflow/Prototype + 1-Page Showcase Summary',
      submissionChecklist: ['Solves 1 clear real problem', '3 stress tests logged', 'Accuracy & privacy guardrails documented'],
    },
    quiz: {
      mcqQuestion: 'Why is testing your AI tool with a sloppy, incomplete input mandatory before presenting?',
      mcqOptions: [
        'Because real users frequently provide imperfect, messy inputs and your tool needs clear fallbacks',
        'To intentionally break your computer',
        'Only ideal inputs happen in real life',
        'To avoid fixing anything',
      ],
      mcqCorrectIndex: 0,
      mcqExplanation: 'Real-world users type typos and skip fields; edge testing ensures resilient behavior.',
      tfStatement: 'True or False: Showing a tested 1-page case study and short live walkthrough demonstrates stronger AI capability than listing vague buzzwords on a CV.',
      tfIsTrue: true,
      tfExplanation: 'Concrete demos prove practical execution immediately.',
      scenarioQuestion: 'Two hours before showcase, your capstone has 4 half-built screens with broken buttons. What should you do?',
      scenarioOptions: [
        'Trim scope down to the single working end-to-end flow and polish it cleanly',
        'Keep adding 3 more unfinished tabs',
        'Cancel presenting permanently',
        'Hide the demo and read slides silently',
      ],
      scenarioCorrectIndex: 0,
      scenarioExplanation: 'One solid working flow always outperforms four broken tabs.',
      shortQuestion: 'What 4 sections belong in a strong portfolio showcase summary for your AI Capstone?',
      shortAnswer: 'User Problem, How the Workflow/Tool Works, Sample Input & Verified Output, and Privacy/Accuracy Guardrails.',
    },
    externalKeys: ['google_ai_studio', 'gemini', 'loom'],
    relatedIds: ['AI15', 'TECH01', 'TECH03'],
  },
};
