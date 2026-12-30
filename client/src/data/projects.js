import visualfindImg from '../assets/visualfind.jpg';
import quantpilotImg from '../assets/quantpilot.jpg';
import krishinectImg from '../assets/krishinect.jpg';
import swasthsetuImg from '../assets/swasthsetu.jpg';
import rupeezyImg from '../assets/rupeezy.jpg';

export const projectsData = [
  {
    id: 1,
    title: 'VisualFind',
    subtitle: 'Multimodal Fashion Search',
    featured: true,
    image: visualfindImg,
    description: 'VisualFind is a multimodal fashion search engine that enables users to search products using text, images, or a combination of both. It combines semantic understanding with efficient vector retrieval to deliver contextually relevant fashion recommendations.',
    problem: 'Online shoppers struggle to find highly specific style matchings using text queries alone, while traditional reverse-image search fails to capture semantic modifiers like "vintage", "formal", or "linen texture".',
    solution: 'Designed a unified hybrid search index matching vision-language embeddings with traditional lexical index stores, ranked via Reciprocal Rank Fusion (RRF) for millisecond fashion retrieval.',
    contribution: 'Developed the backend search pipelines using FastAPI, fine-tuned the CLIP embedding projection layer for fashion semantics, and built the FAISS vector database instance.',
    whyInteresting: 'Implements dual-stream retrieval fusing dense vector search with sparse keyword indexing, achieving high-accuracy fashion style similarity searches in under 15ms.',
    workflow: [
      { step: 'User Query', desc: 'Text / Image / Hybrid input' },
      { step: 'Feature Extraction', desc: 'Fine-tuned CLIP Embeddings' },
      { step: 'Vector Search', desc: 'FAISS Dense Indexing' },
      { step: 'Keyword Retrieval', desc: 'BM25 Sparse Indexing' },
      { step: 'Hybrid Ranking', desc: 'Reciprocal Rank Fusion' },
      { step: 'Relevant Fashion Results', desc: 'Ranked visual style matches' }
    ],
    techStack: ['React', 'Python', 'CLIP', 'FAISS', 'BM25', 'FastAPI'],
    highlights: [
      'Staging dual-encoder architecture matching text context to image properties',
      'Indexed over 100,000+ fashion catalog items with sub-millisecond retrieval lag',
      'Adaptive query weights balancing visual similarity against exact text matches',
      'Custom CLIP fine-tuning on domain-specific apparel attributes datasets'
    ],
    github: 'https://github.com/shreyag419/Visualfind',
    live: 'https://github.com/shreyag419',
    color: '#a78bfa'
  },
  {
    id: 2,
    title: 'Quant Pilot',
    subtitle: 'AI Financial Analytics',
    featured: false,
    image: quantpilotImg,
    description: 'Quant Pilot is an AI-powered financial analytics platform that helps retail investors analyze stock trends, project market patterns, and optimize asset allocation weights using machine learning classifiers and quantitative optimization models.',
    problem: 'Retail investors lack accessible, enterprise-grade quantitative engines to screen technical indicators, forecast volatility, and calculate optimum portfolio weightings under modern portfolio theory.',
    approach: 'Built an end-to-end data pipeline streaming historical quotes, generating quantitative alpha indicators, training XGBoost trend classifiers, and running Markowitz mean-variance optimization algorithms.',
    contribution: 'Designed the quantitative analysis dashboard in React with dynamic charting, built the FastAPI data ingestion microservice, and wrote the portfolio optimization modules.',
    whyInteresting: 'Integrates real-time client-side quadratic optimization solvers for modern portfolio allocation alongside machine learning classifiers trained on historical volatility curves.',
    workflow: [
      { step: 'Market Data', desc: 'Quote feeds & volumes' },
      { step: 'Technical Indicators', desc: 'RSI, MACD, Bollinger Bands' },
      { step: 'Machine Learning Models', desc: 'XGBoost Trend Classification' },
      { step: 'Portfolio Optimization', desc: 'Markowitz Mean-Variance math' },
      { step: 'Interactive Dashboard', desc: 'Live charts & allocations' }
    ],
    techStack: ['React', 'FastAPI', 'Python', 'XGBoost', 'Scikit-Learn', 'Recharts'],
    github: 'https://github.com/shreyag419/Quantpilot',
    live: 'https://github.com/shreyag419',
    color: '#67e8f9'
  },
  {
    id: 3,
    title: 'KrishiNect',
    subtitle: 'Agri-Market Marketplace',
    featured: false,
    image: krishinectImg,
    description: 'KrishiNect is a direct farmer-to-buyer crop marketplace designed to bring market transparency, local language accessibility, and offline-first listing synchronizations to rural agricultural networks.',
    problem: 'Rural farmers face substantial price manipulation by intermediate brokers due to language barriers, lack of direct market channels, and unstable cellular connectivity.',
    approach: 'Created a translation translation interface overlay for regional dialects and integrated offline-first synchronization using IndexedDB queues that upload farmer listings when signal is restored.',
    contribution: 'Architected the offline service-worker syncing engine, integrated public Mandi wholesale price APIs, and developed the localized responsive mobile user interface.',
    whyInteresting: 'Ensures transaction resilience by caching transactions locally and queuing requests, combined with an optimized multi-dialect localization engine.',
    workflow: [
      { step: 'Mandi Price API', desc: 'Real-time market price feeds' },
      { step: 'Farmer Price Input', desc: 'Input crop type & volume' },
      { step: 'Localized UI Translation', desc: 'Translate UI to native dialect' },
      { step: 'Direct Buyer Negotiation', desc: 'Eliminate intermediate markups' },
      { step: 'Offline Sync Queue', desc: 'Sync transactions when online' }
    ],
    techStack: ['React', 'REST APIs', 'Firebase', 'LocalForage', 'IndexedDB'],
    github: 'https://github.com/shreyag419/Krishinect',
    live: 'https://github.com/shreyag419',
    color: '#34d399'
  },
  {
    id: 4,
    title: 'SwasthSetu',
    subtitle: 'AI Healthcare Assistant',
    featured: false,
    image: swasthsetuImg,
    description: 'SwasthSetu is an AI-assisted healthcare portal featuring electronic health records processing, medical metric extractions, and personalized recovery recommendations generated via parsed health logs.',
    problem: 'Patient medical records are fragmented across legacy PDFs and scans, preventing cohesive health tracking and limiting accessible patient understanding of clinical diagnostics.',
    approach: 'Constructed an extraction system leveraging optical character recognition (OCR) and LLM classification layers to map record data, compiling patient vitals histories and health tips.',
    contribution: 'Integrated OCR text parsing engines, designed the patient telemetry charting interface, and connected the secure Gemini API recommendation pipeline.',
    whyInteresting: 'Leverages clinical LLM parsing to turn unstructured diagnostics reports into standard healthcare tables while maintaining AES encryption layers.',
    workflow: [
      { step: 'Health Record Upload', desc: 'PDF, JPG reports ingestion' },
      { step: 'OCR & NLP Extraction', desc: 'Parse clinical data fields' },
      { step: 'AI Diagnosis Engine', desc: 'Identify health patterns' },
      { step: 'Personalized Health Tip', desc: 'Nutrition & exercise advice' },
      { step: 'Secure Record Portal', desc: 'Track history over time' }
    ],
    techStack: ['React', 'Firebase', 'Python', 'Gemini API', 'OCR Engine'],
    github: 'https://github.com/shreyag419/SwasthSetu',
    live: 'https://github.com/shreyag419',
    color: '#fbbf24'
  },
  {
    id: 5,
    title: 'Rupeezy',
    subtitle: 'AI Microloan Credit scoring',
    featured: false,
    image: rupeezyImg,
    description: 'Rupeezy is an alternative credit scoring microloan system designed to promote financial inclusion in developing economies by evaluating alternative payment datasets.',
    problem: 'Millions of unbanked individuals cannot access standard credit facilities because they lack traditional formal banking records, keeping them trapped in informal lending cycles.',
    approach: 'Built a credit eligibility classifier that ingests alternative telemetry data (utility logs, payment habits) to calculate creditworthiness metrics under predictive modeling.',
    contribution: 'Developed the credit estimation backend classifiers in Python, built the administrative loan review portal, and designed the user loan application dashboard.',
    whyInteresting: 'Applies alternative statistical parameters to generate fair credit scores in under a minute, optimizing lending accessibility securely.',
    workflow: [
      { step: 'Alternative Data', desc: 'Gather utilities & habits logs' },
      { step: 'Credit Risk Model', desc: 'Predictive score calculation' },
      { step: 'Real-Time Eligibility', desc: 'Determine credit worthiness' },
      { step: 'Direct Microloan', desc: 'Secure loan options mapping' }
    ],
    techStack: ['React', 'Python', 'Flask', 'MongoDB', 'Scikit-Learn'],
    github: 'https://github.com/shreyag419/Rupeasy',
    live: 'https://github.com/shreyag419',
    color: '#f97316'
  }
];
