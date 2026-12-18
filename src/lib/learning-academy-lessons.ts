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
  DL01: {
    tutorialId: 'DL01',
    isFullCourse: true,
    overviewSummary:
      'A gentle, jargon-free introduction to how computers work, designed specifically for women taking their very first confident steps into the digital world.',
    targetAudience: 'Absolute Beginners, Returning Learners & Aspiring Professionals',
    prerequisites: [
      'No prior technical or computer experience required.',
      'Access to a desktop computer, laptop, or tablet to practice along.',
    ],
    learningObjectives: [
      'Identify the core parts of a computer (hardware vs. software) in plain language.',
      'Power on, navigate the desktop, and safely shut down or restart a computer.',
      'Use a mouse/trackpad, keyboard shortcuts, and menus confidently.',
      'Understand files, folders, and safe internet habits for everyday life and work.',
    ],
    introduction: [
      'Many capable women hesitate around computers only because nobody ever explained the basics calmly without assuming prior knowledge. You do not need to be a "tech person" to master a computer—just like driving a car, you only need to understand the essential controls and practice safely.',
      'Whether you want to apply for office roles, study online, start a small business, or help your family digitally, computer fundamentals are your gateway to independence.',
    ],
    modules: [
      {
        moduleNumber: 1,
        title: 'What Is a Computer? (Hardware & Software Explained)',
        concept:
          'A computer is an electronic tool that takes your instructions (input), thinks about them (processing), shows you results (output), and remembers them for later (storage). Everything in a computer falls into two friendly groups: Hardware and Software.',
        terminology: [
          { term: 'Hardware', definition: 'The physical parts you can touch—screen (monitor), keyboard, mouse, and internal processor.' },
          { term: 'Software', definition: 'The programs and apps inside the computer that tell the hardware what to do (like a browser or word processor).' },
          { term: 'Operating System (OS)', definition: 'The main manager program (such as Windows or macOS) that runs everything when you turn the computer on.' },
        ],
        steps: [
          'Look at your workstation and point out the screen (output), keyboard and mouse (input), and main body/laptop base (processing & storage).',
          'Think of hardware as a kitchen stove and pots, while software is the recipe book telling you what to cook.',
          'Check which Operating System your device runs by looking at the bottom-left Windows icon or top-left Apple icon.',
        ],
        example:
          'When you type a letter in Google Docs, your keyboard (hardware) sends letters to the Google Docs app (software), which displays them on your screen (hardware).',
        commonMistake:
          'Thinking you can "break" a computer just by clicking the wrong menu. Almost every menu action can be undone or closed safely.',
        tip: 'Keep a small notebook beside your computer for your first week to jot down new terms and shortcuts.',
      },
      {
        moduleNumber: 2,
        title: 'Mastering the Mouse, Trackpad & Keyboard',
        concept:
          'The mouse (or laptop trackpad) and keyboard are your primary hands inside the digital workspace. Knowing a few core gestures makes every task twice as fast.',
        terminology: [
          { term: 'Left-Click / Single Tap', definition: 'Selects an item, presses a button, or places your typing cursor.' },
          { term: 'Double-Click', definition: 'Pressing the left button twice quickly to open a folder or application.' },
          { term: 'Right-Click', definition: 'Opens a helpful options menu (Rename, Copy, Delete) for whatever your cursor is pointing at.' },
        ],
        steps: [
          'Practice moving the cursor smoothly across the screen and resting it over desktop icons to see tooltips.',
          'Single-click an icon to highlight it; double-click to open it; click the top-right "X" to close the window.',
          'Practice these three essential keyboard shortcuts: Ctrl+C (Copy), Ctrl+V (Paste), and Ctrl+Z (Undo your last mistake).',
        ],
        tableData: {
          headers: ['Shortcut (Windows / Mac)', 'What It Does', 'When You Use It'],
          rows: [
            ['Ctrl+C / Cmd+C', 'Copies selected text or file', 'Duplicating info without retyping'],
            ['Ctrl+V / Cmd+V', 'Pastes what you copied', 'Inserting text into an email or doc'],
            ['Ctrl+Z / Cmd+Z', 'Undoes your last action', 'Fixing an accidental deletion instantly'],
            ['Ctrl+S / Cmd+S', 'Saves your current work', 'Protecting documents before closing'],
          ],
        },
        commonMistake:
          'Holding down the Shift key continuously instead of tapping it once with a letter, or forgetting to click inside a text box before typing.',
        tip: 'Ctrl+Z (Undo) is your safety net—if text disappears accidentally, press Ctrl+Z right away!',
      },
      {
        moduleNumber: 3,
        title: 'Desktop, Windows & Organising Files and Folders',
        concept:
          'Just like a physical office desk holds drawers and labeled folders, your computer uses a Desktop, Drives, and Folders so nothing gets lost.',
        terminology: [
          { term: 'Desktop', definition: 'The main home screen you see after turning on your computer.' },
          { term: 'File', definition: 'A single item of work—such as a resume document, a photo, or a spreadsheet.' },
          { term: 'Folder', definition: 'A digital container used to group related files neatly together.' },
        ],
        steps: [
          'Right-click an empty area on your Desktop or inside Documents, choose "New" → "Folder", and name it "SheCodesHerWay Practice".',
          'Open a text editor or Notepad, write 3 lines introducing yourself, and save the file inside that folder as "My_Introduction.txt".',
          'Practice closing the file, reopening your folder, and finding your saved document right where you left it.',
        ],
        example:
          'Create main folders named "Career", "Learning", and "Personal" inside Documents instead of leaving 50 unnamed files scattered on the Desktop.',
        commonMistake:
          'Saving documents to the temporary "Downloads" folder and being unable to locate them weeks later.',
        tip: 'Give files clear names with dates or topics, like "Resume_2026.pdf" instead of "Document(4).pdf".',
      },
      {
        moduleNumber: 4,
        title: 'Safe Browsing, Passwords & Digital Confidence',
        concept:
          'Using the internet opens up learning, jobs, and banking—and following a few simple safety habits keeps you protected everywhere online.',
        steps: [
          'Look for the padlock icon and "https://" in the browser address bar before entering personal details.',
          'Create strong passphrases (3–4 memorable words combined with numbers/symbols) and never share One-Time Passwords (OTPs).',
          'Shut down your computer properly from the Start / Apple menu rather than pulling the power plug.',
        ],
        commonMistake:
          'Using the same simple password everywhere or clicking urgent "You won a prize!" links in unsolicited messages.',
        tip: 'Pause for 5 seconds before clicking any unexpected link asking for money or login details.',
      },
    ],
    practicalDemonstration: {
      title: 'Create Your First Organised Workspace & Digital Intro',
      toolsRequired: ['Any Windows, Mac, or Chromebook computer', 'Built-in Notepad / TextEdit / Google Docs'],
      steps: [
        'Create a folder inside Documents named "My_Learning_Journey".',
        'Inside it, create two subfolders: "Notes" and "Projects".',
        'Open Notepad or Google Docs and type your name, 1 skill you want to learn, and today’s date.',
        'Save the file as "Day1_Goal" inside the "Notes" folder, close it, and reopen it to verify.',
      ],
      expectedOutput: 'A tidy folder structure containing your saved personal goal file that you can locate in under 5 seconds.',
    },
    practicalExercise: {
      title: 'Desktop & File Cleanup Activity',
      instructions: [
        'Open your Downloads or Documents folder and identify 5 existing files.',
        'Create 2 themed folders (e.g., "Certificates" and "Practice") and move the files into them.',
        'Practice renaming one file clearly without changing its extension (e.g., keep ".pdf" or ".docx").',
      ],
      deliverables: ['Screenshot or checklist confirmation of your 2 organised folders', 'One saved short note using Ctrl+C and Ctrl+V'],
    },
    miniProject: {
      title: 'Personal Digital Starter Kit',
      objective: 'Set up a clean digital workstation ready for job applications or online courses.',
      steps: [
        'Create a master folder called "2026_Career_Hub" with subfolders: Resumes, Courses, Ideas, Budget.',
        'Write a 1-paragraph learning pledge in a document and save it inside Courses.',
        'Bookmark the SheCodesHerWay Learning Academy in your web browser for 1-click access.',
      ],
      deliverables: ['Structured 4-subfolder workspace', 'Saved learning pledge document', 'Browser bookmark ready'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: 'dl01-q1',
          question: 'Which of the following is an example of Software rather than Hardware?',
          options: ['A computer keyboard', 'A web browser like Chrome', 'A monitor screen', 'A USB mouse'],
          correctIndex: 1,
          explanation: 'Software refers to programs and applications like a web browser, whereas keyboards, monitors, and mice are physical hardware.',
        },
        {
          id: 'dl01-q2',
          question: 'Which keyboard shortcut immediately undoes an accidental deletion while typing?',
          options: ['Ctrl + C (or Cmd + C)', 'Ctrl + P (or Cmd + P)', 'Ctrl + Z (or Cmd + Z)', 'Ctrl + X (or Cmd + X)'],
          correctIndex: 2,
          explanation: 'Ctrl+Z (Windows) or Cmd+Z (Mac) is the universal Undo shortcut.',
        },
        {
          id: 'dl01-q3',
          question: 'What is the main purpose of a Folder on your computer?',
          options: ['To speed up your Wi-Fi', 'To group and organise related files neatly', 'To clean the monitor screen', 'To turn off the computer'],
          correctIndex: 1,
          explanation: 'Folders act as digital containers that keep documents, images, and projects organized and easy to find.',
        },
        {
          id: 'dl01-q4',
          question: 'Before entering personal information on a website, what should you check in the address bar?',
          options: ['That the page has bright animations', 'That the address starts with https:// and shows a security icon', 'That the tab is maximized', 'That the font is bold'],
          correctIndex: 1,
          explanation: 'HTTPS indicates encrypted communication between your browser and the website.',
        },
        {
          id: 'dl01-q5',
          question: 'What happens when you Right-Click on a file icon?',
          options: ['It permanently deletes the file', 'It shuts down the monitor', 'It opens a helpful options menu (Rename, Copy, Properties)', 'It prints the file immediately'],
          correctIndex: 2,
          explanation: 'Right-clicking reveals a context menu of safe actions you can perform on that item.',
        },
      ],
      shortAnswers: [
        {
          question: 'Explain the difference between Hardware and Software in your own words.',
          sampleAnswer: 'Hardware is the physical equipment you can touch (like the laptop, mouse, and screen), while software consists of the apps and programs running inside it (like a browser or word processor).',
        },
        {
          question: 'Why is naming files clearly important for careers and small businesses?',
          sampleAnswer: 'Clear file names (such as "Prerana_Resume_2026.pdf") help you and employers quickly identify the right version without confusion.',
        },
      ],
    },
    resources: [
      { title: 'Computer Shortcuts Quick-Reference Card', type: 'Printable Sheet', description: 'Essential Windows & Mac keyboard shortcuts for daily work.', availableNow: true },
      { title: 'Digital Workspace Folder Blueprint', type: 'Checklist', description: 'Recommended folder tree for study, career, and business files.', availableNow: true },
    ],
    furtherLearningIds: ['DL04', 'DL06', 'DL07', 'AI01', 'CAREER03'],
    completionChecklist: [
      'I can explain Hardware, Software, and Operating Systems simply.',
      'I can left-click, double-click, right-click, and use Copy/Paste/Undo.',
      'I created an organised folder and saved my first file inside it.',
      'I know how to spot secure HTTPS sites and protect my passwords.',
    ],
  },

  CAREER03: {
    tutorialId: 'CAREER03',
    isFullCourse: true,
    overviewSummary:
      'Learn how to structure, write, and tailor a clear, ATS-friendly professional resume that highlights your education, skills, projects, and transferable strengths.',
    targetAudience: 'Students, Freshers, Job Seekers & Career Returners',
    prerequisites: [
      'Basic word-processing skills (Google Docs, Microsoft Word, or Canva).',
      'A list of your education, past roles, volunteer work, or class projects.',
    ],
    learningObjectives: [
      'Understand the purpose of a resume and how Applicant Tracking Systems (ATS) read it.',
      'Identify the 7 essential sections of a modern resume.',
      'Write a focused, compelling professional summary tailored to a role.',
      'Present education, experience, and practical projects with measurable impact.',
      'Tailor your resume to specific job descriptions honestly and accurately.',
    ],
    introduction: [
      'A resume is a professional document that summarises your education, skills, experience, achievements and relevant projects. It helps employers quickly understand whether your background matches a particular role.',
      'You do not need 10 years of corporate history to have a strong resume. Projects, volunteering, coursework, freelance work, and caregiving coordination all build real, relevant strengths when presented clearly.',
    ],
    modules: [
      {
        moduleNumber: 1,
        title: 'Understanding a Resume',
        concept:
          'Recruiters often spend just 6–10 seconds on an initial resume scan, and many companies use Applicant Tracking Systems (ATS) to filter applications before a human reads them.',
        terminology: [
          { term: 'ATS (Applicant Tracking System)', definition: 'Software used by employers to scan, parse, and rank resumes based on job keywords and clean formatting.' },
          { term: 'Tailoring', definition: 'Adjusting your summary, skills, and bullet order to align directly with a specific job posting.' },
        ],
        steps: [
          'Keep your layout clean and easy to read—single-column or simple two-zone hierarchy without complex tables or text embedded inside images.',
          'Ensure every detail is accurate, honest, and easy to verify.',
          'Target 1 page for students/early-career applicants, or up to 2 pages for extensive experience.',
        ],
        commonMistake:
          'Using heavy graphic templates with tiny text boxes or skill-percentage bars ("Python 80%") that ATS scanners cannot parse accurately.',
        tip: 'Export your finished resume as a clean, text-selectable PDF named "FirstName_LastName_Resume.pdf".',
      },
      {
        moduleNumber: 2,
        title: 'Essential Resume Sections',
        concept:
          'Every effective resume follows a predictable, logical structure so hiring managers immediately find what they need.',
        steps: [
          'Place Contact Details cleanly at the very top: Full Name, Professional Email, Phone Number, City/Country, and LinkedIn or Portfolio URL.',
          'Follow with a 2–3 sentence Professional Summary, then Skills, Experience/Internships, Projects, Education, and Certifications.',
        ],
        tableData: {
          headers: ['Section', 'What to include'],
          rows: [
            ['Contact details', 'Name, email, phone, LinkedIn'],
            ['Professional summary', 'Your profile and career direction'],
            ['Skills', 'Relevant technical and professional skills'],
            ['Experience', 'Employment and responsibilities'],
            ['Education', 'Qualifications and institutions'],
            ['Projects', 'Practical work and achievements'],
            ['Certifications', 'Relevant courses and credentials'],
          ],
        },
        commonMistake:
          'Including sensitive personal details such as home street address, marital status, or ID numbers—these are unnecessary and pose privacy risks.',
        tip: 'If you are a student or returning after a break, place your Skills and Practical Projects right under your Summary so strengths shine first.',
      },
      {
        moduleNumber: 3,
        title: 'Writing a Professional Summary',
        concept:
          'A professional summary should briefly explain your background, core strengths, and the career direction you are targeting—in 2 to 3 crisp sentences.',
        steps: [
          'Sentence 1: Who you are + core focus area (e.g., "Motivated aspiring data analyst...").',
          'Sentence 2: Your top 2–3 relevant tools or strengths.',
          'Sentence 3: What value you want to bring to the team or role.',
        ],
        example:
          '"Motivated aspiring data analyst with foundational knowledge of Python, SQL and data visualisation. Interested in using analytical skills to solve business problems and develop data-driven insights."',
        commonMistake:
          'Writing vague clichés like "Hardworking team player seeking a challenging position to utilize my skills" without mentioning specific skills or target role.',
        tip: 'Mirror 2–3 exact keywords from the job description naturally inside your summary.',
      },
      {
        moduleNumber: 4,
        title: 'Showcasing Action-Driven Bullet Points & Projects',
        concept:
          'Instead of listing passive duties ("Responsible for social media"), begin every bullet with a strong action verb and show what you created, improved, or solved.',
        steps: [
          'Use the Action + Task + Outcome formula: "Created 12 Canva social templates that increased weekly community post consistency."',
          'Include 2–3 practical projects (personal website, market research report, class project) if you have limited formal work history.',
        ],
        example:
          'Weak: "Helped with customer emails." → Strong: "Managed 30+ weekly customer inquiries with clear, empathetic responses and reduced resolution wait time."',
        commonMistake:
          'Listing generic job duties copied from an old job ad instead of showing your own specific contributions.',
        tip: 'Numbers make bullets memorable—even small real numbers like "organised a 25-person workshop" stand out.',
      },
    ],
    practicalDemonstration: {
      title: 'Step-by-Step Resume Makeover Using Google Docs',
      toolsRequired: ['Google Docs or Microsoft Word', 'One real target job description'],
      steps: [
        'Open a clean blank document with 0.7-inch margins and one readable sans-serif or serif font (e.g., PT Sans, Calibri, or Georgia).',
        'Add your Name in 18–20pt Bold and Contact Line in 10pt below it.',
        'Draft your 3-line Professional Summary tailored to the target job posting.',
        'Add Skills grouped clearly (e.g., Technical Tools | Communication & Leadership).',
        'Write 2–3 action-verb bullets for your most recent experience or project, then export via File → Download → PDF Document.',
      ],
      expectedOutput: 'A crisp, single-page ATS-ready PDF resume tailored to a real opportunity.',
    },
    practicalExercise: {
      title: 'Create Your 1-to-2 Page Resume Draft',
      instructions: [
        'Select one real job description you would love to apply for.',
        'Highlight 5 key skills mentioned in that job ad.',
        'Draft all 7 essential resume sections ensuring those 5 skills appear honestly in your summary, skills list, or project bullets.',
      ],
      deliverables: [
        'Editable resume document',
        'PDF version',
        'LinkedIn profile URL',
        'One target job description',
      ],
    },
    miniProject: {
      title: 'Job-Specific Resume Audit & Match Review',
      objective: 'Create a job-specific resume and review it against the requirements of a real job description.',
      steps: [
        'Place your resume side-by-side with your chosen job description.',
        'Score yourself on: Contact clarity, Tailored summary, Keyword alignment, Action verbs, and Zero typos.',
        'Ask a peer or mentor in the SheCodesHerWay community to do a 3-minute scan and name your top 2 strengths.',
      ],
      deliverables: ['Final tailored PDF resume', 'Completed 5-point self-review checklist'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: 'career03-q1',
          question: 'What is the main purpose of a resume?',
          options: [
            'To list every hobby from childhood',
            'To summarise your relevant education, skills, experience, and projects so employers can evaluate role fit',
            'To replace an interview completely',
            'To share private family records',
          ],
          correctIndex: 1,
          explanation: 'A resume concisely communicates your qualifications, relevant skills, and practical work to show why you fit the target role.',
        },
        {
          id: 'career03-q2',
          question: 'What does ATS stand for in hiring?',
          options: [
            'Automated Typing Standard',
            'Applicant Tracking System',
            'Academic Training Score',
            'Annual Talent Survey',
          ],
          correctIndex: 1,
          explanation: 'ATS stands for Applicant Tracking System, the software employers use to collect, scan, and organize job applications.',
        },
        {
          id: 'career03-q3',
          question: 'Why should a resume be tailored to a specific job description?',
          options: [
            'To make the file size larger',
            'So recruiters and ATS software immediately see how your relevant skills match that exact role',
            'To use different bright colors for every application',
            'Because templates prohibit reusing formatting',
          ],
          correctIndex: 1,
          explanation: 'Tailoring highlights the most relevant projects, skills, and keywords for that particular position.',
        },
        {
          id: 'career03-q4',
          question: 'What belongs in a Professional Summary?',
          options: [
            'A full 2-page autobiography',
            'Your brief profile, key strengths/tools, and career direction in 2–3 sentences',
            'Your salary expectations and bank details',
            'Unverified claims to impress recruiters',
          ],
          correctIndex: 1,
          explanation: 'A strong summary introduces your background, relevant skills, and target direction succinctly.',
        },
        {
          id: 'career03-q5',
          question: 'Why are specific achievements better than generic duties?',
          options: [
            'They show concrete impact and prove what you actually accomplished',
            'They take up less space by omitting verbs',
            'They hide missing skills',
            'They prevent recruiters from asking questions',
          ],
          correctIndex: 0,
          explanation: 'Specific outcomes and measurable examples give employers confidence in your real-world capability.',
        },
      ],
      shortAnswers: [
        {
          question: 'What are the 7 essential sections of a professional resume?',
          sampleAnswer: 'Contact details, Professional summary, Skills, Experience, Education, Projects, and Certifications.',
        },
        {
          question: 'How can a beginner or career returner strengthen her resume without recent formal employment?',
          sampleAnswer: 'By highlighting practical projects, volunteer initiatives, certifications, and transferable skills gained through coursework, freelancing, or community leadership.',
        },
      ],
    },
    resources: [
      { title: 'ATS-Friendly Resume Structure Blueprint', type: 'Checklist', description: 'Section-by-section checklist covering formatting, margins, and verb choices.', availableNow: true },
      { title: 'Action Verbs & Summary Starter Phrases', type: 'Reference Sheet', description: '50+ strong action verbs across tech, creative, and leadership roles.', availableNow: true },
    ],
    furtherLearningIds: ['CAREER04', 'CAREER05', 'CAREER09', 'CAREER19', 'PD01'],
    completionChecklist: [
      'I understand how ATS software and recruiters review resumes.',
      'My resume includes all 7 essential sections with clean formatting.',
      'I wrote a clear 2–3 sentence professional summary.',
      'I tailored my resume to one real job description and exported it as PDF.',
    ],
  },

  AI04: {
    tutorialId: 'AI04',
    isFullCourse: true,
    overviewSummary:
      'Master the core skill of communicating clearly with AI tools like Gemini and ChatGPT to get accurate, useful, structured results for study, work, and entrepreneurship.',
    targetAudience: 'Beginners, Students, Professionals & Founders',
    prerequisites: [
      'Basic web browsing ability (see DL05).',
      'Free access to an AI assistant such as Google Gemini or ChatGPT.',
    ],
    learningObjectives: [
      'Understand what a prompt is and why clear instructions transform AI output quality.',
      'Apply the 4-part R-C-T-F prompting framework (Role, Context, Task, Format).',
      'Iterate and refine AI responses safely while checking facts and privacy.',
      'Build reusable prompts for learning, resume polishing, and small business tasks.',
    ],
    introduction: [
      'Prompt engineering is simply the art of asking an AI tool clearly for what you need. Just as giving vague instructions to a teammate produces vague results, giving specific context to AI produces remarkably helpful work.',
      'Whether you are summarizing study notes, drafting a client proposal, brainstorming startup names, or debugging beginner code, structured prompting saves hours every week.',
    ],
    modules: [
      {
        moduleNumber: 1,
        title: 'From Vague Questions to Clear Prompts (The R-C-T-F Formula)',
        concept:
          'Great prompts follow a simple 4-part structure: Role (who the AI should act as), Context (your background/audience), Task (what to do), and Format (how to present it).',
        terminology: [
          { term: 'Prompt', definition: 'The text instruction or question you give an AI model.' },
          { term: 'Context', definition: 'Background details—such as your goal, audience, tone, and constraints—that guide the response.' },
          { term: 'Hallucination', definition: 'When an AI confidently invents inaccurate facts or links; always verify critical facts.' },
        ],
        steps: [
          'Assign a Role: "Act as an encouraging career coach..."',
          'Provide Context: "...helping a woman returning to tech after a 3-year break..."',
          'State the Task: "...write 5 tailored interview questions for a junior product coordinator role..."',
          'Specify Format: "...formatted as a numbered list with sample strong answer points below each question."',
        ],
        example:
          'Weak: "Help me with marketing." → Strong: "Act as a small-business brand strategist. I am launching an artisanal soy candle brand for eco-conscious buyers. Give me 5 Instagram Reel ideas in a table with Hook, Visual, and Caption."',
        commonMistake:
          'Typing a 3-word prompt, getting a generic answer, and assuming the AI tool isn’t useful.',
        tip: 'Treat AI like a conversation—if the first output is too formal or too long, reply: "Make this warmer, shorter, and add 2 bullet examples."',
      },
      {
        moduleNumber: 2,
        title: 'Responsible AI, Privacy & Fact-Checking',
        concept:
          'Smart prompt writers know what NOT to paste into public AI tools and always remain the human editor in charge.',
        steps: [
          'Never enter passwords, bank numbers, private medical records, or confidential client documents.',
          'Cross-check dates, legal compliance rules, statistics, and medical/financial claims against trusted primary sources.',
          'Edit outputs into your own authentic voice so your writing sounds human and genuine.',
        ],
        commonMistake:
          'Copying AI output verbatim without reading or verifying facts.',
        tip: 'Ask the AI: "What assumptions did you make, and what should I double-check manually?"',
      },
    ],
    practicalDemonstration: {
      title: 'Turn Any Learning Goal Into a 7-Day Study Plan',
      toolsRequired: ['Google Gemini or any AI assistant'],
      steps: [
        'Copy the R-C-T-F prompt pattern into your AI chat.',
        'Specify your topic (e.g., "Excel formulas for small business"), daily available time ("25 minutes/day"), and skill level ("complete beginner").',
        'Ask for a table showing Day, Topic, 10-minute Practical Task, and Reflection Question.',
      ],
      expectedOutput: 'A structured 7-day learning plan customized to your exact schedule.',
    },
    practicalExercise: {
      title: 'Prompt Upgrade Challenge',
      instructions: [
        'Take two everyday tasks (e.g., writing a follow-up email and planning a project outline).',
        'Write a "Before" 5-word prompt and an "After" R-C-T-F prompt for each.',
        'Compare the usefulness of both outputs.',
      ],
      deliverables: ['2 upgraded R-C-T-F prompts saved in your personal prompt library'],
    },
    miniProject: {
      title: 'Personal AI Prompt Playbook',
      objective: 'Create a reusable collection of 5 R-C-T-F prompts tailored to your career or business goal.',
      steps: [
        'Write 1 prompt for Learning (explaining a complex concept simply).',
        'Write 1 prompt for Career (reviewing your resume bullets against a job ad).',
        'Write 1 prompt for Communication (polishing a professional email).',
        'Write 2 prompts specific to your chosen industry or business idea.',
      ],
      deliverables: ['5-prompt personal playbook document tested on real tasks'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: 'ai04-q1',
          question: 'What do the letters R-C-T-F stand for in structured prompting?',
          options: [
            'Read, Copy, Type, Finish',
            'Role, Context, Task, Format',
            'Run, Code, Test, Fix',
            'Research, Create, Trade, Fund',
          ],
          correctIndex: 1,
          explanation: 'Role, Context, Task, and Format give the AI clear persona, background, objective, and output structure.',
        },
        {
          id: 'ai04-q2',
          question: 'What should you NEVER paste into a public AI chat?',
          options: [
            'Public job descriptions',
            'Passwords, bank details, and private client data',
            'Brainstorming ideas for a blog',
            'Study questions on Python',
          ],
          correctIndex: 1,
          explanation: 'Protecting sensitive personal and client credentials is essential for digital safety and privacy.',
        },
        {
          id: 'ai04-q3',
          question: 'What is an AI "hallucination"?',
          options: [
            'A dark mode theme',
            'When an AI produces confident-sounding but inaccurate or fabricated information',
            'A hardware cooling fan',
            'An image crop feature',
          ],
          correctIndex: 1,
          explanation: 'Generative AI predicts likely text and can fabricate details, so human verification is essential.',
        },
      ],
      shortAnswers: [
        {
          question: 'How can you improve an AI response that feels too generic?',
          sampleAnswer: 'Add specific context about your audience, goal, constraints, and preferred output format, and ask follow-up refinement instructions.',
        },
      ],
    },
    resources: [
      { title: 'R-C-T-F Prompting Cheat Sheet', type: 'Reference Sheet', description: 'Fill-in-the-blank prompt templates for study, job prep, and business.', availableNow: true },
    ],
    furtherLearningIds: ['AI01', 'AI05', 'AI06', 'AI15', 'AI16'],
    completionChecklist: [
      'I can write a 4-part R-C-T-F prompt from scratch.',
      'I know how to iterate and refine AI outputs through follow-up prompts.',
      'I practice safe privacy habits and verify AI facts before publishing.',
    ],
  },
};

