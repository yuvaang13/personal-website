export interface Profile {
  name: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  website: string;
  headline: string;
  shortIntro: string;
  extendedIntro: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HomeLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  type: string;
  status: string;
  summary: string;
  details: string;
  tags: string[];
  links?: Array<{
    label: string;
    href: string;
  }>;
  image?: string;
  featured?: boolean;
  impactOrder: number;
}

export interface Highlight {
  icon: string;
  label: string;
  title: string;
  body: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  body: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Role {
  title: string;
  description: string;
}

export interface Skill {
  name: string;
  category?: string;
}

export interface EducationInterest {
  title: string;
  description: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: string;
  description: string;
}

export interface ContactNote {
  title: string;
  body: string;
}

export interface VolunteerEntry {
  dates: string;
  activity: string;
  hours: number;
}

export const profile: Profile = {
  name: 'Yuvaan Gulati',
  location: 'Greater Boston',
  email: 'yuvaangulati7689@gmail.com',
  github: 'https://github.com/yuvaang13',
  linkedin: 'https://www.linkedin.com/in/yuvaan-gulati/',
  website: 'https://iamyuvaangulati.vercel.app/',
  headline: 'Student developer building AI tools, robotics systems, and STEM learning projects.',
  shortIntro: 'I am a student developer interested in AI, machine learning, applied math, robotics, and product engineering. I like turning ambitious ideas into working software, especially tools that help students learn faster and think more clearly.',
  extendedIntro: `I'm a middle school student from the Greater Boston area deeply passionate about the intersection of AI, mathematics, and robotics. My journey started with competitive mathematics — MATHCOUNTS, AMC 8/10, MOEMS — which taught me rigorous problem-solving and the beauty of abstract thinking. That foundation led me to computer science, where I discovered I could build things that make a tangible difference.

Currently, I'm the lead programmer on FTC Team 21689 (Team Tesseract), where I handle everything from autonomous path planning and computer vision to outreach, fundraising, and graphic design. I've built Infinit AI, a K-8 STEM tutoring platform that uses RAG and grade-level personalization to make quality tutoring accessible — it won 1st place at NHSEE 2026 in Computer Science & Math and was selected as a Solver for MIT Solve's AI For A Better World.

I'm also exploring computer vision for healthcare through ClearEye, a concept for phone-based concussion screening that analyzes pupil response against personalized baselines.

Beyond competitions, I care deeply about STEM education access. I mentor a FIRST LEGO League (FLL) team at Bicentennial Elementary School, volunteer teaching math and science through NorthSouth Foundation and tutor middle school students at SCA. I've completed OpenAI and Anthropic AI courses, took the MIT PRIMES STEP entrance quiz, and am aiming for a CS + Electrical Engineering path with AI/ML specialization.

When I'm not coding, you'll find me experimenting with ML models (logistic regression to CNNs), building productivity tools like MonkMode (an iOS focus app), or diving into the math behind machine learning — because understanding the "why" matters as much as the "how."`,
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Community Service', href: '/community-service' },
  { label: 'Contact', href: '/contact' },
];

export const homeLinks: HomeLink[] = [
  { label: 'GitHub', href: 'https://github.com/yuvaang13' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yuvaan-gulati/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Email', href: 'mailto:yuvaangulati7689@gmail.com' },
];

export const projects: Project[] = [
  {
    title: 'Auren',
    type: 'Open-source AI agent guardrail',
    status: 'Public beta — macOS & Windows',
    summary:
      'A local-only guardrail for AI agents that sits below the browser and terminal, giving you one switch to control what agents can actually access on your machine.',
    details:
      'Auren runs entirely on-device — no cloud processing, screen recording, or keystroke logging. Protection Mode blocks sites, apps, and network endpoints at the OS level. File Guard limits agents to folders you explicitly mount and always denies sensitive files like .env, .ssh, and .aws credentials. Agent Detection alerts you to automated control. Biometric-gated and fail-closed by design. Free during public beta for macOS and Windows.',
    tags: ['AI Safety', 'Local-first', 'macOS', 'Windows', 'Open Source'],
    links: [],
    image: '/projects/auren.png',
    featured: true,
    impactOrder: 1,
  },
  {
    title: 'Infinit AI',
    type: 'AI STEM tutoring platform',
    status: 'MIT Solve Solver, AI For A Better World',
    summary: 'An AI-powered STEM tutoring platform for K-8 learners that answers math, science, engineering, and technology questions at the student\'s grade level.',
    details: 'Infinit was developed across multiple versions, building toward stronger personalization, larger knowledge bases, Retrieval-Augmented Generation, and custom model tuning. The goal is to close the tutoring access gap by giving students a patient, always-available STEM helper. The system uses a custom-tuned large language model to explain science, math, technology, and engineering concepts at the student\'s grade level, including RAG and custom model fine-tuning. It was presented at NHSEE 2026 (1st place, Computer Science and Math) and selected as a Solver for MIT Solve\'s AI For A Better World.',
    tags: ['AI/ML', 'RAG', 'Education', 'K-8 STEM', 'TypeScript', 'Next.js'],
    links: [
      { label: 'GitHub', href: 'https://github.com/yuvaang13/Infinit-AI-an-AI-Powered-STEM-tutor-for-K-8-Students' },
    ],
    image: '/projects/infinit.png',
    featured: true,
    impactOrder: 1,
  },
  {
    title: 'Strand',
    type: 'In-browser computer vision hair type detector',
    status: 'Live — 100% in-browser',
    summary:
      'An AI-assisted hair type detector that reads your natural curl pattern from a live camera feed and estimates where you sit on the 1A–4C scale, with every frame measured and discarded locally.',
    details:
      'The idea started while growing out my hair and experimenting with making my own curly hair products: understanding different curl patterns turned out to be surprisingly difficult, so I decided to build something to make it easier. A guided camera flow checks lighting, head position, and hair visibility before classifying, so poor conditions produce actionable guidance instead of a confident guess. The visible hair region is located with MediaPipe Face Landmarker and measured with FFT-based orientation statistics, LBP entropy, wave frequency, and a radial spectrum, then matched against 12 reference prototypes. Buzz cuts and bare scalps are answered N/A rather than forced into a type. The current classifier is an experimental, feature-based baseline — the score is labelled a relative pattern-match score, not a trained model or calibrated probability — with room to improve through a trained machine learning model and a larger labeled dataset. Nothing is uploaded, stored, or sent to a server.',
    tags: ['Computer Vision', 'MediaPipe', 'Next.js', 'TypeScript', 'Privacy-first'],
    links: [
      { label: 'Live app', href: 'https://hairtypedetect.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/yuvaang13/hair-type-detector' },
    ],
    image: '/projects/strand.jpg',
    featured: true,
    impactOrder: 2,
  },
  {
    title: 'ClearEye',
    type: 'Computer vision health concept',
    status: 'Independent concept study',
    summary: 'A phone-based concussion screening app concept that analyzes pupil response and micro eye movements in under 30 seconds.',
    details: 'ClearEye uses computer vision and a personalized machine learning model to detect concussions in under 30 seconds by analyzing pupil response and micro eye movements — no specialized equipment needed. The model learns each athlete\'s own eye movement baseline, comparing them to themselves rather than to a general average, so it runs entirely on the phone camera already in every coach\'s pocket. The goal is to make concussion detection fast, accurate, and accessible to every athlete, wherever they play.',
    tags: ['Computer Vision', 'Healthcare', 'Mobile ML', 'Accessibility', 'Python'],
    links: [],
    featured: true,
    impactOrder: 2,
  },
  {
    title: 'Verus',
    type: 'Security and verification project',
    status: 'In progress',
    summary: 'A human verification concept for the AI era, exploring stronger ways to separate real users from automated systems.',
    details: 'Human verification for the AI era. The project explores how verification should evolve as AI agents become more capable — focusing on separating real users from automated systems while keeping interactions usable, private, and trustworthy on the modern web.',
    tags: ['Web Security', 'AI', 'Verification', 'TypeScript', 'Cryptography'],
    links: [
      { label: 'Live Demo', href: 'https://verus0.vercel.app' },
      { label: 'Repository', href: 'https://github.com/yuvaang13/next-gen-reCAPTCHA' },
    ],
    image: '/projects/verus.png',
    featured: true,
    impactOrder: 3,
  },
  {
    title: 'MonkMode',
    type: 'Open-source iOS productivity app',
    status: 'Published on GitHub',
    summary: 'An iOS-first focus app for deep work sessions, deliberate friction, Screen Time-based blocking, rituals, and accountability tracking.',
    details: 'The project explores how software can protect attention instead of constantly competing for it. It focuses on commitment design, session structure, and practical accountability. Features include: customizable deep work sessions with ritual openers/closers, Screen Time API integration for app blocking, streak tracking, accountability partners, and a philosophy of "friction as a feature" — making distraction harder, not focus easier.',
    tags: ['iOS', 'Productivity', 'Swift', 'Open Source', 'SwiftUI', 'Screen Time API'],
    links: [{ label: 'GitHub', href: 'https://github.com/yuvaang13/MonkMode-An-Open-Sourced-iOS-Application-For-Maximizing-Productivity' }],
    image: '/projects/monkmode.png',
    featured: false,
    impactOrder: 4,
  },
  {
    title: 'LinkedIn Automation',
    type: 'Browser automation CLI',
    status: 'Built and tested',
    summary: 'A LinkedIn auto-connect tool that opens the My Network grow page and sends Connect invitations with human-like pacing, hard caps, and a dry-run mode — disclosed upfront as violating LinkedIn\'s Terms of Service.',
    details: 'Built with Node.js and Playwright, the tool enforces a 125/day cap and a 100/rolling-week cap persisted across restarts, waits a randomized 5–15 seconds between clicks, and stops immediately on a LinkedIn limit banner, CAPTCHA, or expired session. It skips Follow-only and already-Pending cards, handles the "Send without a note" modal, and ships a CLI menu, persistent Chrome login, config validation, and 17 tests against local HTML fixtures. Automating LinkedIn actions violates its Terms of Service and risks invitation restrictions or account limitation; caps reduce risk but cannot eliminate it.',
    tags: ['Node.js', 'Playwright', 'Automation', 'CLI', 'Testing'],
    links: [
      { label: 'GitHub', href: 'https://github.com/yuvaang13/linkedin-automation' },
      { label: 'Live page', href: 'https://linkedinauto1.vercel.app' },
    ],
    featured: false,
    impactOrder: 5,
  },
  {
    title: 'FTC Team Tesseract — Robotics Software',
    type: 'FTC Robotics Competition',
    status: 'Active season (2025-2026)',
    summary: 'Lead programmer for FTC Team 21689. Autonomous path planning, computer vision, odometry, and driver control systems.',
    details: 'Built the software stack for a competitive FTC robot, including autonomous path planning, computer vision, odometry-based localization, and driver control. Also contribute as the outreach, fundraising, and social media specialist, graphic designer and video editor, and builder/hardware contributor for the team. Won 1st Place Inspire Award at the Bedford qualifier in 2026. Raised $250 from the Stabile Family Foundation and $100 from Hannaford for the 2026-2027 season.',
    tags: ['Robotics', 'FTC', 'Java', 'OpenCV', 'TensorFlow Lite', 'Path Planning', 'Odometry'],
    links: [],
    image: '/projects/tesseract.jpg',
    featured: true,
    impactOrder: 5,
  },
  {
    title: 'Digit Recognition Models',
    type: 'Machine learning experiments',
    status: 'Built with scikit-learn and CNNs',
    summary: 'A progression from logistic regression to convolutional neural networks for recognizing tiny digit images.',
    details: 'The first model used logistic regression on 8x8 pixel digit data and reached 97.2% accuracy. A later CNN processed images as 2D grids, learning spatial patterns like edges and curves, and improved accuracy to 98.61%. Explored data augmentation, regularization, learning rate scheduling, and model interpretability through feature visualization.',
    tags: ['Python', 'scikit-learn', 'CNN', 'Matplotlib', 'Pandas', 'TensorFlow/Keras'],
    links: [],
    featured: false,
    impactOrder: 6,
  },
  {
    title: 'Math Calculator',
    type: 'Python passion project',
    status: 'Built',
    summary: 'A Python calculator project with over 100 functions for math practice and experimentation.',
    details: 'This project started as a way to make math tooling more flexible while practicing Python fundamentals, function design, and problem decomposition. Includes symbolic algebra, calculus operations, statistical functions, number theory utilities, and a REPL interface.',
    tags: ['Python', 'Math', 'CLI', 'Learning Tool', 'SymPy'],
    links: [],
    featured: false,
    impactOrder: 7,
  },
  {
    title: 'Personal Website v2',
    type: 'Portfolio system',
    status: 'Live on Vercel',
    summary: 'A portfolio site for projects, STEM work, competitions, and technical interests — rebuilt with Astro for performance and scroll-driven storytelling.',
    details: 'Built with Astro 4, Tailwind CSS, and vanilla TypeScript for scroll-driven storytelling. Features a Mistral-inspired editorial design, a scroll-driven project showcase, self-hosted typography, and a fully responsive layout. Optimized for Core Web Vitals with static generation and minimal client-side JS.',
    tags: ['Astro', 'Tailwind', 'TypeScript', 'Scroll Animations', 'Editorial Design', 'Vercel'],
    links: [{ label: 'Live site', href: 'https://iamyuvaangulati.vercel.app/' }],
    featured: false,
    impactOrder: 8,
  },
];

export const highlights: Highlight[] = [
  {
    icon: 'trophy',
    label: 'Competitions',
    title: 'Math, science, and engineering competitions',
    body: '3rd place at MATHCOUNTS Southern NH Chapter 2026, 13th at the 2025 chapter, top 12 at chapter, 20th at the NH state competition, AMC 8 score of 14/25, AMC 10 competitor, MOEMS competitor, Science Bowl competitor, and NHSEE 2026 first place in Computer Science and Math for Infinit.',
  },
  {
    icon: 'brain',
    label: 'AI & ML',
    title: 'Applied AI experiments and education tools',
    body: 'Built Infinit AI (a MIT Solve Solver), explored RAG, APIs, fine-tuning, logistic regression, CNNs, pandas, Matplotlib, Kaggle workflows, and Ollama.',
  },
  {
    icon: 'code2',
    label: 'Software',
    title: 'Practical software across web, iOS, and Python',
    body: 'Experience with Python, Java, Vite, Electron, Next.js, Vercel, GitHub, macOS, and Windows.',
  },
  {
    icon: 'users',
    label: 'Teaching',
    title: 'STEM mentoring and volunteer teaching',
    body: 'FLL mentor for a team at Bicentennial Elementary School, volunteer math and science teaching through NorthSouth Foundation, pre-MATHCOUNTS instruction for 5th graders, and middle school math tutoring at SCA.',
  },
  {
    icon: 'microscope',
    label: 'Research',
    title: 'Science, health, and engineering curiosity',
    body: 'Interested in computer vision for healthcare, personalized AI learning, hardware-software optimization, hydroponics, and scientific problem solving.',
  },
  {
    icon: 'graduation-cap',
    label: 'Learning',
    title: 'Coursework and long-term direction',
    body: 'Completed OpenAI and Anthropic AI courses, took the 2026 MIT PRIMES STEP entrance quiz, and is interested in a CS and electrical engineering path with AI/ML specialization.',
  },
];

export const timeline: TimelineEntry[] = [
  {
    year: '2026',
    title: 'Building Auren',
    body: 'Building Auren, a local-only guardrail for AI agents that sits below the browser and terminal to control what agents can access on a machine. Protection Mode blocks sites, apps, and network endpoints at the OS level; File Guard limits agents to folders you explicitly mount and always denies .env, .ssh, and .aws credentials; Agent Detection flags automated control without cloud processing, screen recording, or keystroke logging.',
  },
  { year: '2026', title: 'FLL mentor at Bicentennial Elementary', body: 'Mentoring a FIRST LEGO League team at Bicentennial Elementary School — coaching robot design, block coding, core values, and the innovation project through the competition season.' },
  { year: '2026', title: 'Building Infinit AI', body: 'Built an AI-powered STEM tutoring platform for K-8 students, using grade-level explanations and a roadmap toward larger knowledge bases, RAG, and custom model tuning.' },
  { year: '2026', title: 'Building Verus', body: 'Working on a human verification project for the AI era, focused on better ways to separate real users from automated systems as AI agents become more capable.' },
  { year: '2026', title: 'Open-source iOS productivity work', body: 'Built MonkMode, an iOS-first focus app that uses deep work sessions, Screen Time blocking, commitment rituals, and accountability tracking.' },
  { year: '2026', title: 'NHSEE first place with Infinit', body: 'Placed first in the Computer Science and Math category while presenting Infinit as an applied AI education project.' },
  { year: '2026', title: 'MATHCOUNTS state competitor', body: 'Placed 3rd at the Southern NH Chapter competition, reached the state competition, and placed 20th statewide.' },
  { year: '2026', title: 'FTC Team Tesseract', body: 'Joined FTC Team 21689 as lead programmer, outreach/fundraising/social media specialist, graphic designer/video editor, and builder/hardware contributor. Won 1st Place Inspire Award at the Bedford qualifier in 2026. Raised $250 from the Stabile Family Foundation and $100 from Hannaford for the 2026-2027 season.' },
];

export const stats: Stat[] = [
  { value: 'FLL', label: 'Mentor for a FIRST LEGO League team at Bicentennial Elementary School' },
  { value: '3rd', label: 'MATHCOUNTS Southern NH Chapter 2026' },
  { value: '20th', label: 'MATHCOUNTS NH State Competition 2026' },
  { value: '1st', label: 'NHSEE 2026 Computer Science and Math' },
  { value: 'K-8', label: 'Audience for Infinit AI STEM tutoring' },
  { value: 'FTC', label: 'Lead programming and build work on Team 21689' },
  { value: '$350', label: 'Raised for FTC Team 21689 — $250 from the Stabile Family Foundation and $100 from Hannaford (2026-2027 season)' },
  { value: '780', label: 'SAT Math' },
];

export const roles: Role[] = [
  { title: 'Founder / Builder — Auren', description: 'Local-only AI agent guardrail: OS-level Protection Mode, File Guard mounted-folder controls, biometric-gated Agent Detection, fail-closed by design.' },
  { title: 'FLL mentor — Bicentennial Elementary School', description: 'Coaching a FIRST LEGO League team: robot design, block coding, innovation project, and core values' },
  { title: 'Lead Programmer for FTC Team 21689, Team Tesseract', description: 'Autonomous path planning, computer vision, odometry, command-based architecture' },
  { title: 'Outreach, fundraising, and social media specialist for Team Tesseract', description: 'Team brand, social presence, sponsorships, and community events. Raised $250 from the Stabile Family Foundation and $100 from Hannaford for the 2026-2027 season.' },
  { title: 'Builder and hardware contributor for Team Tesseract', description: 'Mechanical design, fabrication, and iteration cycles' },
  { title: 'Graphic designer and video editor for Team Tesseract', description: 'Team visual identity, season videos, engineering notebook layouts, sponsor materials' },
  { title: 'Graphic designer for the IHF Boston Nashua Chapter', description: 'Event flyers, social media assets, chapter branding for nonprofit health organization' },
  { title: 'Middle school math tutor at SCA', description: 'One-on-one and small group tutoring; algebra, geometry, competition prep' },
  { title: 'NorthSouth Foundation volunteer teacher for math and science', description: 'Weekend classes for elementary students; curriculum design and delivery' },
];

export const communityService: VolunteerEntry[] = [
  { dates: '1/1 – 2/14/26', activity: 'NSF coach — MathCounts', hours: 17 },
  { dates: '1/1 – 1/26/26', activity: 'NSF coach — Science', hours: 6 },
  { dates: '5/15/26', activity: 'Setup for fair @ NHSS', hours: 2 },
  { dates: '5/15/26', activity: 'Bobcat mascot', hours: 2 },
  { dates: '5/16/26', activity: 'Volunteer for fair @ NHSS', hours: 6 },
  { dates: '12/10/25 – 6/10/26', activity: 'SCA math tutor', hours: 21 },
  { dates: '6/27/26', activity: 'Volunteer for IHF Boston', hours: 2.5 },
  { dates: '6/29 – 7/3/26', activity: 'Volunteer @ RSM summer camp', hours: 35 },
  { dates: '6/25 – 7/10/26', activity: 'Built registration infra for IHF Boston Nashua summer camp', hours: 3 },
  { dates: '7/20/26', activity: 'Parking / food management @ IHF Boston', hours: 5 },
  { dates: '10/9/26', activity: 'FLL mentor', hours: 7 },
  { dates: '10/10/26', activity: '3D printing workshop organizer / teacher', hours: 7 },
  { dates: '11/8/26', activity: 'ASD scrimmage volunteer', hours: 10 },
  { dates: '11/11/26', activity: 'FTC — all three YMCA-run events', hours: 10 },
  { dates: '11/16/26', activity: 'Hollis-Brookline science fair', hours: 6 },
  { dates: '9/10/26 – 1/22/27', activity: 'TA in math at school', hours: 70 },
];

export const communityServiceTotal = communityService.reduce((sum, entry) => sum + entry.hours, 0);

export const skills: Skill[] = [
  { name: 'Python', category: 'Languages' },
  { name: 'Java', category: 'Languages' },
  { name: 'TypeScript', category: 'Languages' },
  { name: 'Swift', category: 'Languages' },
  { name: 'Next.js', category: 'Frameworks' },
  { name: 'Astro', category: 'Frameworks' },
  { name: 'React', category: 'Frameworks' },
  { name: 'Vite', category: 'Tools' },
  { name: 'Electron', category: 'Frameworks' },
  { name: 'Vercel', category: 'Platforms' },
  { name: 'GitHub', category: 'Platforms' },
  { name: 'Pandas', category: 'Data/ML' },
  { name: 'Matplotlib', category: 'Data/ML' },
  { name: 'scikit-learn', category: 'Data/ML' },
  { name: 'CNNs', category: 'Data/ML' },
  { name: 'RAG', category: 'Data/ML' },
  { name: 'APIs', category: 'Data/ML' },
  { name: 'Fine-tuning', category: 'Data/ML' },
  { name: 'Ollama', category: 'Data/ML' },
  { name: 'Kaggle', category: 'Data/ML' },
  { name: 'OpenCV', category: 'Data/ML' },
  { name: 'TensorFlow Lite', category: 'Data/ML' },
  { name: 'Puter.js', category: 'Tools' },
];

export const educationInterests: EducationInterest[] = [
  { title: 'Computer science and electrical engineering', description: 'Dual-track focus on software systems and hardware integration; interested in embedded AI, edge computing, and robotics control systems.' },
  { title: 'Artificial intelligence and machine learning', description: 'Deep learning architectures, LLM fine-tuning, RAG systems, multimodal models, and AI safety/alignment research.' },
  { title: 'Computer vision in healthcare', description: 'Mobile-first diagnostic tools, pupilometry, movement analysis, and on-device inference for accessible screening.' },
  { title: 'Personalized AI tutoring systems', description: 'Adaptive learning pathways, knowledge tracing, pedagogical reasoning in LLMs, and closing the tutoring access gap.' },
  { title: 'Robotics and hardware-software optimization', description: 'FTC competition robotics, autonomous navigation, sensor fusion, real-time control loops, and sim-to-real transfer.' },
  { title: 'Competitive mathematics', description: 'MATHCOUNTS, AMC, AIME pathway; number theory, combinatorics, geometry; problem-solving as a transferable skill.' },
];

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    value: 'yuvaangulati7689@gmail.com',
    href: 'mailto:yuvaangulati7689@gmail.com',
    icon: 'mail',
    description: 'Best for project inquiries, collaborations, or just saying hi',
  },
  {
    label: 'GitHub',
    value: 'github.com/yuvaang13',
    href: 'https://github.com/yuvaang13',
    icon: 'github',
    description: 'All repositories, experiments, and works in progress',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/yuvaan-gulati',
    href: 'https://www.linkedin.com/in/yuvaan-gulati/',
    icon: 'linkedin',
    description: 'Professional background, achievements, and updates',
  },
  {
    label: 'Location',
    value: 'Greater Boston',
    href: 'https://www.google.com/maps/place/Boston,+MA',
    icon: 'map-pin',
    description: 'Based in the Greater Boston area, open to remote work',
  },
];

export const contactNotes: ContactNote[] = [
  {
    title: 'Response Time',
    body: 'Usually within 24 hours. If it\'s urgent, mention it in the subject line.',
  },
  {
    title: 'Open to',
    body: 'Research collaborations, internship opportunities, AI/ML projects, STEM education initiatives.',
  },
  {
    title: 'Currently Exploring',
    body: 'Computer vision for healthcare, personalized AI tutoring, FTC robotics, FLL mentoring at Bicentennial Elementary, competitive math.',
  },
];