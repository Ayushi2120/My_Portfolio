export interface SkillItem {
  name: string;
  icon: string;
  width: number;
  level: string;
  score: number;
}

export type WorkCategory =
  | 'ALL'
  | 'AR/VR'
  | 'UI/UX'
  | '3D & DIGITAL ART'
  | 'AI';

export const WORK_CATEGORIES: WorkCategory[] = [
  'ALL',
  'AR/VR',
  'UI/UX',
  '3D & DIGITAL ART',
  'AI',
];

export interface ProjectItem {
  id: 'echo' | 'nutri';
  number: string;
  categoryLabel: string;
  categories: WorkCategory[];
  tags: string[];
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  previewImage: string;
  modalTitle: string;
  modalTagline: string;
  keyFeatures: string[];
  modalTechStack: string[];
  demoVideo: string;
  githubUrl: string;
}

export interface ShowcaseMediaItem {
  id: string;
  label: string;
  category: string;
  categories: WorkCategory[];
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  type: 'video' | 'image';
  src: string;
  poster?: string;
}

export interface CertificationItem {
  id: string;
  emoji: string;
  title: string;
  issuer: string;
  assetPath: string;
  isPdf?: boolean;
}

export interface SocialItem {
  platform: string;
  handle: string;
  description: string;
  url: string;
  accent: 'ig' | 'li' | 'gh' | 'yt';
}

export const HERO_DATA = {
  firstName: 'AYUSHI',
  lastName: 'PADHY',
  title: 'AR/VR DEVELOPER | AI ENTHUSIAST | UI/UX DESIGNER',
  headlineLine1Prefix: 'Building ',
  headlineLine1Accent: 'Immersive',
  headlineLine1Suffix: ' Experiences.',
  headlineLine2Prefix: 'Exploring ',
  headlineLine2Accent: 'Intelligent',
  headlineLine2Suffix: ' Technologies.',
  intro:
    "I'm a Computer Science Engineering student passionate about AR/VR development, AI-powered technologies and creative digital experiences.",
  photo: '/images/ayushi-cutout.png',
};

export const ABOUT_DATA = {
  headingPrefix: 'About',
  headingAccent: 'Me',
  paragraphs: [
    'Hello! I am Ayushi Sachindra Padhy, a third-year Computer Science Engineering student at Ajeenkya DY Patil University, Pune.',
    'My work spans Unity and VR/AR development, WebXR experiments, AI-powered applications, and frontend development. I also enjoy drawing, painting, and exploring visual design, bringing both technical thinking and creativity into the products I build.',
    'I believe great technology should not only work well but also feel intuitive, engaging, and accessible.',
  ],
  education: {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Ajeenkya DY Patil University, Pune',
  },
  tags: ['Unity', 'AR / VR', 'WebXR', 'AI Applications', 'UI/UX Design'],
  projectVisuals: [
    { title: 'Echo Hunt', label: 'Spatial Audio XR', src: '/videos/echohunt.mp4#t=1' },
    { title: 'NutriLens AR', label: 'AR Foundation', src: '/videos/NutriLens.mp4#t=1' },
    { title: 'Chemistry Lab VR', label: 'Unity VR', src: '/showcase/chemistry_lab.mp4#t=2' },
    { title: 'Phantum Slash AR', label: 'WebAR', src: '/showcase/phantum_slash.mp4#t=1' },
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  { name: 'AR / VR Development', icon: '⬡', width: 50, level: 'Intermediate', score: 95 },
  { name: 'Unity / Unreal Engine', icon: '◈', width: 50, level: 'Intermediate', score: 90 },
  { name: 'WebXR', icon: '◉', width: 0, level: 'Beginner', score: 88 },
  { name: 'UI/UX Design', icon: '⬙', width: 80, level: 'Proficient', score: 92 },
  { name: '3D Modeling / Blender', icon: '▣', width: 40, level: 'Beginner', score: 85 },
  { name: 'JAVA', icon: '⬢', width: 60, level: 'PROFICIENT', score: 80 },
  { name: 'C#', icon: '◆', width: 50, level: 'Intermediate', score: 87 },
  { name: 'AI-assisted development', icon: '⬟', width: 95, level: 'ADVANCED', score: 83 },
  { name: 'Spatial Audio', icon: '◆', width: 60, level: 'Intermediate', score: 87 },
];

export interface SkillCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; level: string; width: number; icon: string }[];
}

