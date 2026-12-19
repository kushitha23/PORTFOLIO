export interface ProjectItem {
  id: string;
  name: string;
  celestialDesignation: string;
  subtitle: string;
  sector: 'AI & ML' | 'AgriTech' | 'Algorithms' | 'IoT';
  tagline: string;
  description: string;
  problemStatement: string;
  solution: string;
  architectureSummary: string;
  architectureNodes: string[];
  technologies: string[];
  features: string[];
  demonstrationHighlights: string[];
  resultsAndContributions: string[];
  experienceNote?: string;
  planetPalette: {
    primary: string;
    secondary: string;
    atmosphere: string;
    ringColor: string;
  };
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  category: 'Leadership' | 'Engineering' | 'Campus';
  locationOrContext: string;
  timelineLabel: string;
  summary: string;
  responsibilities: string[];
  contributions: string[];
  focusAreas: string[];
}

export interface CampusRole {
  id: string;
  title: string;
  period: string;
  description: string;
}

export interface ResearchRecord {
  id: string;
  title: string;
  subtitle: string;
  type: 'Research Paper' | 'Patent';
  domain: string;
  status: string;
  abstract: string;
  focusPoints: string[];
  methodology: string[];
  keywords: string[];
  publicationDetails: string;
  note?: string;
  verifiedUrl?: string;
}

