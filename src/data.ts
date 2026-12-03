// All of the site's content lives in this file.
// To update the portfolio, edit the text here and push: the layout picks it up.

export type Link = { label: string; href: string };

export const profile = {
  firstNames: 'Muhammad Abdullah',
  lastName: 'Ahmed',
  shortName: 'Abdullah Ahmed',
  role: 'Software engineer working toward reliable AI and autonomous systems',
  email: 'embeddedabdullahahmed@gmail.com',
  phone: '+92 333 6854562',
  location: 'Lahore, Pakistan',
  photo: '/assets/photo.jpg',
  cv: '/assets/Muhammad_Abdullah_Ahmed_CV.pdf',
};

export const links = {
  scholar: 'https://scholar.google.com/citations?user=Ue4-70sAAAAJ&hl=en',
  orcid: 'https://orcid.org/0009-0001-5418-0284',
  orcidId: '0009-0001-5418-0284',
  github: 'https://github.com/abdullahhh99',
  githubRepos: 'https://github.com/abdullahhh99?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/muhammad-abdullah-ahmed-embedded/',
};

export const sections: Link[] = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  aside: ['Based in Lahore, Pakistan.', 'Open to graduate research positions in AI and autonomous systems.'],
  lead: 'I came into software through mobile apps and stayed for the hard parts underneath them: how data moves across a network, how a model behaves when someone tries to fool it, and how to tell whether a system can be trusted with a decision.',
  paragraphs: [
    "During my degree I interned as an Android developer at Bitech, where I cut screen load times by about 15%, and I joined a multi-institution research group working with faculty and international co-authors. That work turned into four journal papers, including one I led from the first idea to the final benchmark. I also have a working grounding in routing and switching (OSPF, EIGRP, VLANs) and I'm preparing for CCNA, Huawei HCIA-Datacom and AWS Solutions Architect.",
    "Right now I'm going deeper into machine learning and deep learning, and preparing for graduate study. The questions I want to work on next sit where AI meets the physical world: autonomous driving, control and systems engineering, and AI that stays reliable under pressure.",
  ],
  notes: [
    {
      title: "What I'm working toward",
      text: 'A research-focused graduate programme in artificial intelligence, with an eye on autonomous systems and decision support.',
    },
    {
      title: 'How I like to work',
      text: 'Build it from first principles, measure it honestly, then write it up clearly. English (IELTS Academic 7.5) and Urdu.',
    },
  ],
  interests: [
    'Machine learning and deep learning',
    'Autonomous driving',
    'Control engineering',
    'Systems engineering',
    'Adversarial robustness',
    'AI-based decision support',
  ],
};

export type Paper = {
  year: number;
  title: string;
  authors: string[]; // write your own name exactly as "M. A. Ahmed" so it is highlighted
  venue: string;
  summary: string;
  doi: string;
  firstAuthor?: boolean;
  metrics?: { value: string; label: string }[];
};