export function getLessonContent(tutorial: TutorialItem, department: Department): TutorialLessonContent {
  if (FEATURED_LESSONS[tutorial.id]) {
    return FEATURED_LESSONS[tutorial.id];
  }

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
    overviewSummary: `Structured ${tutorial.difficulty.toLowerCase()} lesson in ${department.title}: "${tutorial.title}". Built following the SheCodesHerWay 12-section educational standard for independent self-learning.`,
    targetAudience: `${tutorial.difficulty} learners in the ${department.shortName} track`,
    prerequisites: [
      tutorial.difficulty === 'Beginner'
        ? 'No prior advanced experience required—we start from simple foundations.'
        : `Foundational familiarity with earlier ${department.shortName} topics.`,
      'Curiosity, a notebook, and 45–90 minutes of focused practice time.',
    ],
    learningObjectives: [
      `Understand the core concepts behind ${tutorial.title} in plain, beginner-friendly language.`,
      `Follow practical step-by-step workflows relevant to ${department.shortName}.`,
      `Apply ${tutorial.title} to a real-world career, freelance, or startup scenario.`,
      'Complete an independent practical exercise and self-check reflection.',
    ],
    introduction: [
      `${department.purpose} Within this department, "${tutorial.title}" bridges understanding and real-world confidence so you can apply this skill independently.`,
      `At SheCodesHerWay, we never assume you already know technical jargon. Every concept is introduced step by step, connected to practical outcomes (${department.practicalSummary}).`,
    ],
    modules: [
      {
        moduleNumber: 1,
        title: `Foundations of ${tutorial.title}`,
        concept: `Learn the core purpose, everyday language, and key building blocks of ${tutorial.title} without unnecessary jargon.`,
        steps: [
          `Define what ${tutorial.title} solves in real-world work or business.`,
          'Review core terminology and map how beginners start safely.',
          'Identify one real personal or career goal where you will use this skill.',
        ],
        tip: 'Focus on understanding one concept clearly before moving to tools or shortcuts.',
      },
      {
        moduleNumber: 2,
        title: 'Step-by-Step Practical Workflow',
        concept: `Walk through a clear, repeatable workflow for executing ${tutorial.title} from start to finish.`,
        steps: [
          'Prepare your workspace, notes, or starter tools.',
          'Follow the structured sequence step by step with small test checkpoints.',
          'Review your output for clarity, accuracy, and user value.',
        ],
        commonMistake: 'Trying to skip foundational setup steps or copying examples without adapting them to your real context.',
      },
      {
        moduleNumber: 3,
        title: 'Real-World Application & Independent Practice',
        concept: `Connect ${tutorial.title} directly to the SheCodesHerWay ecosystem: getting career-ready, launching a business, or earning independently.`,
        steps: [
          'Adapt the workflow for a portfolio piece, job application, or small business task.',
          'Document what worked and save your work inside your Learning Academy folder.',
        ],
      },
    ],
    practicalDemonstration: {
      title: `Guided Walkthrough: ${tutorial.title}`,
      toolsRequired: ['Notebook or digital document', 'Recommended department tools & templates'],
      steps: [
        `Select a concrete sample scenario related to ${tutorial.title}.`,
        'Break the task into 3 manageable milestones.',
        'Execute Milestone 1 and review against the department quality checklist.',
      ],
      expectedOutput: `A documented, beginner-friendly practice artifact demonstrating ${tutorial.title}.`,
    },
    practicalExercise: {
      title: `Independent Practice: ${tutorial.title}`,
      instructions: [
        `Review the concepts in ${tutorial.title} and apply them to your own career or project topic.`,
        `Relate your exercise to the department focus: ${department.practicalSummary}`,
      ],
      deliverables: [
        '1-page summary or working draft',
        'Self-reflection notes on what you learned and next questions',
      ],
    },
    miniProject: {
      title: `${department.shortName} Portfolio Artifact`,
      objective: `Apply ${tutorial.title} to build a tangible piece of work you can share with mentors or include in your portfolio.`,
      steps: [
        'Define the problem or goal for a realistic audience.',
        'Create a clean first draft using the step-by-step workflow.',
        'Refine based on clarity, ethics, and practical usability.',
      ],
      deliverables: ['Completed mini-project file or presentation', 'Short summary of outcome'],
    },
    knowledgeCheck: {
      mcqs: [
        {
          id: `${tutorial.id}-q1`,
          question: `What is the main goal of studying "${tutorial.title}" in the ${department.shortName} department?`,
          options: [
            'Memorizing technical terms without practicing',
            'Understanding core concepts clearly and applying them to real-world career or business tasks',
            'Skipping foundational steps',
            'Working only on theory without projects',
          ],
          correctIndex: 1,
          explanation: 'Every SheCodesHerWay tutorial connects simple conceptual understanding with hands-on practical application.',
        },
        {
          id: `${tutorial.id}-q2`,
          question: 'According to the SheCodesHerWay educational standard, what comes after learning concepts and step-by-step lessons?',
          options: [
            'Immediately stopping',
            'Completing a practical exercise, mini project, and knowledge check',
            'Ignoring prerequisites',
            'Avoiding real-world examples',
          ],
          correctIndex: 1,
          explanation: 'Practical exercises, mini projects, and knowledge checks turn passive reading into confident, independent skill.',
        },
      ],
      shortAnswers: [
        {
          question: `Describe one concrete way you can use "${tutorial.title}" in a job, freelance service, or business idea.`,
          sampleAnswer: `You can apply "${tutorial.title}" directly to create stronger deliverables, streamline workflows, or demonstrate practical capability in your portfolio.`,
        },
      ],
    },
    resources: [
      {
        title: `${tutorial.id} Guided Study Worksheet`,
        type: 'Master Prompt Ready',
        description: 'Use the SheCodesHerWay Master Prompt Studio to generate custom practice drills and worksheets for this topic.',
        availableNow: true,
      },
    ],
    furtherLearningIds: nextTutorials.length > 0 ? nextTutorials : ['DL01', 'CAREER03', 'AI04'],
    completionChecklist: [
      `I understand the core purpose and concepts of ${tutorial.title}.`,
      'I practiced the step-by-step workflow independently.',
      'I completed the knowledge check and noted my next learning step.',
    ],
  };
}
