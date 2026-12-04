export interface Skill {
  name: string;
  level?: number;
  featured?: boolean;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  number: string;
  category: string;
  subtitle: string;
  badge: string;
  currentlyLearning?: boolean;
  group: string;
  emoji: string;
  color: string;
  gradient: string;
  bentoSpan: string;
  skills: Skill[];
}

export const careerDirection = {
  title: "AI / ML Engineer",
  subtitle: "Core skills across Machine Learning, Deep Learning, Generative AI & MLOps.",
  tagline:
    "Focused, production-ready stack from Python foundations to Agentic AI & Cloud deployment.",
  domainsCount: 7,
  skillsCount: "40+",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-foundations",
    number: "01",
    category: "Programming & Software Development",
    subtitle: "Core programming & version control",
    badge: "Core",
    group: "Core",
    emoji: "💻",
    color: "#38BDF8",
    gradient: "from-sky-500/20 via-sky-500/5 to-transparent",
    bentoSpan: "col-span-12 lg:col-span-6",
    skills: [
      { name: "Python", featured: true },
      { name: "SQL", featured: true },
      { name: "Data Structures & Algorithms", featured: true },
      { name: "OOP", featured: true },
      { name: "Git & GitHub", featured: true },
    ],
  },
  {
    id: "data-analysis-engineering",
    number: "02",
    category: "Data Analysis & Visualization",
    subtitle: "Data wrangling & exploratory analysis",
    badge: "Data & EDA",
    group: "Data",
    emoji: "📊",
    color: "#10B981",
    gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    bentoSpan: "col-span-12 lg:col-span-6",
    skills: [
      { name: "NumPy", featured: true },
      { name: "Pandas", featured: true },
      { name: "Matplotlib", featured: true },
      { name: "Seaborn", featured: true },
      { name: "Data Cleaning", featured: true },
      { name: "Exploratory Data Analysis (EDA)", featured: true },
    ],
  },
  {
    id: "machine-learning",
    number: "03",
    category: "Machine Learning",
    subtitle: "Classical ML & predictive modeling",
    badge: "Core ML",
    group: "ML",
    emoji: "🧠",
    color: "#F59E0B",
    gradient: "from-amber-500/20 via-amber-500/5 to-transparent",
    bentoSpan: "col-span-12 lg:col-span-6",
    skills: [
      { name: "Scikit-learn", featured: true },
      { name: "Supervised & Unsupervised Learning", featured: true },
      { name: "Regression & Classification", featured: true },
      { name: "Clustering", featured: true },
      { name: "Feature Engineering", featured: true },
      { name: "Model Evaluation", featured: true },
      { name: "Random Forest & XGBoost", featured: true },
    ],
  },
  {
    id: "deep-learning",
    number: "04",
    category: "Deep Learning",
    subtitle: "Neural networks & architectures",
    badge: "Neural Nets",
    group: "DL",
    emoji: "⚡",
    color: "#06B6D4",
    gradient: "from-cyan-500/20 via-blue-500/5 to-transparent",
    bentoSpan: "col-span-12 lg:col-span-6",
    skills: [
      { name: "TensorFlow & Keras", featured: true },
      { name: "Neural Networks (ANN)", featured: true },
      { name: "CNN", featured: true },
      { name: "RNN & LSTM", featured: true },
      { name: "Transfer Learning", featured: true },
    ],
  },
  {
    id: "generative-ai-llm",
    number: "05",
    category: "Generative AI",
    subtitle: "LLMs, embeddings & retrieval pipelines",
    badge: "Currently Learning",
    currentlyLearning: true,
    group: "GenAI",
    emoji: "✨",
    color: "#8B5CF6",
    gradient: "from-violet-500/25 via-purple-500/10 to-transparent",
    bentoSpan: "col-span-12 lg:col-span-6",
    skills: [
      { name: "Generative AI Fundamentals", featured: true },
      { name: "Large Language Models (LLMs)", featured: true },
      { name: "Prompt Engineering", featured: true },
      { name: "Embeddings", featured: true },
      { name: "RAG", featured: true },
      { name: "Vector Databases", featured: true },
      { name: "LangChain", featured: true },
    ],
  },
  {
    id: "agentic-ai-agents",
    number: "06",
    category: "Agentic AI",
    subtitle: "Autonomous tool-using workflows",
    badge: "Currently Learning",
    currentlyLearning: true,
    group: "Agents",
    emoji: "🤖",
    color: "#14B8A6",
    gradient: "from-teal-500/25 via-emerald-500/10 to-transparent",
    bentoSpan: "col-span-12 lg:col-span-6",
    skills: [
      { name: "AI Agents", featured: true },
      { name: "Agentic Workflows", featured: true },
      { name: "Tool Calling", featured: true },
      { name: "Function Calling", featured: true },
      { name: "LangGraph", featured: true },
      { name: "Multi-Agent Systems", featured: true },
    ],
  },
  {
    id: "mlops-cloud-deployment",
    number: "07",
    category: "Deployment, Cloud & MLOps",
    subtitle: "Shipping models & APIs to production",
    badge: "Production",
    group: "Production",
    emoji: "🚀",
    color: "#3B82F6",
    gradient: "from-blue-500/20 via-indigo-500/5 to-transparent",
    bentoSpan: "col-span-12 lg:col-span-12",
    skills: [
      { name: "Streamlit", featured: true },
      { name: "FastAPI", featured: true },
      { name: "REST APIs", featured: true },
      { name: "Model Deployment", featured: true },
      { name: "Docker", featured: true },
      { name: "Google Cloud Platform (GCP)", featured: true },
      { name: "MLOps Fundamentals", featured: true },
    ],
  },
];