export interface SkillGroup {
  id: string;
  category:
    | 'Programming Languages'
    | 'Web Development'
    | 'Artificial Intelligence & Machine Learning'
    | 'AI Platforms & APIs'
    | 'Database Management'
    | 'Development Tools'
    | 'Core Competencies';
  shortLabel: string;
  constellationName: string;
  accent: string;
  skills: {
    name: string;
    context: string;
    x: number;
    y: number;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status?: string;
  scoreValue: string;
  scoreLabel: string;
  highlight?: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  category: 'Space & Research' | 'Competition' | 'Innovation';
  description: string;
  highlightMetric?: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  focus: string;
}

export const PROFILE = {
  brand: 'KUSHITHA.',
  name: 'Aragonda Kushitha',
  greetingName: 'Kushitha Aragonda',
  monogram: 'K',
  tagline: 'Building Ideas. Creating Impact. Exploring Possibilities.',
  heroIntroBadge: 'WELCOME TO MY DIGITAL UNIVERSE',
  heroHeadline: "Hello, I'm Kushitha Aragonda.",
  heroSubheadline: 'Building ideas into intelligent solutions.',
  heroDescription:
    "I'm a Computer Science and Engineering student passionate about Generative AI, software development and emerging technologies. I transform innovative ideas into practical digital solutions through technology, creativity and continuous learning.",
  identities: [
    'AI Developer',
    'Full-Stack Developer',
    'Computer Science Student',
    'Technology Enthusiast',
  ],
  email: 'kushitha.work@gmail.com',
  githubUrl: 'https://github.com/kushitha23',
  githubLabel: 'github.com/kushitha23',
  linkedinUrl: 'https://linkedin.com/in/kushitha-a-5b3505339',
  linkedinLabel: 'linkedin.com/in/kushitha-a-5b3505339',
  location: 'Tirupati, Andhra Pradesh, India',
  shortLocation: 'Tirupati, Andhra Pradesh',
  title: 'AI Developer, Full-Stack Developer & CSE Student',
  aboutHeadline: 'Beyond the Code. Into the Possibilities.',
  aboutNarrative: [
    "I'm Aragonda Kushitha, a pre-final-year Computer Science and Engineering student at The Apollo University, driven by curiosity, innovation and the desire to build technology that makes a difference.",
    'My interests span Generative AI, machine learning, web development and system design. I enjoy exploring how emerging technologies can solve real-world problems, developing intelligent applications and transforming concepts into functional solutions.',
    'My journey extends beyond academics into research, entrepreneurship, technical innovation and leadership. From developing AI-powered platforms to contributing to startup operations, every experience has strengthened my ability to think critically, collaborate effectively and approach challenges with a solution-oriented mindset.',
  ],
  whatDrivesMe: [
    {
      index: '01',
      title: 'Artificial Intelligence',
      description:
        'Exploring Generative AI, machine learning and intelligent systems to develop meaningful, technology-driven solutions.',
    },
    {
      index: '02',
      title: 'Development & Engineering',
      description:
        'Building responsive web applications, scalable systems and interactive digital experiences with a focus on usability and functionality.',
    },
    {
      index: '03',
      title: 'Research & Innovation',
      description:
        'Exploring new ideas, developing research-oriented solutions and turning creative concepts into practical innovations.',
    },
    {
      index: '04',
      title: 'Leadership & Entrepreneurship',
      description:
        'Taking initiative, managing responsibilities, collaborating with teams and contributing to projects that create real-world impact.',
    },
  ],
  beyondTechnology: [
    'I believe creativity and technology complement each other. My interest in mandal art reflects my appreciation for patterns, precision and creative expression.',
    'I value continuous learning, meaningful collaboration and challenging myself to explore unfamiliar possibilities.',
  ],
  quickFacts: [
    { attribute: 'Name', details: 'Aragonda Kushitha' },
    { attribute: 'Education', details: 'B.Tech – CSE' },
    { attribute: 'Institution', details: 'The Apollo University' },
    { attribute: 'Academic Year', details: 'Pre-Final Year' },
    { attribute: 'CGPA', details: '9.6/10' },
    { attribute: 'Location', details: 'Tirupati, Andhra Pradesh' },
    { attribute: 'Interests', details: 'AI, Development, Research & Innovation' },
  ],
  aboutClosing: 'Never stop exploring. Never stop building. Never stop becoming.',
  skillsClosing:
    'Learning never stops. Every technology is another opportunity to build something meaningful.',
  projectsClosing:
    'Every project begins with a question. Every solution begins with the courage to explore it.',
  researchClosing:
    'Research is where curiosity becomes discovery, and ideas begin their journey towards impact.',
  experienceClosing:
    'Leadership is not just about taking responsibility. It is about creating opportunities for others to grow.',
  educationClosing: 'Education provides the foundation. Curiosity builds the future.',
  achievementsClosing:
    'Achievements mark progress. Learning creates the next opportunity.',
  contactClosing: 'Your next great idea could begin here.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cropgpt',
    name: 'CropGPT',
    celestialDesignation: '01 · AI-Powered Platform',
    subtitle: 'AI-Powered Platform',
    sector: 'AI & ML',
    tagline: 'Intelligent Farming. Smarter Decisions. Better Agriculture.',
    description:
      'CropGPT is an AI-powered smart farming platform designed to support farmers with accessible agricultural intelligence. It brings together AI-driven recommendations and useful farming resources to help farmers make informed decisions throughout their agricultural journey.',
    problemStatement:
      'Farmers frequently need timely, consolidated agricultural intelligence—ranging from crop troubleshooting and soil considerations to weather, market prices, and seasonal planning—without navigating fragmented sources.',
    solution:
      'Built an integrated AI-powered smart farming platform uniting conversational AI assistance, crop health support, soil and irrigation planning, market pricing insights, and structured farming calendars in one accessible interface.',
    architectureSummary:
      'Modern React.js client application integrating conversational AI capabilities, external agricultural and weather APIs, and modular advisory dashboards.',
    architectureNodes: [
      'Smart Farming UI',
      'CropGPT AI Layer',
      'Weather & Mandi APIs',
      'Advisory & Calendar Hub',
    ],
    technologies: ['React.js', 'JavaScript', 'AI Integration', 'APIs', 'Web Development'],
    features: [
      'AI Crop Doctor for crop-related problem assistance.',
      'Crop Advisor for agricultural recommendations.',
      'Soil Analysis and Irrigation Planning.',
      'Weather Intelligence.',
      'CropGPT conversational AI assistant.',
      'Mandi and Minimum Support Price (MSP) insights.',
      'Agricultural Knowledge Hub.',
      'Farming Calendar and Operations.',
    ],
    demonstrationHighlights: [
      'Interactive CropGPT conversational assistant for real-time farming queries.',
      'Unified modules covering AI Crop Doctor, Soil & Irrigation Planning, and Weather Intelligence.',
      'Market readiness view featuring Mandi and Minimum Support Price (MSP) insights alongside a Farming Calendar.',
    ],
    resultsAndContributions: [
      'Designed and built the complete AI-powered smart farming platform in React.js and JavaScript.',
      'Deployed publicly and published source code on GitHub for open exploration.',
    ],
    planetPalette: {
      primary: '#4b9b63',
      secondary: '#173822',
      atmosphere: '#9fe2b2',
      ringColor: '#c2ecd0',
    },
    githubUrl: 'https://github.com/kushitha23/CROPGPT.git',
    liveUrl: 'https://crop-gpt-8tky.onrender.com',
  },
  {
    id: 'agridirect',
    name: 'AgriDirect',
    celestialDesignation: '02 · Agricultural Marketplace',
    subtitle: 'Agricultural Marketplace',
    sector: 'AgriTech',
    tagline: 'Connecting Farmers Directly to Buyers.',
    description:
      'AgriDirect is a digital agricultural marketplace developed during my summer project internship at IIT Indore. The platform aims to bridge the gap between farmers and buyers by enabling direct connections and improving access to agricultural markets.',
    problemStatement:
      'Agricultural producers often depend heavily on intermediaries to reach buyers, reducing direct market visibility and complicating agricultural trading workflows.',
    solution:
      'Developed a direct digital marketplace connecting farmers and buyers directly, simplifying discovery, market accessibility, and agricultural trading experiences.',
    architectureSummary:
      'Web marketplace connecting farmer listings and buyer discovery atop structured relational database management.',
    architectureNodes: [
      'Farmer Listing Portal',
      'Marketplace Catalog',
      'Database Management',
      'Direct Buyer Interface',
    ],
    technologies: ['Web Development', 'React.js', 'Database Management'],
    features: [
      'Direct farmer-to-buyer connectivity.',
      'Digital agricultural marketplace.',
      'Improved market accessibility.',
      'Reduced dependency on intermediaries.',
      'Simplified agricultural trading experience.',
    ],
    demonstrationHighlights: [
      'Digital marketplace structure facilitating transparent direct trading between farmers and buyers.',
      'Developed in alignment with the Summer Project Internship at IIT Indore – 2026.',
    ],
    resultsAndContributions: [
      'Developed the AgriDirect agricultural marketplace concept and implementation during Summer 2026 at IIT Indore.',
      'Applied web development and database management principles to practical agricultural market connectivity.',
    ],
    experienceNote: 'Summer Project Internship, IIT Indore – 2026.',
    planetPalette: {
      primary: '#3f87ba',
      secondary: '#132e47',
      atmosphere: '#8fd0ff',
      ringColor: '#b7e0ff',
    },
  },
  {
    id: 'path-finding-visualizer',
    name: 'Path Finding Visualizer',
    celestialDesignation: '03 · Algorithm Visualization',
    subtitle: 'Algorithm Visualization',
    sector: 'Algorithms',
    tagline: 'Making Complex Algorithms Visual and Interactive.',
    description:
      'An interactive visualization platform designed to demonstrate how pathfinding and graph-search algorithms explore nodes, navigate obstacles and discover optimal paths.',
    problemStatement:
      'Graph-search and shortest-path algorithms can feel abstract and difficult to intuit when studied only through static code or textbook diagrams.',
    solution:
      'Created an interactive grid-based environment where users place obstacles and observe step-by-step node exploration and path discovery in real time.',
    architectureSummary:
      'Pure web implementation pairing an interactive grid state matrix with step-by-step graph-search algorithm playback.',
    architectureNodes: [
      'Interactive Grid',
      'Obstacle Configuration',
      'Graph-Search Engine',
      'Step-by-Step Playback',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Algorithms and Data Structures'],
    features: [
      'Interactive grid-based environment.',
      'Visual representation of node exploration.',
      'Obstacle placement and path discovery.',
      'Step-by-step algorithm execution.',
      'Demonstration of graph-search concepts.',
    ],
    demonstrationHighlights: [
      'Live grid canvas illustrating node-by-node exploration frontiers around placed obstacles.',
      'Step-by-step execution clearly connecting algorithm logic to discovered optimal paths.',
    ],
    resultsAndContributions: [
      'Built an interactive educational tool translating core graph-search data structures into intuitive visual feedback.',
    ],
    planetPalette: {
      primary: '#8796ab',
      secondary: '#222b38',
      atmosphere: '#cdd8e6',
      ringColor: '#e0e7f0',
    },
  },
  {
    id: 'iot-rockfall-detection',
    name: 'AI-Based IoT Rockfall Detection System',
    celestialDesignation: '04 · IoT & Intelligent Monitoring',
    subtitle: 'IoT & Intelligent Monitoring',
    sector: 'IoT',
    tagline: 'Detecting Potential Hazards Through Intelligent Monitoring.',
    description:
      'A project focused on monitoring physical movement and vibrations in risk-prone areas using flex and vibration sensors. The system explores an IoT-based approach to identifying potential rockfall-related warning conditions.',
    problemStatement:
      'Risk-prone slopes and terrain require continuous monitoring for subtle physical movement and ground vibrations that precede potential rockfall hazards.',
    solution:
      'Designed an IoT-based intelligent monitoring system utilizing flex and vibration sensors to detect physical movement and surface vibrations as early hazard-warning indicators.',
    architectureSummary:
      'Sensor-driven embedded monitoring pipeline aggregating flex and vibration readings to surface warning conditions for risk-prone environments.',
    architectureNodes: [
      'Flex Sensors',
      'Vibration Detection',
      'Embedded Acquisition',
      'Hazard Warning Logic',
    ],
    technologies: ['IoT', 'Sensors', 'Embedded Systems', 'Intelligent Monitoring'],
    features: [
      'Flex sensor-based monitoring.',
      'Vibration detection.',
      'Physical movement monitoring.',
      'Early hazard-warning concept.',
      'Application in risk-prone environments.',
    ],
    demonstrationHighlights: [
      'Presented at a Project Expo as an AI-Based Rockfall Prediction System.',
      'Received an offer of financial support for further development.',
    ],
    resultsAndContributions: [
      'Engineered an IoT hazard-warning concept combining flex and vibration sensing.',
      'Earned Project Expo recognition including an offer of financial support for further development.',
    ],
    planetPalette: {
      primary: '#bfa476',
      secondary: '#382e1d',
      atmosphere: '#ebd7b2',
      ringColor: '#f3e7cf',
    },
  },
];

export const RESEARCH_RECORDS: ResearchRecord[] = [
  {
    id: 'emotifridge',
    title: 'EmotiFridge',
    subtitle: 'Intelligent Food Condition Monitoring and Notification System',
    type: 'Research Paper',
    domain: 'Intelligent Monitoring & Food Preservation',
    status: 'Research Paper',
    abstract:
      'EmotiFridge is a research concept focused on monitoring the condition of food stored inside a refrigerator and notifying people about its status. The objective is to help users stay informed about their stored food, make timely decisions and minimise avoidable food wastage.',
    focusPoints: [
      'Monitoring the condition of stored food.',
      'Keeping users informed through notifications.',
      'Supporting timely food-condition awareness.',
      'Promoting responsible food storage.',
      'Reducing food wastage.',
    ],
    methodology: [
      'Condition awareness framework evaluating stored food status inside refrigeration environments.',
      'Notification workflow alerting users in time to consume or manage stored items responsibly.',
      'Practical design oriented around minimising avoidable household food wastage.',
    ],
    keywords: [
      'Intelligent Monitoring',
      'Food Condition Awareness',
      'Notification Systems',
      'Waste Reduction',
    ],
    publicationDetails:
      'Research Paper — Intelligent Food Condition Monitoring and Notification System.',
  },
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection in Social Media',
    subtitle: 'AI/ML-Based Misinformation Detection System',
    type: 'Research Paper',
    domain: 'Artificial Intelligence, Machine Learning & NLP',
    status: 'Research Paper',
    abstract:
      'An AI and Machine Learning research paper focused on identifying and classifying misleading or fabricated news circulating across social media platforms. The study explores automated content analysis and machine learning classification pipelines to help curb the spread of online misinformation.',
    focusPoints: [
      'Detecting false and misleading news content across social media.',
      'Applying Natural Language Processing (NLP) and feature extraction to textual posts.',
      'Training and evaluating machine learning models for reliable classification.',
      'Supporting automated misinformation screening and digital media literacy.',
    ],
    methodology: [
      'Collection and preprocessing of social media text data including cleaning, tokenization, and normalization.',
      'Feature representation capturing linguistic patterns, wording cues, and contextual signals.',
      'Comparative machine learning classification and evaluation to distinguish credible content from fake news.',
    ],
    keywords: [
      'Artificial Intelligence',
      'Machine Learning',
      'Fake News Detection',
      'Social Media',
      'NLP',
    ],
    publicationDetails:
      'Research Paper — AI/ML-Based Fake News Detection in Social Media.',
  },
  {
    id: 'flowerpick',
    title: 'FlowerPick',
    subtitle: 'An Innovation Centred on Kanakambaram Flowers',
    type: 'Patent',
    domain: 'Applied Innovation · Crossandra',
    status: 'Patent-Related Innovation',
    abstract:
      'FlowerPick is a patent-related innovation based on Kanakambaram flowers (Crossandra). It represents an application-oriented idea focused on these flowers and the practical problem addressed through the proposed invention.',
    focusPoints: [
      'Kanakambaram flower-based innovation.',
      'Practical application of the proposed concept.',
      'Creative problem-solving.',
      'Technology-driven approach to a flower-related use case.',
    ],
    methodology: [
      'Application-oriented problem definition centred on Kanakambaram (Crossandra) flowers.',
      'Structured invention design aligning creative problem-solving with practical usability.',
    ],
    keywords: [
      'Kanakambaram Flowers',
      'Crossandra',
      'Patent Innovation',
      'Applied Technology',
    ],
    publicationDetails:
      'Patent-related innovation centred on Kanakambaram flowers (Crossandra).',
    note: 'Innovation Impact: Addresses practical real-world challenges around Kanakambaram (Crossandra) flowers through creative, application-oriented design and technology-driven problem solving.',
  },
];

