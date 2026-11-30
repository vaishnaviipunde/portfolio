export type ProjectCategory =
  | 'All'
  | 'NLP & GenAI'
  | 'Full-Stack AI'
  | 'Security & DevTools'
  | 'Data Analytics & Excel'
  | 'BI & Power BI';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface FeatureBar {
  name: string;
  importance: number; // 0 to 100
}

export type ProjectFilterTab = 'All' | 'Data & BI' | 'AI & ML';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  filterGroup: Exclude<ProjectFilterTab, 'All'>;
  summary: string;
  problem: string;
  approach: string;
  impact: string;
  metrics: ProjectMetric[];
  tags: string[];
  featureBars: FeatureBar[];
  githubUrl?: string;
  liveUrl?: string;
  downloadUrl?: string;
  downloadLabel?: string;
  imageUrl?: string;
  accentColor: 'cyan' | 'emerald' | 'violet' | 'amber';
}

export interface SkillGroup {
  title: string;
  description: string;
  icon: 'brain' | 'database' | 'chart' | 'server' | 'code' | 'wrench';
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  highlights: string[];
  coursework: string[];
}

export interface AwardItem {
  title: string;
  subtitle: string;
  period: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Vaishnavi',
    fullName: 'Vaishnavi Punde',
    brandHandle: 'vaishnavi.ds',
    role: 'Data Science Graduate • Data Analyst, Power BI & AI/ML',
    greeting: "Hi, I'm Vaishnavi Punde",
    headline: 'Building end-to-end ML, RAG &',
    headlineAccent: 'real-time AI systems.',
    bio: 'Data Science student with strong foundations in machine learning, deep learning, and full-stack AI application development — applying AI to solve practical problems across compliance, governance, and intelligent systems.',
    aboutParagraphs: [
      'I am a B.Sc. Data Science graduate (Class of 2026, 9.7/10 CGPA) from the Department of Technology, Savitribai Phule Pune University (SPPU), Pune, with strong foundations in machine learning, deep learning, and full-stack AI application development.',
      'I have hands-on experience building end-to-end ML and RAG (Retrieval-Augmented Generation) pipelines, real-time bilingual voice AI systems over WebRTC, and production-grade FastAPI and React applications.',
      'Alongside AI engineering, I am proficient in Python, SQL, Excel, and Power BI for extracting insights and creating interactive dashboards — and I am passionate about applying AI solutions to solve practical problems across compliance, governance, and intelligent systems.',
    ],
    aboutHighlights: [
      { label: 'Education', value: 'B.Sc. Data Science • 9.7 / 10 CGPA', detail: 'Department of Technology, SPPU, Pune (2026)' },
      { label: 'Guinness World Record', value: '160-Hour Data Internship', detail: 'Largest Online Photo Album of Books (Dec 2024)' },
      { label: 'Core Focus', value: 'ML, RAG & Voice AI', detail: 'LangGraph, pgvector, Pipecat WebRTC, Sarvam AI' },
      { label: 'Full-Stack & BI', value: 'FastAPI, React & Power BI', detail: 'Production APIs, dashboards & SQL analytics' },
    ],
    location: 'Pune, India',
    availability: 'Open to Data Analyst, Power BI, Python & AI/ML Roles',
    email: 'vaishnavipunde2020@gmail.com',
    phone: '+91-8087674356',
    resumeUrl: 'resume.pdf',
    socials: {
      github: 'https://github.com/vaishnaviipunde',
      linkedin: 'https://www.linkedin.com/in/vaishnavi-punde',
    },
  },

  skillGroups: [
    {
      title: 'Data Analysis, BI & Excel',
      description: 'Interactive BI dashboards, DAX modeling, and spreadsheet analytics.',
      icon: 'chart',
      skills: ['Python', 'SQL', 'Power BI', 'DAX', 'Microsoft Excel', 'Pivot Tables', 'Pandas', 'NumPy', 'Matplotlib'],
    },
    {
      title: 'Machine Learning & Vision',
      description: 'Supervised modeling, feature engineering, and computer vision.',
      icon: 'brain',
      skills: ['Scikit-learn', 'OpenCV'],
    },
    {
      title: 'AI / LLM Engineering',
      description: 'Agentic workflows, grounded retrieval pipelines, and multilingual speech AI.',
      icon: 'code',
      skills: ['LangGraph', 'RAG Pipelines', 'Sarvam AI', 'Gemini 2.0 Flash', 'Groq', 'Pipecat'],
    },
    {
      title: 'Backend & Full-Stack',
      description: 'Production APIs, real-time audio transport, and responsive web interfaces.',
      icon: 'server',
      skills: ['FastAPI', 'Flask', 'Django', 'React', 'WebRTC', 'REST API Design'],
    },
    {
      title: 'Databases',
      description: 'Relational storage and vector similarity search for RAG applications.',
      icon: 'database',
      skills: ['PostgreSQL (pgvector)', 'MySQL', 'SQLite'],
    },
    {
      title: 'Tools & Version Control',
      description: 'Containerized deployment, collaborative workflows, and modern AI dev tooling.',
      icon: 'wrench',
      skills: ['Git', 'GitHub', 'Docker', 'Jupyter Notebooks', 'VS Code', 'Claude'],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'upi-payment-ops-powerbi',
      title: 'UPI Payment Operations & Fraud Risk Analytics (Power BI)',
      subtitle: '3-Page Star Schema Dashboard • 250K+ Transactions • 14 Custom DAX Measures',
      category: 'BI & Power BI',
      filterGroup: 'Data & BI',
      summary:
        'Built a 3-page interactive Power BI dashboard analyzing 250K+ UPI transactions (₹327.94M GTV) using a 5-table Star Schema and 14 custom DAX measures. Tracks bank-hour payment failures, isolates fraud risk drivers via AI decomposition trees, and includes a What-If threshold simulator to balance fraud prevention against false positives.',
      problem:
        'High-volume UPI payment operations face bank-hour failure spikes and evolving fraud patterns, where overly strict risk thresholds block legitimate transactions.',
      approach:
        'Modeled 250K+ UPI transactions (₹327.94M GTV) in a 5-table Star Schema with 14 custom DAX measures, AI decomposition trees to isolate fraud risk drivers, and a What-If parameter threshold simulator.',
      impact:
        'Enables operations and risk teams to pinpoint bank-hour failure bottlenecks and tune fraud thresholds by simulating fraud prevention vs. false-positive trade-offs.',
      metrics: [
        { label: 'Transactions', value: '250K+' },
        { label: 'GTV Analyzed', value: '₹327.94M' },
        { label: 'Data Model', value: '5-Table Star' },
      ],
      tags: ['Power BI', 'DAX', 'Star Schema', 'Fraud Analytics', 'What-If Analysis'],
      featureBars: [
        { name: '5-Table Star Schema & 14 DAX Measures', importance: 95 },
        { name: 'Bank-Hour Payment Failure Tracking', importance: 90 },
        { name: 'AI Decomposition Tree Fraud Drivers', importance: 88 },
        { name: 'What-If Fraud Threshold Simulator', importance: 92 },
      ],
      downloadUrl: 'files/UPI_Payment_Operations_and_Gateway_Health.pbix',
      downloadLabel: 'Download .PBIX',
      imageUrl: '/images/upi-powerbi.jpg',
      accentColor: 'cyan',
    },
    {
      id: 'whatsapp-voice-bot-pune-metro',
      title: 'WhatsApp Voice Bot – Pune Metro',
      subtitle: 'Real-Time Bilingual STT → LLM → TTS Pipeline over WebRTC',
      category: 'NLP & GenAI',
      filterGroup: 'AI & ML',
      summary:
        'A real-time bilingual (Marathi/Hindi/English) WhatsApp voice assistant running a full STT-to-LLM-to-TTS pipeline over WebRTC via Meta’s WhatsApp Calling API.',
      problem:
        'Commuters need fast, natural voice support in regional languages, while naive voice bots suffer from high latency, irrelevant context injection, and awkward turn interruptions.',
      approach:
        'Built a Pipecat + FastAPI WebRTC pipeline with Sarvam AI, a keyword-driven context router that injects only relevant knowledge per turn, dynamic bilingual TTS voice-switching, anti-interrupt greeting logic, and structured call telemetry.',
      impact:
        'Delivered a low-latency, natural conversational voice experience with full observability across conversation flow and system performance.',
      metrics: [
        { label: 'Languages', value: 'MR / HI / EN' },
        { label: 'Transport', value: 'WebRTC' },
        { label: 'Stack', value: 'FastAPI' },
      ],
      tags: ['Python', 'FastAPI', 'Pipecat', 'WebRTC', 'Sarvam AI'],
      featureBars: [
        { name: 'Keyword-Driven Context Router', importance: 94 },
        { name: 'Dynamic Bilingual TTS Switching', importance: 90 },
        { name: 'Anti-Interrupt Greeting Logic', importance: 86 },
        { name: 'Structured Call Telemetry', importance: 84 },
      ],
      githubUrl: 'https://github.com/vaishnaviipunde/whatsapp-voice-call-bot',
      imageUrl: '/images/img1.png',
      accentColor: 'cyan',
    },
    {
      id: 'india-ev-boom-charging-gap',
      title: "India's EV Boom vs Its Charging Gap",
      subtitle: 'State-Wise EV Adoption, Charging Infrastructure & Renewable Energy Analysis',
      category: 'Data Analytics & Excel',
      filterGroup: 'Data & BI',
      summary:
        'An end-to-end Microsoft Excel analytics workbook examining 10.14M+ registered EVs across 36 Indian states/UTs against 29,151 public charging stations and renewable energy capacity (2020–2026).',
      problem:
        'While EV sales in India surged from 125,977 (2020) to 2.68M+ (2026), charging infrastructure has grown unevenly—leaving several high-adoption states severely underserved.',
      approach:
        'Consolidated multi-sheet state-level datasets (2W/3W/4W/Commercial EVs, fast & slow chargers, 2020–2026 vehicle penetration, and Solar/Wind/Hydro/Bio-Power MW) using Pivot Tables, weighted vs. average penetration formulas, and KPI scorecards.',
      impact:
        'Quantified a national average of 348 EVs per charger (8.43% state-average / 10.74% weighted 2026 EV penetration), pinpointed extreme charging gaps in Tripura (4,013 EVs/charger), Bihar (1,295.8), and Assam (1,050.1), and mapped grid readiness led by Solar (60.4% of RE capacity).',
      metrics: [
        { label: 'Total EVs', value: '10.14M+' },
        { label: 'Chargers', value: '29,151' },
        { label: 'EVs / Charger', value: '348 Avg' },
      ],
      tags: ['Microsoft Excel', 'Pivot Tables', 'KPI Dashboards', 'Data Analysis', 'EDA'],
      featureBars: [
        { name: 'Charging Gap Ratio (EVs / Charger)', importance: 95 },
        { name: '2020–2026 EV Penetration Trend', importance: 91 },
        { name: 'State-Wise 2W/3W/4W Breakdown', importance: 87 },
        { name: 'Renewable Energy Grid Mix (Solar 60.4%)', importance: 82 },
      ],
      liveUrl: 'https://1drv.ms/x/c/742d4a0897b7ee7e/IQDYrqr6z9U_SZNXGCTVZG9SAQ9TKNX6SsK3p-EuUQ9uFCo',
      imageUrl: '/images/ev-dashboard.png',
      accentColor: 'emerald',
    },
    {
      id: 'midc-pre-compliance-desk',
      title: 'MIDC Pre-Compliance Desk',
      subtitle: 'Full-Stack RAG Platform, OCR & Approval-Probability ML Model',
      category: 'Full-Stack AI',
      filterGroup: 'AI & ML',
      summary:
        'A full-stack RAG platform that validates investor project documents against MIDC government policies using LangGraph, Gemini 2.0 Flash, and PostgreSQL/pgvector.',
      problem:
        'Industrial investors face complex MIDC policy requirements and scanned or Marathi-language PDFs, leading to frequent compliance rejections and slow manual officer reviews.',
      approach:
        'Combined LangGraph and Gemini 2.0 Flash with OCR for scanned/Marathi PDFs, an ML-based approval-probability prediction model, and a role-based investor/officer review workflow with a full audit trail.',
      impact:
        'Enables investors to gauge compliance likelihood before submission while giving officers transparent, auditable regulatory accountability.',
      metrics: [
        { label: 'Orchestration', value: 'LangGraph' },
        { label: 'Vector DB', value: 'pgvector' },
        { label: 'ML Model', value: 'Approval Pred' },
      ],
      tags: ['FastAPI', 'React', 'PostgreSQL/pgvector', 'LangGraph', 'Gemini'],
      featureBars: [
        { name: 'LangGraph + Gemini Policy RAG', importance: 93 },
        { name: 'Marathi & Scanned PDF OCR', importance: 89 },
        { name: 'Approval-Probability ML Model', importance: 87 },
        { name: 'Role-Based Audit Workflow', importance: 85 },
      ],
      githubUrl: 'https://github.com/vaishnaviipunde/MIDC-pre-compilance-desk',
      imageUrl: '/images/img2.png',
      accentColor: 'emerald',
    },
    {
      id: 'society-compliance-copilot',
      title: 'Society Compliance Copilot',
      subtitle: 'Grounded Bilingual RAG Chatbot for Housing Society Law',
      category: 'NLP & GenAI',
      filterGroup: 'AI & ML',
      summary:
        'A production RAG chatbot that answers Maharashtra Cooperative Housing Society law questions from a scraped multi-source government document corpus.',
      problem:
        'Cooperative housing society bye-laws and government circulars are dense and scattered, and standard LLM chatbots risk hallucinating legal guidance.',
      approach:
        'Built with FastAPI, PostgreSQL/pgvector, Groq, and React, featuring a two-stage relevance gate to prevent hallucination and bilingual English/Marathi query handling with source-linked citations.',
      impact:
        'Ensures every answer is strictly grounded in retrieved official documents with transparent, verifiable citations.',
      metrics: [
        { label: 'Inference', value: 'Groq' },
        { label: 'Grounding', value: '2-Stage Gate' },
        { label: 'Queries', value: 'EN / MR' },
      ],
      tags: ['FastAPI', 'PostgreSQL/pgvector', 'Groq', 'React'],
      featureBars: [
        { name: 'Two-Stage Relevance Gate', importance: 95 },
        { name: 'Multi-Source Gov Corpus RAG', importance: 90 },
        { name: 'Bilingual EN/MR Querying', importance: 86 },
        { name: 'Source-Linked Citations', importance: 88 },
      ],
      githubUrl: 'https://github.com/vaishnaviipunde/Housing-society-compliance',
      imageUrl: '/images/img3.png',
      accentColor: 'violet',
    },
    {
      id: 'multi-agent-pii-redaction',
      title: 'Multi-Agent PII Redaction System',
      subtitle: 'Automated Multi-Agent Pipeline for Sensitive Data Detection & Redaction',
      category: 'NLP & GenAI',
      filterGroup: 'AI & ML',
      summary:
        'A multi-agent AI system that detects, classifies, and redacts Personally Identifiable Information (PII) across unstructured text and documents before LLM or analytics processing.',
      problem:
        'Sharing raw documents, logs, or customer records with LLMs and downstream analytics pipelines risks exposing sensitive PII such as names, phone numbers, emails, IDs, and addresses.',
      approach:
        'Designed a multi-agent workflow combining pattern/regex rules, NLP entity recognition, and LLM verification agents to cross-check context-dependent PII, mask or anonymize entities, and output an audit log of redacted fields.',
      impact:
        'Reduces false negatives on ambiguous entities compared to single-pass regex scripts and ensures privacy-safe documents for downstream RAG and analytics workflows.',
      metrics: [
        { label: 'Architecture', value: 'Multi-Agent' },
        { label: 'Task', value: 'PII Redaction' },
        { label: 'Stack', value: 'Python / NLP' },
      ],
      tags: ['Python', 'Multi-Agent AI', 'NLP', 'LangGraph', 'FastAPI'],
      featureBars: [
        { name: 'Entity Detection & NER Agent', importance: 93 },
        { name: 'Context Verification Agent', importance: 90 },
        { name: 'Policy-Based Masking & Audit', importance: 87 },
      ],
      githubUrl: 'https://github.com/vaishnavi-punde-sdms-495/Multi-agent-PII-redaction',
      imageUrl: '/images/img4.png',
      accentColor: 'amber',
    },
  ] as Project[],

  education: [
    {
      degree: 'B.Sc. Data Science',
      institution: 'Department of Technology, SPPU, Pune',
      period: 'Graduated: 2026',
      cgpa: 'CGPA: 9.7 / 10',
      highlights: [
        'Graduated with a 9.7 / 10 CGPA with strong foundations in machine learning, deep learning, and applied AI.',
        'Built end-to-end ML, RAG, real-time voice AI, and full-stack FastAPI/React systems.',
      ],
      coursework: [
        'Machine Learning',
        'Deep Learning',
        'Artificial Intelligence',
        'Statistics',
        'Data Analytics',
        'Computer Vision',
        'Natural Language Processing',
      ],
    },
  ] satisfies EducationItem[],

  awards: [
    {
      title: 'Guinness World Record — Largest Online Photo Album of Books',
      subtitle: 'Savitribai Phule Pune University (SPPU)',
      period: 'December 2024 • 160 Hours',
      description:
        'Contributed to a Guinness World Record project by performing data collection, cleaning, preprocessing, coordination, and management of large-scale datasets during a 160-hour internship at Savitribai Phule Pune University.',
    },
  ] satisfies AwardItem[],
};