export const SKILL_CATEGORIES_DATA: SkillCategoryGroup[] = [
  {
    id: 'ar-vr',
    title: 'AR/VR DEVELOPMENT',
    subtitle: 'Spatial computing & real-time XR environments',
    items: [
      { name: 'AR / VR Development', level: 'Intermediate', width: 50, icon: '⬡' },
      { name: 'Unity', level: 'Proficient', width: 80, icon: '◈' },
      { name: 'WebXR', level: 'Proficient', width: 80, icon: '◉' },
      { name: 'AR Foundation', level: 'Proficient', width: 80, icon: '▣' },
      { name: 'Spatial Audio', level: 'Intermediate', width: 60, icon: '◆' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & EMERGING TECHNOLOGIES',
    subtitle: 'Intelligent workflows & augmented engineering',
    items: [
      { name: 'AI-assisted development', level: 'ADVANCED', width: 95, icon: '⬟' },
    ],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX & DESIGN',
    subtitle: 'Human-centered & futuristic interfaces',
    items: [
      { name: 'UI/UX Design', level: 'Proficient', width: 80, icon: '⬙' },
      { name: 'Mobile & Interactive Prototyping', level: 'Proficient', width: 80, icon: '◉' },
    ],
  },
  {
    id: 'programming',
    title: 'PROGRAMMING & DEVELOPMENT',
    subtitle: 'Core languages & web foundations',
    items: [
      { name: 'C#', level: 'Proficient', width: 80, icon: '◆' },
      { name: 'JAVA', level: 'Beginner', width: 30, icon: '⬢' },
      { name: 'HTML & CSS', level: 'Intermediate', width: 60, icon: '▣' },
    ],
  },
];

export const TECH_ORBS = [
  'Unity',
  'WebXR',
  'AR Foundation',
  'Spatial Audio',
  'UI/UX',
  'C#',
  'HTML & CSS',
  'AI Workflows',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'echo',
    number: '01',
    categoryLabel: 'AR/VR',
    categories: ['AR/VR'],
    tags: ['AI', 'MOBILE', 'HEALTH'],
    title: 'Echo Hunt',
    subtitle: 'Spatial Audio XR Experience',
    description:
      'An immersive spatial-audio experience where players navigate virtual space using directional sound cues to locate hidden objects, enhancing auditory interaction in XR environments.',
    tech: ['Unity', 'C#', 'Spatial Audio', 'AR'],
    previewImage: '/showcase/echo_interior.png',
    modalTitle: 'ECHO HUNT',
    modalTagline: '"Follow the echoes, uncover the unseen."',
    keyFeatures: [
      'Real-time 3D spatial audio',
      'Interactive XR environment',
      'Audio-guided exploration',
      'Hidden object mechanics',
      'Immersive UI/UX',
      'Accessibility-focused gameplay',
    ],
    modalTechStack: ['Unity', 'C#', 'XR Interaction Toolkit', 'Spatial Audio SDK', 'Blender'],
    demoVideo: '/videos/echohunt.mp4',
    githubUrl: 'https://github.com/Ayushi2120/Echo-Hunt-SpatialAudio',
  },
  {
    id: 'nutri',
    number: '02',
    categoryLabel: 'AR/VR',
    categories: ['AR/VR'],
    tags: ['WEB', 'UI/UX', 'DESIGN'],
    title: 'NutriLens AR',
    subtitle: 'Smart Nutrition Analysis System',
    description:
      'An AI-powered nutrition analysis application that identifies food items and provides intelligent dietary insights through image-based recognition and health-focused recommendations.',
    tech: ['Unity3D', 'C#', 'Blender', 'AR Foundation'],
    previewImage: '/showcase/nutrilens_ui.png',
    modalTitle: 'NUTRILENS AR',
    modalTagline: '"See your food. Understand your nutrition."',
    keyFeatures: [
      'AI-powered food recognition',
      'Marker-based AR visualization',
      'Real-time nutrition insights',
      'Calories & macronutrient analysis',
      'Interactive 3D food models',
      'Health-focused recommendations',
    ],
    modalTechStack: ['Unity', 'C#', 'AR Foundation', 'Blender', 'AI Vision'],
    demoVideo: '/videos/NutriLens.mp4',
    githubUrl: 'https://github.com/Ayushi2120/NutriLens_AR',
  },
];

export const SHOWCASE_REEL_DATA: ShowcaseMediaItem[] = [
  {
    id: 'chemistry-lab',
    label: 'Chemistry Lab VR',
    category: 'AR/VR · VR Simulation',
    categories: ['AR/VR'],
    description:
      'Interactive virtual reality chemistry laboratory featuring procedural color-blending shaders, flame tests, and hands-on lab apparatus.',
    tech: ['Unity', 'C#', 'VR', 'Shaders'],
    liveUrl: 'https://labverse-flame-test.vercel.app/',
    githubUrl: 'https://github.com/Ayushi2120/LabVerse-FlameTestVR',
    type: 'video',
    src: '/showcase/chemistry_lab.mp4',
  },
  {
    id: 'phantum-slash',
    label: 'Phantom Slash AR',
    category: 'AR/VR',
    categories: ['AR/VR'],
    description:
      'Real-time gesture-controlled WebAR horror survival game using MediaPipe Hands webcam tracking to slash spectral phantoms.',
    tech: ['MediaPipe Hands', 'HTML5 Canvas', 'JavaScript', 'WebAR'],
    liveUrl: 'https://ayushi2120.github.io/Phantum_Slash/',
    githubUrl: 'https://github.com/Ayushi2120/Phantum_Slash/',
    type: 'video',
    src: '/showcase/phantum_slash.mp4',
  },
  {
    id: 'spatial-panorama',
    label: '360° Spatial Panorama',
    category: 'AR/VR',
    categories: ['AR/VR'],
    description:
      'Equirectangular 360-degree spatial environment artwork designed for immersive skyboxes and virtual reality scene backdrops.',
    tech: ['360° Art', 'Environment', 'XR Skybox'],
    liveUrl: 'https://ayushi2120.github.io/Basic_360/',
    githubUrl: 'https://github.com/Ayushi2120/Basic_360/',
    type: 'image',
    src: '/showcase/spatial_panorama.png',
  },
  {
    id: 'mass-spring',
    label: 'Mass Spring – Oscillations and Spring Constant',
    category: 'AR/VR · Unity Physics',
    categories: ['AR/VR'],
    description:
      'Interactive Unity physics simulation demonstrating mass-spring oscillation dynamics, Hooke’s law behavior, and spring constant experimentation.',
    tech: ['Unity', 'C#', 'Physics', '3D'],
    githubUrl:
      'https://github.com/Ayushi2120/Mass-Spring-Oscillations-and-Spring-Constant-Unity',
    type: 'video',
    src: '/showcase/mass_spring.mov',
  },
  {
    id: 'smart-dental-care',
    label: 'Smart Dental Care',
    category: 'AI',
    categories: ['AI'],
    description:
      'AI-powered dental care assistant platform featuring interactive UI, intelligent oral health guidance, and responsive modern design.',
    tech: ['AI', 'Health', 'Web App', 'Gemini'],
    liveUrl: 'https://smart-dental-care-silk.vercel.app/',
    githubUrl: 'https://github.com/Ayushi2120/smart-dental-care',
    type: 'video',
    src: '/showcase/dental_website.mp4',
    poster: '/showcase/smart_dental_care.jpg',
  },
  {
    id: 'moodify-ui',
    label: 'Moodify',
    category: 'AI',
    categories: ['AI'],
    description:
      'AI-powered mental wellness companion featuring MindBot conversational support, emotional pattern tracking, and an interactive web interface.',
    tech: ['AI', 'MindBot', 'Web App', 'Interactive UI'],
    type: 'video',
    src: '/showcase/moodify_ui.mp4',
  },
  {
    id: 'food-app-ui',
    label: 'Food App UI Design',
    category: 'UI/UX',
    categories: ['UI/UX'],
    description:
      'Interactive mobile food ordering UI/UX prototype showcasing smooth micro-interactions, visual hierarchy, and modern mobile navigation.',
    tech: ['UI/UX', 'Mobile Design', 'Prototyping', 'Motion'],
    type: 'video',
    src: '/showcase/food_app_ui.mp4',
  },
  {
    id: 'dragon-anim',
    label: 'Dragon Animation',
    category: '3D & DIGITAL ART',
    categories: ['3D & DIGITAL ART'],
    description:
      'Rigged 3D mythological dragon animation study demonstrating wing flap kinematics, spine articulation, and textured lighting in Blender.',
    tech: ['Blender', '3D Rigging', 'Animation', 'Lighting'],
    type: 'video',
    src: '/showcase/dragon_animation.mp4',
    poster: '/showcase/dragon_render.png',
  },
  {
    id: '3d-dice',
    label: '3D Dice',
    category: '3D & DIGITAL ART',
    categories: ['3D & DIGITAL ART'],
    description:
      'Blender rigid-body physics simulation exploring gravity, rotational inertia, bounce restitution, and surface collision dynamics.',
    tech: ['Blender', 'Rigid-Body Physics', '3D Modeling'],
    type: 'video',
    src: '/showcase/3d_dice.mp4',
  },
  {
    id: 'uv-sphere',
    label: 'UV Sphere',
    category: '3D & DIGITAL ART',
    categories: ['3D & DIGITAL ART'],
    description:
      'Procedural vertex displacement and UV shader study animating harmonic surface waves along mesh normals in 3D space.',
    tech: ['Blender', 'UV Shaders', 'Procedural 3D'],
    type: 'video',
    src: '/showcase/uv_sphere.mp4',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'azure',
    emoji: '☁️',
    title: 'AI-900 Azure AI Fundamentals',
    issuer: 'Microsoft Certified',
    assetPath: '/Certifications/Azure.png',
  },
  {
    id: 'AZ-900',
    emoji: '🤖',
    title: 'AZ-900 Azure AI Fundamentals',
    issuer: 'Microsoft Certified',
    assetPath: '/Certifications/AZ-900.png',
  },
  {
    id: 'hackathon',
    emoji: '🏆',
    title: 'Champions of Code Hackathon 2025',
    issuer: 'Microsoft Participation Certificate',
    assetPath: '/Certifications/Hackerthon.png',
  },
  {
    id: 'g2G',
    emoji: '🏆',
    title: 'Power Bi Offer Letter',
    issuer: 'g2G',
    assetPath: '/Certifications/offer_Letter.pdf',
    isPdf: true,
  },
  {
    id: 'pmi',
    emoji: '📋',
    title: 'PMI Project Management Ready',
    issuer: 'Project Management Institute',
    assetPath: '/Certifications/Management.png',
  },
  {
    id: 'communication',
    emoji: '💬',
    title: 'Professional Communication',
    issuer: 'Pearson & Certiport',
    assetPath: '/Certifications/PFCommunication.png',
  },
  {
    id: 'genai',
    emoji: '🧠',
    title: 'Generative AI Workshop',
    issuer: 'GenAI & RAG Applications',
    assetPath: '/Certifications/GEN_AI.png',
  },
  {
    id: 'powerbi',
    emoji: '📊',
    title: 'Power BI Workshop',
    issuer: 'Interactive Dashboards',
    assetPath: '/Certifications/PowerBi.png',
  },
  {
    id: 'ai',
    emoji: '🤖',
    title: 'Artificial Intelligence',
    issuer: 'AI & Emerging Technologies',
    assetPath: '/Certifications/AI.png',
  },
  {
    id: 'cyber',
    emoji: '🔐',
    title: 'Cyber Aware Yuva Program',
    issuer: 'Ministry of Electronics & IT',
    assetPath: '/Certifications/Cyber.png',
  },
  {
    id: 'LearnKey',
    emoji: '📋',
    title: 'Professional Communication',
    issuer: 'LearnKey :Certificate of Completion',
    assetPath: '/Certifications/Communications.png',
  },
];

export const APPLIED_SKILLS_DATA: CertificationItem[] = [
  {
    id: 'azureai',
    emoji: '🤖',
    title: 'Create an Intelligent Document Processing Solution',
    issuer: 'Azure AI Document Intelligence',
    assetPath: '/Applied Skills/AzureAI.png',
  },
  {
    id: 'automate',
    emoji: '⚡',
    title: 'Create and Manage Automated Processes',
    issuer: 'Power Automate',
    assetPath: '/Applied Skills/Power_Automate.png',
  },
  {
    id: 'powerapps',
    emoji: '📱',
    title: 'Create and Manage Canvas Apps',
    issuer: 'Power Apps',
    assetPath: '/Applied Skills/Power_Apps.png',
  },
  {
    id: 'azuretasks',
    emoji: '☁️',
    title: 'Get Started with Azure Management Tasks',
    issuer: 'Microsoft Azure',
    assetPath: '/Applied Skills/Azure_Tasks.png',
  },
  {
    id: 'csharp',
    emoji: '💻',
    title: 'Get Started with Classes, Properties & Methods',
    issuer: 'C# Fundamentals',
    assetPath: '/Applied Skills/CSharp.png',
  },
  {
    id: 'entra',
    emoji: '🔐',
    title: 'Get Started with Identities & Access',
    issuer: 'Microsoft Entra',
    assetPath: '/Applied Skills/Microsoft_Entra.png',
  },
  {
    id: 'copilot',
    emoji: '🛡️',
    title: 'Prepare Security & Compliance',
    issuer: 'Microsoft 365 Copilot',
    assetPath: '/Applied Skills/Copilot.png',
  },
];

export const SOCIAL_DATA: SocialItem[] = [
  {
    platform: 'Instagram',
    handle: '@rii_.arts21',
    description: 'Personal Art & Creativity',
    url: 'https://www.instagram.com/rii_.arts21',
    accent: 'ig',
  },
  {
    platform: 'Instagram',
    handle: '@virtualforge.studio',
    description: 'VirtualForge Studio Official',
    url: 'https://www.instagram.com/virtualforge.studio',
    accent: 'ig',
  },
  {
    platform: 'LinkedIn',
    handle: 'Ayushi Padhy',
    description: 'Professional Network',
    url: 'https://www.linkedin.com/in/ayushi-padhy-a49762332',
    accent: 'li',
  },
  {
    platform: 'GitHub',
    handle: '@Ayushi2120',
    description: 'Open Source & Code',
    url: 'https://github.com/Ayushi2120',
    accent: 'gh',
  },
  {
    platform: 'YouTube',
    handle: '@VirtualForgeStudio21',
    description: 'VirtualForge Studio Channel',
    url: 'http://www.youtube.com/@VirtualForgeStudio21',
    accent: 'yt',
  },
  {
    platform: 'YouTube',
    handle: '@ayushi2106',
    description: 'Personal Channel',
    url: 'https://www.youtube.com/@ayushi2106',
    accent: 'yt',
  },
];

export const CONTACT_DATA = {
  headingPrefix: 'Ready to Build Something',
  headingAccent: 'Extraordinary?',
  introText:
    "Whether you're looking for an AR/VR developer, a UI/UX designer, or a creative collaborator — I'm always open to new dimensions of possibility. Let's create something the world hasn't seen yet.",
  connectBtnLabel: '💬 CONNECT WITH ME',
  quickLinks: [
    { label: 'LinkedIn →', url: 'https://www.linkedin.com/in/ayushi-padhy-a49762332' },
    { label: 'GitHub →', url: 'https://github.com/Ayushi2120' },
    { label: 'Instagram →', url: 'https://www.instagram.com/virtualforge.studio' },
  ],
  email: 'ayushipadhy21@gmail.com',
  whatsapp: '+91 9619711474',
  call: '+91 9175025958',
  location: 'India • Available Globally',
  openFor: 'Internships • Jobs • Part-Time Jobs',
  resumePath: '/resume/Resume.pdf',
};