export const RESEARCH_INTERESTS = [
  'Artificial Intelligence and Machine Learning',
  'Generative AI',
  'Intelligent Monitoring Systems',
  'Real-World Automation',
  'Technology-Driven Innovation',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zyro-care',
    organization: 'Zyro Care',
    role: 'Chief Operating Officer (COO)',
    category: 'Leadership',
    locationOrContext: 'Healthcare Startup',
    timelineLabel: 'Leadership & Operations',
    summary:
      'As COO of Zyro Care, I contribute to startup operations, strategic execution and the development of digital healthcare services.',
    responsibilities: [
      'Translated business objectives into actionable operational strategies.',
      'Led recruitment and talent acquisition initiatives.',
      'Coordinated cross-functional teams and organisational activities.',
      'Supported product development and operational improvements.',
      'Contributed to strategic planning and startup growth initiatives.',
    ],
    contributions: [
      'Drove operational execution across digital healthcare service initiatives.',
      'Aligned cross-functional team collaboration with startup growth objectives.',
    ],
    focusAreas: ['Startup Operations', 'Strategic Execution', 'Healthcare Services'],
  },
  {
    id: 'iit-indore',
    organization: 'IIT Indore',
    role: 'Project Intern',
    category: 'Engineering',
    locationOrContext: 'Summer 2026',
    timelineLabel: 'Summer 2026 | Project Development',
    summary:
      "Worked on AgriDirect, a digital farmers' marketplace designed to connect farmers directly with buyers and improve agricultural market accessibility.",
    responsibilities: [
      'Developed an agricultural marketplace concept.',
      'Worked on practical technology applications in agriculture.',
      'Explored digital solutions for farmer-buyer connectivity.',
      'Gained project development and collaborative experience.',
    ],
    contributions: [
      'Built AgriDirect to bridge direct connectivity between farmers and buyers.',
      'Applied full-stack web development and database management to agricultural trading.',
    ],
    focusAreas: ['AgriDirect', 'Web Development', 'Project Development'],
  },
];

