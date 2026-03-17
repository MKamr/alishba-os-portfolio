export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  impact: string;
  techStack: string[];
  link?: string;
}

export interface SkillNode {
  id: string;
  name: string;
  category: 'llm' | 'ml' | 'mlops' | 'robotics';
  x: number;
  y: number;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent: boolean;
  responsibilities: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface Award {
  id: string;
  title: string;
  description: string;
  type: 'award' | 'certification' | 'score';
  issuer?: string;
}

export const projects: Project[] = [
  {
    id: 'x-ai-agent',
    name: 'X AI Agent',
    category: 'LLM Projects',
    description:
      'A fully autonomous Twitter agent that drafts content, posts on schedule, monitors engagement, and analyzes performance metrics. Built with LangChain and OpenAI function calling.',
    impact:
      'Automated an entire Twitter presence. Drafts, posts, monitors, and analyzes, all without touching the app.',
    techStack: ['LangChain', 'OpenAI', 'Twitter API', 'Python', 'Redis'],
  },
  {
    id: 'bpac-ai-ide',
    name: 'BPac AI IDE',
    category: 'LLM Projects',
    description:
      'An AI-powered IDE extension for Solidity developers. Provides inline suggestions, real-time error detection, and automated code review using a fine-tuned LLM.',
    impact:
      'Cut Solidity developer errors in half with inline AI suggestions and real-time error detection.',
    techStack: ['LLM', 'Solidity', 'VS Code API', 'TypeScript', 'RAG'],
  },
  {
    id: 'transcrypt-ai',
    name: 'Transcrypt AI',
    category: 'LLM Projects',
    description:
      'Real-time meeting transcription and translation tool for China-UAE cross-border teams. Transcribes audio, translates between Mandarin and English, and generates meeting minutes.',
    impact:
      'Solved the China-UAE language barrier in meetings. Transcribes, translates, and writes the minutes automatically.',
    techStack: ['Whisper', 'GPT-4', 'LangChain', 'FastAPI', 'WebSocket'],
  },
  {
    id: 'codebot',
    name: 'CodeBot',
    category: 'Tools',
    description:
      'A conversational assistant for developers that indexes entire GitHub and GitLab repositories. Answers questions about codebases using RAG over repository contents.',
    impact:
      'Made developers 40 percent faster at navigating large codebases on GitHub and GitLab.',
    techStack: ['RAG', 'LlamaIndex', 'GitHub API', 'GitLab API', 'Python'],
  },
  {
    id: 'fake-news-detector',
    name: 'Fake News Detector',
    category: 'ML Projects',
    description:
      'A browser extension and web app that lets anyone fact-check a headline in seconds. Uses an ML classifier trained on a labeled dataset of news articles.',
    impact:
      'Lets anyone fact-check a headline in seconds. 10 plus downloads in the first week.',
    techStack: ['Scikit-learn', 'NLP', 'Flask', 'Chrome Extension', 'Python'],
  },
  {
    id: 'chatbot-aurpay',
    name: 'Chatbot for Aurpay',
    category: 'LLM Projects',
    description:
      'A 24/7 customer support chatbot for Aurpay that handles billing, account, and technical questions. Runs on a hybrid of GPT and Llama models with a fallback escalation system.',
    impact:
      'Handles customer questions 24 hours a day using GPT and Llama.',
    techStack: ['GPT-4', 'Llama', 'LangChain', 'FastAPI', 'PostgreSQL'],
  },
];

export const projectCategories = ['LLM Projects', 'ML Projects', 'Tools', 'Research'];

export const skillNodes: SkillNode[] = [
  { id: 'langchain', name: 'LangChain', category: 'llm', x: 80, y: 60 },
  { id: 'llamaindex', name: 'LlamaIndex', category: 'llm', x: 200, y: 40 },
  { id: 'rag', name: 'RAG', category: 'llm', x: 140, y: 120 },
  { id: 'prompt-eng', name: 'Prompt Engineering', category: 'llm', x: 300, y: 80 },
  { id: 'agentic', name: 'Agentic Workflows', category: 'llm', x: 60, y: 170 },
  { id: 'function-calling', name: 'Function Calling', category: 'llm', x: 240, y: 160 },
  { id: 'pytorch', name: 'PyTorch', category: 'ml', x: 420, y: 60 },
  { id: 'tensorflow', name: 'TensorFlow', category: 'ml', x: 540, y: 40 },
  { id: 'sklearn', name: 'Scikit-learn', category: 'ml', x: 480, y: 120 },
  { id: 'huggingface', name: 'Hugging Face', category: 'ml', x: 380, y: 150 },
  { id: 'bilstm', name: 'Bi-LSTM', category: 'ml', x: 560, y: 130 },
  { id: 'gru', name: 'GRU', category: 'ml', x: 500, y: 190 },
  { id: 'cicd', name: 'CI/CD', category: 'mlops', x: 100, y: 280 },
  { id: 'docker', name: 'Docker', category: 'mlops', x: 220, y: 260 },
  { id: 'experiment-tracking', name: 'Experiment Tracking', category: 'mlops', x: 160, y: 340 },
  { id: 'llmops', name: 'LLMOps', category: 'mlops', x: 300, y: 300 },
  { id: 'canary', name: 'Canary Releases', category: 'mlops', x: 60, y: 350 },
  { id: 'monitoring', name: 'Monitoring', category: 'mlops', x: 260, y: 370 },
  { id: 'mechatronics', name: 'Mechatronics', category: 'robotics', x: 440, y: 280 },
  { id: 'robot-design', name: 'Robot Design', category: 'robotics', x: 560, y: 260 },
  { id: 'automation', name: 'Automation', category: 'robotics', x: 500, y: 340 },
  { id: 'cad', name: 'CAD', category: 'robotics', x: 400, y: 360 },
];

export const skillCategories: Record<string, { label: string; color: string }> = {
  llm: { label: 'LLMs', color: '#0FFFD4' },
  ml: { label: 'Machine Learning', color: '#B16FFF' },
  mlops: { label: 'MLOps', color: '#FF6B6B' },
  robotics: { label: 'Robotics', color: '#FFB347' },
};

export const experiences: Experience[] = [
  {
    id: 'aio',
    role: 'AI Engineer',
    company: 'AIO Technology LLC',
    location: 'Dubai (Remote)',
    period: 'Feb 2024 - Present',
    isCurrent: true,
    responsibilities: [
      'Build production RAG systems and LLM agents for enterprise clients.',
      'Design and deploy conversational AI chatbots handling real customer traffic.',
      'Implement agentic workflows with LangChain and function calling.',
      'Develop real-time transcription and translation pipelines for cross-border teams.',
      'Set up LLMOps monitoring, evaluation, and deployment pipelines.',
    ],
  },
  {
    id: 'air-uni-ra',
    role: 'ML Research Assistant',
    company: 'Air University',
    location: 'Islamabad',
    period: 'Feb 2024 - Jul 2024',
    isCurrent: false,
    responsibilities: [
      "Research early detection of Parkinson's disease using deep learning.",
      'Implement Bi-LSTM and GRU hybrid models on multi-modal brain signal data.',
      'Process and analyze EEG and gait sensor datasets.',
      'Write and present thesis findings to the faculty review board.',
    ],
  },
  {
    id: 'mobilink',
    role: 'IT Support Engineer',
    company: 'Mobilink Bank',
    location: 'Islamabad',
    period: 'Jul 2023 - Jan 2024',
    isCurrent: false,
    responsibilities: [
      'Managed IT infrastructure and resolved technical issues across the organization.',
      'Supported network systems, servers, and endpoint security.',
      'Provided technical support for banking software and internal tools.',
    ],
  },
];

export const education: Education[] = [
  {
    id: 'ms-ai',
    degree: 'MS Artificial Intelligence',
    institution: 'Air University',
    period: '2023 - 2025',
  },
  {
    id: 'bs-mechatronics',
    degree: 'BS Mechatronics (Robotics)',
    institution: 'Air University',
    period: '2017 - 2022',
  },
];

export const awards: Award[] = [
  {
    id: 'ignite',
    title: 'IGNITE National Technology Fund',
    description:
      'My car painting robot was selected for national funding out of 20 plus competing projects.',
    type: 'award',
  },
  {
    id: 'robotics-comp',
    title: 'Runner-up Robotics Competition',
    description: 'Air University, Islamabad.',
    type: 'award',
  },
  {
    id: 'ielts',
    title: 'IELTS 8.0 / 9.0',
    description: 'International English Language Testing System.',
    type: 'score',
  },
  {
    id: 'ml-stanford',
    title: 'Machine Learning Specialization',
    description: 'Stanford University via Coursera.',
    type: 'certification',
    issuer: 'Stanford University via Coursera',
  },
  {
    id: 'python-ibm',
    title: 'Python for Data Science AI and Development',
    description: 'IBM via Coursera.',
    type: 'certification',
    issuer: 'IBM via Coursera',
  },
  {
    id: 'mlops-bootcamp',
    title: 'Complete MLOps Bootcamp',
    description: 'KrishAI Technologies via Udemy.',
    type: 'certification',
    issuer: 'KrishAI Technologies via Udemy',
  },
];

export const aboutParagraphs = [
  'I started building robots. Literally. My final year project was a car painting robot that won IGNITE national funding. I spent 5 years learning how machines move.',
  'Then I got curious about machines that think. I crossed into AI and never looked back. Right now I am building production chatbots used by real people, working remotely for a company in Dubai.',
  'I am also finishing a master\'s thesis on detecting Parkinson\'s disease early using deep learning on brain signals. I want to build AI that actually helps people.',
];

export const stats = [
  { label: 'Years in AI', value: '2+' },
  { label: 'Projects Shipped', value: '10+' },
  { label: 'Medical AI Thesis', value: '1' },
  { label: 'IELTS Score', value: '8.0' },
];

export const bootLines = [
  'Alishba OS v2.0 booting...',
  'Loading neural systems...',
  'Mounting experience modules...',
  'Initializing AI core...',
  'Welcome, Alishba.',
];

export type AppId =
  | 'terminal'
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'research'
  | 'awards'
  | 'contact';

export interface AppDefinition {
  id: AppId;
  title: string;
  icon: string;
  defaultWidth: number;
  defaultHeight: number;
}

export const apps: AppDefinition[] = [
  { id: 'terminal', title: 'Terminal', icon: 'Terminal', defaultWidth: 650, defaultHeight: 420 },
  { id: 'about', title: 'About', icon: 'User', defaultWidth: 700, defaultHeight: 480 },
  { id: 'projects', title: 'Projects', icon: 'FolderOpen', defaultWidth: 780, defaultHeight: 520 },
  { id: 'skills', title: 'Skills', icon: 'Cpu', defaultWidth: 700, defaultHeight: 450 },
  { id: 'experience', title: 'Experience', icon: 'Briefcase', defaultWidth: 600, defaultHeight: 500 },
  { id: 'research', title: 'Research', icon: 'Brain', defaultWidth: 650, defaultHeight: 500 },
  { id: 'awards', title: 'Awards', icon: 'Trophy', defaultWidth: 650, defaultHeight: 480 },
  { id: 'contact', title: 'Contact', icon: 'Mail', defaultWidth: 500, defaultHeight: 420 },
];