export const papers: Paper[] = [
  {
    year: 2026,
    firstAuthor: true,
    title:
      'Multi-Signal Dynamic Escalation Detection Using Emotional Velocity and False-Positive Suppression in Customer Service AI',
    authors: ['M. A. Ahmed', 'M. U. Shams', 'Z. Hassan', 'Z. Hussain', 'M. J. Shams', 'M. R. Iqbal'],
    venue: 'European Journal of Applied Science, Engineering and Technology, 4(6), 133–145',
    summary:
      'I designed MS-DED, a pipeline that combines multilingual transformer sentiment, a threat lexicon and an exponentially weighted frustration trajectory, then suppresses false positives in context. The goal: escalate the conversations that really need a person, without flooding agents with false alarms.',
    metrics: [
      { value: '0.9953', label: 'Precision' },
      { value: '0.9117', label: 'F1 score' },
      { value: '0.9960', label: 'ROC-AUC' },
      { value: '0.30%', label: 'False-alarm rate' },
    ],
    doi: '10.59324/ejaset.2026.4(6).12',
  },
  {
    year: 2025,
    title: 'Incremental Development of a Framework for Mitigating Adversarial Attacks on CNN Models',
    authors: ['M. Nisar', 'N. Fayyaz', 'M. A. Ahmed', 'M. U. Shams', 'B. Fareed'],
    venue: 'Scientific Journal of Engineering Research, 1(4), 250–259',
    summary:
      'An anti-noise predictor with Fourier-domain noise accommodation that detects and limits FGSM attacks on convolutional networks, outperforming existing detection techniques on MNIST.',
    doi: '10.64539/sjer.v1i4.2025.349',
  },
  {
    year: 2025,
    title: 'Comparative Analysis on AI-Driven Human Digital Twin for Personalized and Predictive Medicine',
    authors: ['G. M. Din', 'M. U. Shams', 'A. N. Rahmani', 'A. Rehman', 'M. A. Ahmed', 'M. A. Shoukat'],
    venue: 'Journal of Clinical Practice and Medical Research, 1(1), 30–38',
    summary:
      'A review of human digital twin frameworks built on AI, machine learning and IoT data, covering data integration, model interoperability, validation and data security.',
    doi: '10.59324/jcpmr.2025.1(1).06',
  },
  {
    year: 2025,
    title: 'Aerodynamic Design and Performance Evolution of Notchback Vehicles',
    authors: ['M. A. A. Al-Maghrebi', 'C. Sheng', 'A. Sarwar', 'M. A. Ahmed'],
    venue: 'European Journal of Applied Science, Engineering and Technology, 3(5), 78–87',
    summary:
      'An analysis of CFD and experimental studies showing that notchback designs give 5–10% lower drag and 20–30% lower lift than comparable hatchback configurations.',
    doi: '10.59324/ejaset.2025.3(5).06',
  },
];

export const myName = 'M. A. Ahmed';

export type Job = { when: string; title: string; where: string; points: string[]; current?: boolean };

export const experience: Job[] = [
  {
    current: true,
    when: '2025 to present',
    title: 'Student Researcher',
    where: 'Multi-institution collaboration with university faculty and international co-authors',
    points: [
      'Led a first-author study on escalation detection in customer-service AI, from designing the MS-DED pipeline to evaluating it on a 3,000-message benchmark. Published in EJASET, November 2026.',
      'Co-authored three peer-reviewed journal articles in 2025 on adversarial attacks against CNNs, AI-driven human digital twins and the aerodynamics of notchback vehicles.',
    ],
  },
  {
    when: 'June to September 2025',
    title: 'Android Development Intern',
    where: 'Bitech Private Ltd, DHA Phase 2, Islamabad',
    points: [
      'Built Android features in Kotlin following clean architecture. Reworking how screens loaded their data brought average load times down by about 15%.',
      'Worked with the design and development team to turn UI/UX wireframes into production code, and fixed layout and behaviour issues that showed up across devices and screen sizes.',
    ],
  },
  {
    when: 'Earlier',
    title: 'Social Media Management',
    where: 'Aurat Foundation, a Pakistani non-governmental organization',
    points: ["Managed the organization's social media pages, including preparing, scheduling and posting content."],
  },
];

export type Project = {
  kind: string;
  title: string;
  text: string;
  stack: string[];
  repo?: string;
  dates?: string;
};

// The first project is shown wide, next to a code snippet.
export const featuredProject: Project = {
  kind: 'Network programming',
  title: 'HTTP server from scratch',
  text: 'A TCP-based HTTP server in C++, written directly on the POSIX socket API with no web framework. It parses raw byte streams, builds application-layer responses itself, and handles the full socket lifecycle. Writing it is how I really learned what happens between a browser and a server.',
  stack: ['C++', 'Linux', 'POSIX sockets', 'TCP/IP'],
  dates: 'April to August 2025',
};

