// ALL the words and data on the site live in this one file.
// To change anything a visitor reads, edit it here. No layout code needs to change.
// Move this file to src/content/site.js when the React project is created.
//
// Rules for anyone (or any AI) editing this file:
// 1. Never invent facts. Every line here was confirmed by Abhay or taken from his own project files or LinkedIn.
// 2. The name is always written "Abhay Kumar Dwivedi" or "AKD".
// 3. Use simple, clear English, and explain an acronym the first time it appears.
// 4. Items marked SAMPLE must be replaced before the site is shared.

export const site = {
  person: {
    name: 'Abhay Kumar Dwivedi',
    initials: 'AKD',
    firstName: 'Abhay',
    title: 'Software Engineer', // used in search results, the share card and the structured data
    role: ['Software engineer,', 'building with GenAI'], // two lines in the hero
    city: 'Mathura, India',
    timeZone: 'Asia/Kolkata', // used for the small live clock (hero and footer only)
    photoAlt: 'Abhay Kumar Dwivedi, arms crossed, in a navy shirt',
    university: 'GLA University, Mathura', // used in the search-engine data (JSON-LD) in index.html
  },

  links: {
    email: 'abhaykumardwivedi11@gmail.com',
    github: 'https://github.com/abhaykumardwivedi',
    linkedin: 'https://www.linkedin.com/in/abhay-kumar-dwivedi-9a6ba7295/',
    linkedinLabel: 'in/abhay-kumar-dwivedi',
    resume: null, // put the PDF at public/resume.pdf and set this to '/resume.pdf'. While null, the Résumé links are hidden.
  },

  nav: [
    { to: '/about', label: 'About' },
    { to: '/work', label: 'Work' },
    { to: '/contact', label: 'Contact' },
  ],

  // ------------------------------------------------------------------ HOME
  home: {
    heroCta: { label: 'See the work', to: '/work' },
    statement: {
      // Rendered as one sentence. The three keywords are buttons with an underline.
      parts: [
        'I build software that people ',
        { key: 'login' },
        ', ',
        { key: 'pay' },
        ' and ',
        { key: 'learn' },
        '. Then I make sure I can explain every line of it.',
      ],
      keywords: {
        login: { text: 'log into', label: 'Log into', note: 'email sign-up with a one-time code, plus Google sign-in. Every request is checked again on the server.' },
        pay: { text: 'pay through', label: 'Pay through', note: 'Razorpay, with each payment verified on the server before a single token is credited.' },
        learn: { text: 'learn from', label: 'Learn from', note: 'an AI tutor that answers from a student’s own notes and cites the passages it used.' },
      },
      noteSuffix: 'That is BrainBarter.',
      hint: 'Point at an underlined phrase to see where it comes from.',
    },
    side: "I'm a final-year computer science student at GLA University, Mathura. Outside class I manage client projects at PrimeCraft Media and lead incubation at GLA's Entrepreneurship Cell.",
    sideLink: { label: 'More about me', to: '/about' },
    facts: [
      { label: 'Studying', value: 'B.Tech CSE, final year' },
      { label: 'Building now', value: 'PlaceMate, for placement prep' },
      { label: 'Leading', value: "Incubation at GLA's E-Cell" },
      { label: 'Looking for', value: 'SDE and GenAI roles' },
    ],
    work: {
      heading: 'Selected work',
      intro: 'Open a row for the short version. The full story of each project is on the Work page.',
      // The rows themselves are built from projects[] below (the "home" part of each project).
    },
    // A dark band of the tools from the Toolbox (on the Work page), in two rows drifting in opposite directions.
    skills: {
      label: 'Tools I build with',
      link: { label: 'Where I used each one', to: '/work#toolbox' },
    },
    closing: {
      label: 'Contact',
      heading: ['Have a role in mind?', "Let's talk."], // second line is italic and warm
      // Under the heading. Signed off with the signature, like the end of a letter.
      text: "I'm always up for a conversation about a new project, an idea that's still taking shape, or a team I could help build something worthwhile.",
      cta: { label: 'Write to me', to: '/contact' },
    },
  },

  // ------------------------------------------------------------------ PROJECTS (used on Home and Work)
  projects: [
    {
      id: 'brainbarter',
      number: '01',
      name: 'BrainBarter',
      status: { text: 'Live', live: true },
      tagline: 'Full-stack web app with RAG and agentic AI',
      links: [
        { label: 'Open the live site', href: 'https://brain-barter-zeta.vercel.app' },
        { label: 'Source on GitHub', href: 'https://github.com/abhaykumardwivedi/BrainBarter' },
      ],
      home: {
        stackLine: 'React · Node.js · Supabase · Gemini · RAG · Agentic AI',
        summary: "A peer-to-peer learning marketplace with AI built into it. Students earn tokens by sharing study notes and spend them to unlock other students' notes. A RAG tutor answers from those notes and cites its sources, and an agentic study planner re-plans around what the student actually got done.",
        points: [
          'A RAG (retrieval-augmented generation) tutor on Gemini and pgvector',
          'An agentic study planner that re-plans from real progress',
          'A token economy with Razorpay payments, verified on the server',
        ],
        homeLinkLabel: 'Read the full story',
      },
      work: {
        lead: 'A peer-to-peer learning marketplace with AI built into it. Students earn tokens by sharing their study notes and spend them to unlock what other students have shared.',
        lead2: "Two AI systems do the teaching: a RAG tutor that answers from a student's own notes and cites the passages it used, and an agentic study planner that rewrites the plan around what the student actually got done.",
        stack: [
          { label: 'AI', value: 'Google Gemini API, embeddings, a RAG pipeline with cosine similarity search, agentic planning' },
          { label: 'Frontend', value: 'React 19, Vite, Zustand, Tailwind CSS, React Router' },
          { label: 'Backend', value: 'Node.js, Express, REST APIs, JWT auth, Google sign-in (OAuth 2.0)' },
          { label: 'Data', value: 'PostgreSQL on Supabase, Row-Level Security, SECURITY DEFINER functions, pgvector' },
          { label: 'Services', value: 'Razorpay payments with HMAC verification, SendGrid email' },
          { label: 'Hosting', value: 'Vercel (frontend) and Render (backend)' },
        ],
        ai: {
          heading: 'The AI inside',
          intro: 'Built into the product, not a chatbot added on top.',
          cards: [
            {
              label: 'RAG · retrieval-augmented generation',
              title: 'A tutor that answers from your notes',
              body: 'Uploaded notes are chunked, embedded with Gemini and stored in pgvector. A question is matched to the closest passages by cosine similarity, and the answer cites them.',
              tech: 'Gemini API · embeddings · pgvector · cosine similarity search',
              cta: 'See it step by step',
              opensFeature: 'tutor',
            },
            {
              label: 'Agentic AI',
              title: 'A study planner that re-plans itself',
              body: 'An agent loop, not a one-shot prompt. Gemini writes a day-by-day plan, the app records what the student really did, and a re-plan rewrites only the days that are left.',
              tech: 'Gemini API · agentic planning · saved plan and check-ins',
              cta: 'Try the planner',
              opensFeature: 'planner',
            },
            {
              label: 'Reliability',
              title: 'A fallback chain of models',
              body: 'The server lists the Gemini models its key supports at runtime and tries them in order. A quota error or an overloaded model falls through to the next one.',
              tech: 'Runtime model discovery · retry on quota and overload errors',
            },
          ],
        },
        explorer: {
          heading: 'How it works, piece by piece',
          intro: 'Pick a part. Three of them have a demo you can run.',
          // Order matters: the AI parts come first and "tutor" is open by default.
          features: [
            {
              id: 'tutor',
              tab: 'AI tutor',
              tabNote: 'RAG · demo',
              title: 'A tutor that answers from your notes',
              body: "The tutor doesn't answer from memory. It finds the passages in the uploaded notes that match the question and answers only from those. This pattern is called RAG, retrieval-augmented generation.",
              tech: 'Gemini API · embeddings · pgvector · cosine similarity search',
              demo: 'rag',
              points: [
                "If the notes don't cover the question, the tutor is told to say so and not to make an answer up.",
                'Vectors live in the same Postgres database as everything else, through pgvector: one database, one set of credentials.',
                "Gemini models are discovered at runtime and tried in a fallback chain, so one overloaded model doesn't break the feature.",
              ],
            },
            {
              id: 'planner',
              tab: 'Study planner',
              tabNote: 'Agentic AI · demo',
              title: 'A plan that changes when you fall behind',
              body: 'This is the agentic part of BrainBarter. Inside Exam Mode, Gemini writes a day-by-day study plan, the app saves what you actually did each day, and a re-plan hands that record back to the model to rebalance only the days that are left. Generate, observe, adjust: a loop that runs on real progress, not a one-shot prompt.',
              tech: 'Gemini API · agentic planning · saved plan and daily check-ins',
              demo: 'planner',
              points: [
                'Each day is checked in as done, partial or skipped, with a streak counter, a progress bar and a notes field.',
                'Two or more overdue days in a row that are still pending count as being behind.',
                'Re-planning sends Gemini what really happened and rewrites only the remaining days. Finished days are never touched.',
              ],
            },
            {
              id: 'payments',
              tab: 'Payments',
              tabNote: 'Demo',
              title: "A payment the browser can't fake",
              body: 'Buying tokens takes two steps. The server creates a Razorpay order, and after the payment it verifies the result before it credits anything.',
              demo: 'payment',
              // Words wrapped in backticks are shown as code.
              points: [
                "The token amount is fixed on the server, inside the order's notes, so the browser can't change what was bought.",
                'The server recomputes an HMAC-SHA256 signature (a keyed fingerprint) of `order_id|payment_id` and compares it with `crypto.timingSafeEqual`, so the check takes the same time whether it passes or fails.',
                '`credit_purchase()` checks, credits and records in one atomic step. The `payment_id` is unique, so one payment can never credit twice. That property is called idempotency.',
              ],
            },
            {
              id: 'tokens',
              tab: 'Token economy',
              title: 'Tokens in, tokens out',
              body: 'Students earn tokens by uploading study material and spend them to unlock what other students have shared. Creators can withdraw what they earn as real money, by UPI or bank transfer. A balance never changes on its own: every movement goes through one of five database functions.',
              functions: [
                { name: 'credit_purchase', verb: 'Buy.', text: 'Adds tokens after a verified payment.' },
                { name: 'unlock_content', verb: 'Spend.', text: "Unlocks another student's content." },
                { name: 'rate_content', verb: 'Earn.', text: 'Adds 2 tokens for a rating.' },
                { name: 'request_withdrawal', verb: 'Cash out.', text: 'Asks to withdraw earnings.' },
                { name: 'refund_tokens', verb: 'Undo.', text: 'Returns tokens when an admin rejects a withdrawal.' },
              ],
              points: [
                'Row-Level Security in Postgres rejects any direct edit to `token_balance`, even from a logged-in user.',
                'Every new account gets a profile with starter tokens from a database trigger.',
              ],
            },
            {
              id: 'auth',
              tab: 'Sign-in and security',
              title: 'Two ways in, one set of walls',
              body: 'You can sign up with email and a one-time code, or with Google. Both end in the same Supabase session, so the rest of the app treats every signed-in user the same way.',
              points: [
                'Every API endpoint checks the JWT (JSON Web Token) in a `verifyToken` middleware. The route guard in React is for convenience; the server and the database are the real walls.',
                'One-time codes come from `crypto.randomInt`. Password reset is my own flow on SendGrid: a 6-digit code, valid for 10 minutes, usable once.',
                'Signing up twice with the same email returns a clear 409 conflict message, not a silent failure.',
                'Every feature page requires sign-in.',
              ],
            },
            {
              id: 'admin',
              tab: 'Admin',
              title: 'An admin panel only admins can reach',
              body: "Admin pages are checked twice. `ProtectedRoute` in React looks for `profile.role === 'admin'`, and Row-Level Security in Postgres enforces the same rule where it matters.",
              points: [
                'A user can update their own profile row, but the database rejects any change to `role` or `token_balance`.',
                'When an admin rejects a withdrawal, `refund_tokens` returns the tokens to the creator.',
              ],
            },
          ],
        },
      },
    },
    {
      id: 'seeing-in-the-dark',
      number: '02',
      name: 'Seeing in the dark',
      status: { text: 'Research in progress', live: false },
      tagline: 'Final-year group project · 2026–27',
      links: [{ label: 'Source on GitHub', href: 'https://github.com/abhaykumardwivedi/Lowlight-image-enhancement' }],
      home: {
        stackLine: 'Python · SegFormer · CLAHE',
        summary: 'My final-year group project. We test whether simple image fixes, applied before a pretrained model sees a night-time street photo, help it label the scene, without retraining the model.',
        points: [
          'Five classical enhancement methods, compared fairly',
          'Real night images and daytime images darkened in five steps',
          'Experiments are running; no results are claimed yet',
        ],
        homeLinkLabel: 'Read the full story',
      },
      work: {
        question: ['Can a simple fix to a night photo help a model read the street, ', 'without retraining the model?'], // second part italic and warm
        compare: {
          leftTag: 'Night input',
          rightTag: 'Labels the model should give',
          levels: ['L0 · day', 'L1', 'L2', 'L3', 'L4 · darkest'],
          defaultLevel: 3,
          side: [
            'Segmentation means giving every pixel a label: road, car, person, building. Models that do this well in daylight get much worse at night.',
            'We darken daytime images in five steps, L0 to L4, to control exactly how dark it gets. Drag the divider and change the level.',
          ],
          disclaimer: 'This picture is an illustration of the idea. It is not a result.',
        },
        method: {
          heading: 'The method',
          cards: [
            {
              title: 'The data',
              technical: 'ACDC night: 400 training images for tuning and 106 validation images for the headline numbers. Cityscapes validation (500 images), darkened to five levels, L0 to L4, with gamma darkening and Poisson–Gaussian noise.',
              plain: 'Real night-time street photos, plus daytime street photos that we darken ourselves in five steps, so we control exactly how dark it gets.',
            },
            {
              title: 'The fixes',
              technical: 'Gamma correction, histogram equalization, CLAHE (contrast-limited adaptive histogram equalization), gamma plus CLAHE, and adaptive gamma. An adaptive selector, rule-based and a small decision tree, can also choose no enhancement.',
              plain: 'Five classic ways to brighten a photo and bring back its contrast. A small chooser picks one for each image, or decides the photo is better left alone.',
            },
            {
              title: 'The models',
              technical: 'SegFormer-B0 as the main model, with SegFormer-B2 and Mask2Former as checks. All are pretrained and none is retrained.',
              plain: 'Models that already know how to label streets in daylight. We teach them nothing new; we only change the picture they are shown.',
            },
            {
              title: 'The scoring',
              technical: 'IoU (intersection over union), mIoU, Dice and pixel accuracy, with bootstrap confidence intervals and a Wilcoxon test. CPU time per image is measured too.',
              plain: 'How much of each object the model labels correctly, checked with statistics so a lucky result doesn’t count as a win, and how long each fix takes on an ordinary processor.',
            },
          ],
        },
        // IMPORTANT: there are no results yet. Do not add numbers here until the experiments are finished.
        honesty: { strong: 'No results yet.', text: 'The experiments run until March 2027. Earlier research suggests the gain on real night images may be small or mixed, and if that is what we measure, that is what goes here.' },
      },
    },
    {
      id: 'placemate',
      number: '03',
      name: 'PlaceMate',
      status: { text: 'In development', live: false },
      tagline: 'Placement-prep platform',
      links: [],
      home: {
        stackLine: 'Placement-prep platform',
        summary: 'A placement-preparation platform, and the next thing I ship. It is being built right now, so there is nothing to click yet.',
        points: ['In development', 'The write-up goes up when it is live'],
        homeLinkLabel: 'See it on the Work page',
      },
      work: {
        lead: "A placement-preparation platform, and the next thing I ship. I'm building it right now.",
        note: "There is nothing to click yet, and I would sooner show an empty section than a mock-up of something that doesn't exist. The full write-up, with its own demo, goes here when it is live.",
      },
    },
  ],

  // ------------------------------------------------------------------ WORK page extras
  work: {
    label: 'Work',
    heading: ["What I've built, ", 'and how it works.'], // second part italic and warm
    jump: ['BrainBarter', 'Seeing in the dark', 'PlaceMate', 'Next on my desk', 'Toolbox'],
    next: {
      heading: 'Next on my desk',
      intro: "What I'm building after PlaceMate, in this order. Drag the row sideways.",
      items: [
        { status: 'Up next', name: 'CareerLens', text: 'A placement predictor and résumé matcher.' },
        { status: 'Planned', name: 'PrepGPT', text: "Advanced RAG: the parts BrainBarter's tutor doesn't have yet." },
        { status: 'Planned', name: 'InterviewAce', text: 'A voice AI mock interviewer.' },
        { status: 'Planned', name: 'SecureDeploy', text: 'A secure CI/CD (build and release) pipeline on the cloud.' },
        { status: 'Spring 2027', name: 'Final-year report and viva', text: 'Writing up and defending Seeing in the dark.' },
      ],
    },
    toolbox: {
      heading: 'Toolbox',
      intro: 'Pick a tool to see where I used it, or pick a project to see its tools.',
      projects: { bb: 'BrainBarter', ll: 'Seeing in the dark' },
      groups: [
        {
          name: 'Frontend',
          tools: [
            { name: 'React 19', project: 'bb', note: 'the whole BrainBarter interface' },
            { name: 'Vite', project: 'bb', note: 'builds and serves the BrainBarter frontend' },
            { name: 'Zustand', project: 'bb', note: 'sign-in and theme state in BrainBarter' },
            { name: 'Tailwind CSS', project: 'bb', note: 'all of BrainBarter’s styling, including dark mode' },
            { name: 'React Router', project: 'bb', note: 'pages and protected routes in BrainBarter' },
          ],
        },
        {
          name: 'Backend',
          tools: [
            { name: 'Node.js and Express', project: 'bb', note: 'the BrainBarter API server' },
            { name: 'REST APIs', project: 'bb', note: 'every call between BrainBarter’s frontend and server' },
            { name: 'JWT and OAuth 2.0', project: 'bb', note: 'token checks on every endpoint, and Google sign-in' },
            { name: 'Razorpay', project: 'bb', note: 'token purchases in BrainBarter' },
            { name: 'SendGrid', project: 'bb', note: 'one-time codes and password-reset email' },
          ],
        },
        {
          name: 'Data',
          tools: [
            { name: 'PostgreSQL on Supabase', project: 'bb', note: 'BrainBarter’s database, sign-in and file storage' },
            { name: 'Row-Level Security', project: 'bb', note: 'keeps token balances and roles from being edited' },
            { name: 'pgvector', project: 'bb', note: 'stores the embeddings the AI tutor searches' },
            { name: 'Python', project: 'll', note: 'all the experiments in Seeing in the dark' },
          ],
        },
        {
          name: 'AI and vision',
          tools: [
            { name: 'Gemini API', project: 'bb', note: 'the tutor and the study planner in BrainBarter' },
            { name: 'RAG pipelines', project: 'bb', note: 'how the tutor answers from a student’s notes' },
            { name: 'Agentic planning', project: 'bb', note: 'the study planner that re-plans the remaining days' },
            { name: 'SegFormer', project: 'll', note: 'the main model tested in Seeing in the dark' },
            { name: 'CLAHE and gamma', project: 'll', note: 'two of the image fixes compared in Seeing in the dark' },
          ],
        },
      ],
    },
  },

  // ------------------------------------------------------------------ DEMOS (text and sample data)
  demos: {
    rag: {
      label: ['Step through it.', 'It also plays on its own.'],
      steps: [
        { name: 'Upload', text: 'A creator uploads study notes as a PDF.' },
        { name: 'Chunk', text: 'The server pulls out the text and splits it into overlapping 220-word chunks.' },
        { name: 'Embed', text: 'Gemini turns each chunk into a vector of 768 numbers, stored in Postgres with pgvector.' },
        { name: 'Retrieve', text: 'The question becomes a vector too, and cosine similarity finds the closest chunks.' },
        { name: 'Answer', text: 'Only those chunks go to Gemini, and the answer cites them.' },
      ],
      question: 'Explain third normal form using my notes.',
      waiting: 'Finding the closest passages…',
      answer: 'A table is in 3NF when it is in 2NF and no non-key column depends on another non-key column.',
      sources: ['Source 1', 'Source 2'],
      autoAdvanceMs: 2600,
    },
    payment: {
      label: ['Try it.', 'This runs a real HMAC-SHA256 in your browser, with a sample key and sample values.'],
      sampleKey: 'sample_key_for_this_demo', // NOT a real key. Never put a real Razorpay secret in the frontend.
      tokensPerPayment: 50,
      buttons: { pay: 'Pay for 50 tokens', tamper: 'Tamper with the signature', replay: 'Send the same payment again' },
      start: 'Start with a payment, then try to cheat.',
      // The first sentence of each result is shown in bold. Words in backticks are shown as code.
      verified: 'Verified. The signatures match, so `credit_purchase()` adds 50 tokens and records this payment_id.',
      rejected: 'Rejected. The server recomputed the signature and it does not match. Nothing is credited; the wallet stays at {wallet} tokens.',
      ignored: 'Ignored. The signature is valid, but this payment_id is already recorded. The wallet stays at {wallet} tokens.',
      blocked: 'Your browser blocked the crypto API in this preview, so the demo can’t run here.',
    },
    planner: {
      label: ['Try it.', 'A six-day plan; today is day 4. Tap a day to change its check-in. This is a simplified model of the real feature.'],
      today: 4,
      topics: ['Keys and the ER model', 'Normal forms', 'SQL joins', 'Commit and rollback', 'Indexing', 'Full revision'],
      startStatus: ['done', 'done', 'pending', 'pending', 'pending', 'pending'],
      buttons: { replan: 'Re-plan the remaining days', reset: 'Reset' },
    },
  },

  // ------------------------------------------------------------------ ABOUT
  about: {
    label: 'About',
    heading: ["Hello, I'm ", 'Abhay.'], // second part italic and warm
    lead: "I'm a software engineer and a final-year computer science student at GLA University, Mathura. I build web apps end to end, and the AI features inside them.",
    body: [
      'I like the parts of a product people never see but always depend on: search that finds the right passage, payments that never credit twice, and data only its owner can read. My rule for everything I build is simple: I should be able to explain every line of it.',
      "Outside the code I manage client projects at PrimeCraft Media, lead incubation and innovation at GLA's Entrepreneurship Cell, and look after the finances of TEDxGLAU.",
    ],
    photo: { src: '/images/abhay-about.webp', srcSet: '/images/abhay-about-sm.webp 800w, /images/abhay-about.webp 1400w', alt: 'Abhay Kumar Dwivedi in a navy shirt, in a photo studio', caption: 'Move the light.' },
    deck: {
      heading: 'A few facts, one card at a time.',
      hint: 'Drag the top card away, or use the arrows.',
      cards: [
        { label: 'Studying', value: 'B.Tech in Computer Science and Engineering', detail: 'Final year at GLA University, Mathura. Started in 2023.' },
        { label: 'Shipped', value: 'BrainBarter', detail: 'A live learning marketplace with a RAG tutor and an agentic study planner.' },
        { label: 'Researching', value: 'Seeing in the dark', detail: 'My final-year group project, on reading street scenes in low light.' },
        { label: 'Building', value: 'PlaceMate', detail: 'A placement-preparation platform, in development right now.' },
        { label: 'Leading', value: 'Incubation and Innovation at GLA’s E-Cell', detail: 'Vice President since May 2025, after heading data analysis there.' },
        { label: 'Learning', value: 'System design, LLM agents, cloud and DevOps', detail: 'Alongside data structures and algorithms practice every day.' },
        { label: 'Looking for', value: 'A software engineering role', detail: 'SDE (software development engineer), full-stack or GenAI.' },
        { label: 'Before college', value: 'SKD Academy', detail: 'Class 12 there, and a place on the school football team.' },
      ],
    },
    // Taken from Abhay's LinkedIn profile on 7 December 2026. Keep titles and dates exactly as on LinkedIn.
    experience: {
      heading: 'Outside the code',
      intro: 'Leading teams, managing client work and helping run events. Open a row.',
      roles: [
        {
          title: 'Project Manager',
          org: 'PrimeCraft Media',
          when: 'Jun 2025 to present · Remote',
          summary: 'I run content production for several clients from start to finish, and keep the editors, the creative team and the client moving in the same direction.',
          points: [
            'Plan timelines and deliverables, and check quality before anything goes out',
            'Gather requirements from clients and keep them updated',
            'Manage revisions, feedback rounds and final approvals',
          ],
        },
        {
          title: 'Vice President, Incubation and Innovation',
          org: 'Entrepreneurship Cell, GLA University',
          when: 'May 2025 to present · Mathura',
          summary: 'I lead the team that works with student startups. We incubate them, help them find their market and work out what they need to grow.',
          points: [
            'Run pre-incubation training, workshops and mentorship programmes',
            'Before this: Head of Data Analysis and MIS (management information systems), Oct 2024 to May 2025',
            'Started on the E-Cell data team in Nov 2023',
          ],
        },
        {
          title: 'Finance Lead',
          org: 'TEDxGLAU',
          when: 'Aug 2024 to present · Mathura',
          summary: "I'm on the organising team of TEDxGLAU, the TEDx event at GLA University, and I look after its finances.",
          points: [],
        },
        {
          title: 'Campus Ambassador',
          org: 'After Passout',
          when: '2024 to present',
          summary: "I support the company's campus outreach and marketing.",
          points: [],
        },
      ],
    },
    next: { label: 'Next page', name: 'Work', to: '/work' },
  },

  // ------------------------------------------------------------------ CONTACT
  contact: {
    label: 'Contact',
    heading: ["Let's ", 'talk.'], // second part italic and warm
    // No time and no location on this page. Abhay asked for that.
    lead: "I'm open to software engineering roles, especially full-stack and GenAI work. And I'm always happy to talk about a new project, an idea that's still taking shape, or a chance to be part of something you're building.",
    composer: {
      heading: 'Start the message here.',
      intro: "Pick what it's about and I'll draft the first lines. Edit them, then send from your own email app.",
      nameLabel: 'Your name',
      namePlaceholder: 'Name and company',
      messageLabel: 'Message',
      messagePlaceholder: 'Pick a topic, or just start writing.',
      topics: [
        { label: 'A full-time role', draft: "Hi Abhay,\n\nI'm hiring for [role] at [company]. I saw BrainBarter on your site and would like to talk. Are you free for a call this week?" },
        { label: 'A project', draft: "Hi Abhay,\n\nI have a project in mind: [one line about it]. I'd like your help building it. Can we talk it through?" },
        { label: 'Just hello', draft: 'Hi Abhay,\n\nI came across your site and wanted to say hello.' },
      ],
      copy: 'Copy message',
      mail: 'Open in my email app',
      note: 'Nothing is sent from this page. The button opens your own email app with the message filled in.',
      errors: {
        empty: 'Write a message first, or pick a topic to start one.',
        replace: 'This replaces what you wrote. Press “{topic}” again to confirm.',
      },
      defaultSubject: 'Hello from your site',
    },
    direct: { label: 'Or write to me directly', copy: 'Copy email' },
    next: { label: 'Next page', name: 'Contact', to: '/contact' }, // shown at the end of the Work page
  },

  footer: {
    copyright: '© 2026 Abhay Kumar Dwivedi',
    place: 'Mathura', // followed by the live time and "IST"
    backToTop: 'Back to top',
  },

  toasts: {
    emailCopied: 'Email address copied',
    messageCopied: 'Message copied',
    copyBlocked: 'Copy was blocked here. Select the text and copy it by hand.',
  },

  // Labels shown beside the mouse pointer over certain things (mouse only). There is NO ring around the pointer.
  cursorLabels: { open: 'Open', close: 'Close', drag: 'Drag', copy: 'Copy', next: 'Next', write: 'Write', demo: 'Demo', light: 'Light', about: 'About' },

  // ------------------------------------------------------------------ INTERFACE WORDS
  // Added during the build. The small words of the interface (page names, screen-reader labels,
  // demo status lines), copied from the prototype so that no visible text is typed into a component.
  // {name} in a string is replaced with a value when it is shown.
  ui: {
    pageNames: { '/': 'Home', '/about': 'About', '/work': 'Work', '/contact': 'Contact' },
    brandLabel: 'AKD, Abhay Kumar Dwivedi, home', // starts with the visible letters, so voice control ("click AKD") finds it
    mainNav: 'Main',
    footerNav: 'Footer',
    timeZoneLabel: 'IST',
    // Shown in the footer only while the email is still the sample address.
    sampleNote: 'Preview: the email address and the résumé link are samples until the real ones are added.',
    linkNames: { github: 'GitHub', linkedin: 'LinkedIn', resume: 'Résumé' },
    githubLabel: 'github.com/abhaykumardwivedi',
    resumeLabel: 'PDF',
    copySuffix: '· Copy',
    notFound: { label: '404', heading: "This page doesn't exist.", link: 'Back to home', title: 'Not found · Abhay Kumar Dwivedi' },
    about: { prevCard: 'Previous card', nextCard: 'Next card' },
    work: {
      jumpLabel: 'On this page',
      tabsLabel: 'Parts of BrainBarter',
      ragStep: 'Step {n}, {name}',
      payment: { keys: ['order_id', 'payment_id', 'signature', 'wallet'], empty: 'not created yet', tokens: '{n} tokens' },
      planner: {
        day: 'Day {n}',
        today: 'today',
        status: { pending: 'Pending', done: 'Done', partial: 'Partial', skipped: 'Skipped', overdue: 'Overdue', moved: 'Moved' },
        dayLabel: 'Day {n}: {topic}. {status}. Press to change.',
        progress: '{done} of {total} days done',
        streak: 'streak {n}',
        onTrack: 'on track.',
        behind: 'behind:',
        behindText: 'two overdue days in a row are still pending. Time to re-plan.',
        nothing: 'Nothing to move.',
        nothingText: 'Every earlier day is either done or already re-planned.',
        replanned: 'Re-planned.',
        replannedText: '{n} unfinished {topics} moved into days {from} to {to}. Finished days were not touched. In the real app, Gemini writes the new plan.',
        topicOne: 'topic',
        topicMany: 'topics',
      },
      compare: {
        canvasLabel: 'Illustration: a dark street on the left, and on the right the same street with each object coloured by its label',
        rangeLabel: 'Move the divider between the night input and the labelled scene',
        levelsLabel: 'How dark the input is',
      },
      method: { technical: 'Technical', plain: 'Plain words', label: 'Explanation style' },
      stripLabel: 'Planned projects, scroll sideways',
      toolCount: '{project} uses {n} of these.',
    },
    contact: { topicsLabel: 'What is it about?' },
  },

  seo: {
    // SAMPLE: the address the site lives at. Replace it after the first deploy (or after adding a custom domain).
    // The canonical link, the share-image tags, sitemap.xml and robots.txt are all built from this one line.
    url: 'https://akd-portfolio.vercel.app',
    shareImageAlt: 'Abhay Kumar Dwivedi, software engineer',
    title: 'Abhay Kumar Dwivedi',
    description: 'Abhay Kumar Dwivedi is a software engineer and final-year computer science student at GLA University who builds full-stack web apps and GenAI features. See BrainBarter, his research on low-light segmentation and what he is building next.',
    pageTitles: { '/': 'Abhay Kumar Dwivedi', '/about': 'About · Abhay Kumar Dwivedi', '/work': 'Work · Abhay Kumar Dwivedi', '/contact': 'Contact · Abhay Kumar Dwivedi' },
  },
};