export const CAMPUS_ROLES: CampusRole[] = [
  {
    id: 'google-ambassador',
    title: 'Google Student Ambassador',
    period: '2026',
    description:
      'Representing Google initiatives and encouraging student engagement with technology and innovation.',
  },
  {
    id: 'gfg-ambassador',
    title: 'GeeksforGeeks Student Ambassador',
    period: '2026',
    description:
      'Supporting technical learning, developer engagement and knowledge-sharing initiatives.',
  },
  {
    id: 'guess-india',
    title: 'GUESS India Ambassador',
    period: '2025',
    description: 'Participating in student ambassador and engagement activities.',
  },
  {
    id: 'nss-coordinator',
    title: 'NSS Coordinator',
    period: '2024–2026',
    description:
      'Contributing to student coordination, organisational activities and community-oriented initiatives.',
  },
  {
    id: 'event-club',
    title: 'Event Management Club Coordinator',
    period: '2024–2026',
    description:
      'Supporting event planning, coordination, teamwork and execution.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'apollo-university',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'The Apollo University',
    period: '2024–2028',
    status: 'Pre-Final Year',
    scoreValue: '9.6 / 10',
    scoreLabel: 'CGPA',
    description:
      'Building a strong foundation across Artificial Intelligence, Machine Learning, Software Engineering, Database Management, Web Development, and System Design.',
  },
  {
    id: 'narayana-college',
    degree: 'Intermediate – MPC',
    institution: 'Narayana Junior College',
    period: '2022–2024',
    scoreValue: '959 / 1000',
    scoreLabel: 'Intermediate Score',
    highlight: 'EAMCET Rank: 11,016',
    description:
      'Focused on Mathematics, Physics, and Chemistry with strong analytical and quantitative problem-solving discipline.',
  },
  {
    id: 'infant-jesus',
    degree: 'Secondary School Certificate – SSC',
    institution: 'Infant Jesus EM High School',
    period: '2022',
    scoreValue: '575 / 600',
    scoreLabel: 'SSC Score',
    highlight: 'Mandal 2nd Rank',
    description:
      'Achieved Mandal 2nd Rank in Secondary School Certificate examinations.',
  },
];