export const projects: Project[] = [
  {
    kind: 'Mobile app with agentic AI',
    title: 'PlantIT',
    text: 'An Android app that identifies plant species from a photo and sets up a care schedule for each one. Its "plant whisperer" lets you chat with your plants, and each plant\'s personality shifts with its real-time health and hydration, so a thirsty cactus gets grumpy.',
    stack: ['Flutter', 'Firebase', 'Google Gemini'],
    repo: 'https://github.com/abdullahhh99/PlantIT-main',
  },
  {
    kind: 'Mobile app',
    title: 'InternSeek: Smart Internship Finder',
    text: 'A mobile app that puts university students and employers on one platform for internship listings and communication. I designed the screens and navigation so that finding a relevant internship takes only a few steps.',
    stack: ['Flutter', 'Firebase'],
    repo: 'https://github.com/abdullahhh99/Smart-Internship-finder',
  },
  {
    kind: 'Full-stack AI',
    title: 'NextBot: AI chatbot',
    text: 'An AI chatbot with full database integration, built on Next.js server-side rendering and Drizzle ORM over SQL. Users can set how the model responds, upload documents for it to read, and it keeps context across a conversation.',
    stack: ['Next.js', 'Node.js', 'SQL', 'Drizzle ORM'],
    repo: 'https://github.com/abdullahhh99/Chatbot-main',
  },
  {
    kind: 'Desktop app',
    title: 'Tauri Gaming Assistant',
    text: 'A modular desktop interface in React, assembled from custom components such as cards, carousels and spin loaders, with global application state managed through the React Context API.',
    stack: ['Tauri', 'React', 'JavaScript'],
    repo: 'https://github.com/abdullahhh99/Tauri-Assistant-main',
  },
];

export const moreRepos: { name: string; text: string; repo: string }[] = [
  {
    name: 'This portfolio',
    text: 'React and TypeScript, pre-rendered to static HTML at build time and deployed to GitHub Pages by GitHub Actions',
    repo: 'https://github.com/abdullahhh99/abdullahhh99.github.io',
  },
  {
    name: 'Surveyor Pro',
    text: 'Offline-first land surveying app for Android with GPS tracking, traverse and COGO calculations, and CSV/DXF import',
    repo: 'https://github.com/abdullahhh99/SurveyorPro-main',
  },
  {
    name: 'Smart Skill App',
    text: 'Flutter skill-learning application backed by SQLite',
    repo: 'https://github.com/abdullahhh99/smart_skill_app',
  },
  {
    name: 'Car Dealership Manager',
    text: 'Inventory web app with authenticated CRUD endpoints for cars and pending sales',
    repo: 'https://github.com/abdullahhh99/Automobile-Dealership-Management',
  },
  {
    name: 'Property Management System',
    text: 'Java and JavaFX front end over a locally hosted Oracle database',
    repo: 'https://github.com/abdullahhh99/Java-Full-Stack-OracleDB-main',
  },
  {
    name: 'Java Paint App',
    text: 'JavaFX paint program that turns flat shapes 3D by blending drop and inner shadows',
    repo: 'https://github.com/abdullahhh99/Java-Paint-App',
  },
];

export const skills: { group: string; items: string }[] = [
  { group: 'Languages', items: 'Kotlin, Java, Python, C++, Dart, JavaScript and TypeScript, Rust, HTML and CSS' },
  { group: 'Mobile and web', items: 'Flutter, React, Next.js, Node.js, Express.js, Tauri, REST APIs' },
  { group: 'AI and automation', items: 'Transformer-based sentiment models, adversarial ML, LangGraph, n8n, agentic AI workflows' },
  { group: 'Networking', items: 'TCP/IP, POSIX sockets, OSPF, EIGRP, VLANs, STP, ACLs, DHCP, RAN basics' },
  {
    group: 'Data and cloud',
    items: 'PostgreSQL, MongoDB, Redis, Firebase, Drizzle ORM, Docker, Microsoft Azure, AWS, Linux, Git and GitHub',
  },
  { group: 'Research', items: 'Literature review, experimental design, benchmarking, manuscript preparation' },
  { group: 'Learning now', items: 'Machine learning, deep learning, AWS cloud architecture' },
];

export const education = {
  when: 'August 2022 to June 2026',
  degree: 'BSc Software Engineering',
  school: 'University of Engineering and Technology (UET) Taxila, Pakistan',
  coursework:
    'Coursework included data structures and algorithms, object-oriented programming, database systems, software design and architecture, computer networks, and cloud computing.',
};

export const certifications: { name: string; detail?: string; status: string; done?: boolean }[] = [
  {
    name: 'IELTS Academic, overall band 7.5',
    detail: 'Listening 8.0, Reading 7.0, Writing 6.5, Speaking 7.5',
    status: '2026',
    done: true,
  },
  { name: 'Cisco CCNA 200-301', status: 'In progress' },
  { name: 'Huawei HCIA-Datacom', status: 'In progress' },
  { name: 'AWS Certified Solutions Architect, Associate (SAA-C03)', status: 'In progress' },
];