export const ACADEMIC_INTERESTS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Software Engineering',
  'Database Management',
  'Web Development',
  'System Design',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming Languages',
    shortLabel: 'Languages',
    constellationName: 'Alpha Core',
    accent: '#96caf5',
    skills: [
      { name: 'Java', context: 'Object-oriented programming, DSA, and Java fundamentals', x: 14, y: 22 },
      { name: 'C', context: 'Procedural programming and core algorithmic foundations', x: 26, y: 15 },
    ],
  },
  {
    id: 'web-dev',
    category: 'Web Development',
    shortLabel: 'Web Dev',
    constellationName: 'Orbital Web',
    accent: '#d9e7fa',
    skills: [
      { name: 'HTML5', context: 'Semantic structure for modern web interfaces', x: 12, y: 50 },
      { name: 'CSS3', context: 'Responsive layouts, typography, and visual styling', x: 23, y: 60 },
      { name: 'JavaScript', context: 'Interactive logic, CropGPT, and Path Finding Visualizer', x: 35, y: 53 },
      { name: 'React.js', context: 'Component architecture powering CropGPT and AgriDirect', x: 27, y: 74 },
    ],
  },
  {
    id: 'ai-ml',
    category: 'Artificial Intelligence & Machine Learning',
    shortLabel: 'AI & ML',
    constellationName: 'Neural Nebula',
    accent: '#9ad8aa',
    skills: [
      { name: 'Machine Learning', context: 'Intelligent models and pattern-driven systems', x: 46, y: 24 },
      { name: 'Generative AI', context: 'Building generative workflows including CropGPT', x: 58, y: 16 },
      { name: 'AI Agents', context: 'Autonomous and task-oriented agent design', x: 70, y: 24 },
      { name: 'Prompt Engineering', context: 'Structured conditioning for reliable LLM outputs', x: 56, y: 36 },
      { name: 'AI-powered App Dev', context: 'End-to-end integration of AI into web products', x: 69, y: 40 },
    ],
  },
  {
    id: 'ai-apis',
    category: 'AI Platforms & APIs',
    shortLabel: 'AI APIs',
    constellationName: 'Helios Link',
    accent: '#8fd0ff',
    skills: [
      { name: 'OpenAI API', context: 'Integrating OpenAI models into intelligent applications', x: 84, y: 20 },
      { name: 'Google Gemini API', context: 'Building multimodal and conversational AI experiences', x: 89, y: 34 },
    ],
  },
  {
    id: 'databases',
    category: 'Database Management',
    shortLabel: 'Databases',
    constellationName: 'Data Vault',
    accent: '#ead8b5',
    skills: [
      { name: 'MySQL', context: 'Relational database management and persistence', x: 48, y: 62 },
      { name: 'Database Design', context: 'Structured schemas supporting projects like AgriDirect', x: 58, y: 72 },
      { name: 'SQL', context: 'Querying, indexing, and managing structured datasets', x: 46, y: 80 },
    ],
  },
  {
    id: 'tools',
    category: 'Development Tools',
    shortLabel: 'Tools',
    constellationName: 'Telemetry Rig',
    accent: '#b7e0ff',
    skills: [
      { name: 'Git', context: 'Distributed version control workflows', x: 70, y: 62 },
      { name: 'GitHub', context: 'Repository hosting and collaboration (github.com/kushitha23)', x: 81, y: 56 },
      { name: 'Visual Studio Code', context: 'Primary development environment', x: 90, y: 66 },
      { name: 'Figma', context: 'Interface prototyping and visual planning', x: 80, y: 74 },
      { name: 'MS Office', context: 'Documentation, spreadsheets, and presentations', x: 88, y: 84 },
    ],
  },
  {
    id: 'competencies',
    category: 'Core Competencies',
    shortLabel: 'Core Skills',
    constellationName: 'Axiom Belt',
    accent: '#cad5e3',
    skills: [
      { name: 'Problem Solving', context: 'Analytical breakdown of real-world engineering challenges', x: 16, y: 88 },
      { name: 'Analytical Thinking', context: 'Structured reasoning across algorithms and research', x: 29, y: 90 },
      { name: 'DSA', context: 'Data Structures & Algorithms applied in visualizers and code', x: 41, y: 92 },
      { name: 'System Design', context: 'Fundamentals of scalable modular architecture', x: 54, y: 89 },
      { name: 'Communication', context: 'Clear technical and stakeholder collaboration', x: 66, y: 90 },
      { name: 'Team Collaboration', context: 'Cross-functional teamwork across projects and clubs', x: 77, y: 89 },
      { name: 'Leadership', context: 'COO at Zyro Care and Ambassador initiatives', x: 62, y: 82 },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'isro-hrdd',
    index: '01',
    title: 'ISRO – HRDD, SDSC SHAR',
    issuer: 'Satish Dhawan Space Centre, ISRO',
    category: 'Space & Research',
    highlightMetric: 'Selected Intern',
    description:
      'Selected for an internship opportunity at the Human Resources Development Division (HRDD), Satish Dhawan Space Centre, ISRO.',
  },
  {
    id: 'nxtwave-buildathon',
    index: '02',
    title: 'NxtWave State-Level Buildathon',
    issuer: 'NxtWave',
    category: 'Competition',
    highlightMetric: 'Top 1,000 / 60,000 (Top 1.67%)',
    description:
      'Achieved a position among the Top 1,000 ideas out of 60,000 participants, placing within the top 1.67%.',
  },
  {
    id: 'tech-competition',
    index: '03',
    title: 'Technical Competition – Second Prize',
    issuer: 'Technical Competition',
    category: 'Competition',
    highlightMetric: '2nd Prize',
    description:
      'Secured second prize in a technical competition, recognising technical creativity and problem-solving.',
  },
  {
    id: 'rockfall-expo',
    index: '04',
    title: 'AI-Based Rockfall Prediction System',
    issuer: 'Project Expo',
    category: 'Innovation',
    highlightMetric: 'Financial Support Offer',
    description:
      'Presented the project at a Project Expo and received an offer of financial support for further development.',
  },
  {
    id: 'research-innovation',
    index: '05',
    title: 'Research & Innovation',
    issuer: 'EmotiFridge, Fake News Detection & FlowerPick',
    category: 'Space & Research',
    highlightMetric: '2 Papers & Patent',
    description:
      'Contributed to research and innovation through the EmotiFridge and AI/ML-Based Fake News Detection in Social Media research papers, along with the FlowerPick patent.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'genai-mastery',
    index: '01',
    title: 'GenAI Mastery Workshop',
    issuer: 'OpenAI × NxtWave | IIT Madras Research Park',
    focus: 'Focus: Generative AI and Agentic AI.',
  },
  {
    id: 'tcs-ion',
    index: '02',
    title: 'TCS iON Career Edge – Young Professional',
    issuer: 'Tata Consultancy Services',
    focus: 'Focus: Professional and career development.',
  },
  {
    id: 'java-cursa',
    index: '03',
    title: 'Java for Beginners',
    issuer: 'Cursa',
    focus: 'Focus: Java programming fundamentals.',
  },
  {
    id: 'python-oneroadmap',
    index: '04',
    title: 'Python Certification',
    issuer: 'OneRoadmap',
    focus: 'Focus: Python programming.',
  },
];

export const RECOGNITION_AND_COMMUNITY = [
  'Google Student Ambassador – 2026',
  'GeeksforGeeks Student Ambassador – 2026',
  'GUESS India Ambassador – 2025',
];
