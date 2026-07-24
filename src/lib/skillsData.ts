import { IconType } from "react-icons";
import {
  SiPython, SiJavascript, SiPhp, SiHtml5, SiCss,
  SiReact, SiVite, SiTailwindcss, SiBootstrap, SiReactrouter, SiFramer, SiRedux,
  SiNodedotjs, SiExpress, SiLaravel, SiJsonwebtokens,
  SiMongodb, SiMysql, SiScikitlearn, SiTensorflow, SiPandas, SiNumpy, SiOpencv, SiStreamlit, SiFlask,
  SiDocker, SiVercel, SiRender,
  SiGit, SiGithub, SiPostman, SiJupyter, SiXampp, SiNpm, SiJson
} from "react-icons/si";

import {
  FaDatabase, FaNetworkWired, FaLanguage, FaGlobe, FaBrain, FaRobot, FaCloud,
  FaCode, FaCube, FaTerminal, FaLaptopCode, FaSync, FaChartPie, FaJava, FaChartBar
} from "react-icons/fa";

import {
  TbApi, TbHierarchy3, TbPresentationAnalytics, TbNetwork, TbBinaryTree,
  TbAdjustmentsCog, TbActivity, TbClipboardCheck, TbRocket, TbDevices, TbBrandVscode
} from "react-icons/tb";

export interface Skill {
  name: string;
  icon: IconType;
  color: string;
  level: number; // Proficiency percentage (0-100)
}

export interface SkillCategory {
  category: string;
  emoji: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    emoji: "💻",
    skills: [
      { name: "Java", icon: FaJava, color: "#007396", level: 85 },
      { name: "Python", icon: SiPython, color: "#3776AB", level: 92 },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", level: 90 },
      { name: "PHP", icon: SiPhp, color: "#777BB4", level: 82 },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26", level: 95 },
      { name: "CSS3", icon: SiCss, color: "#1572B6", level: 92 },
      { name: "SQL", icon: FaDatabase, color: "#005C84", level: 88 },
    ],
  },
  {
    category: "Frontend Development",
    emoji: "🎨",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB", level: 90 },
      { name: "Vite", icon: SiVite, color: "#646CFF", level: 88 },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", level: 92 },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3", level: 85 },
      { name: "React Router", icon: SiReactrouter, color: "#CA4245", level: 88 },
      { name: "Framer Motion", icon: SiFramer, color: "#F024B6", level: 85 },
      { name: "Responsive Web Design", icon: TbDevices, color: "#10B981", level: 95 },
      { name: "Redux", icon: SiRedux, color: "#764ABC", level: 82 },
    ],
  },
  {
    category: "Backend Development",
    emoji: "⚙️",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933", level: 85 },
      { name: "Express.js", icon: SiExpress, color: "#A0A0A0", level: 84 },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20", level: 88 },
      { name: "REST API", icon: TbApi, color: "#3B82F6", level: 90 },
      { name: "JWT Authentication", icon: SiJsonwebtokens, color: "#D63AFF", level: 86 },
      { name: "MVC Architecture", icon: TbHierarchy3, color: "#EC4899", level: 88 },
    ],
  },
  {
    category: "Databases",
    emoji: "🗄️",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248", level: 86 },
      { name: "MySQL", icon: SiMysql, color: "#4479A1", level: 88 },
      { name: "MongoDB Atlas", icon: SiMongodb, color: "#00ED64", level: 84 },
    ],
  },
  {
    category: "Artificial Intelligence & Machine Learning",
    emoji: "🤖",
    skills: [
      { name: "Artificial Intelligence", icon: FaRobot, color: "#8B5CF6", level: 88 },
      { name: "Machine Learning", icon: FaBrain, color: "#F89C1F", level: 90 },
      { name: "Deep Learning", icon: TbNetwork, color: "#E91E63", level: 85 },
      { name: "Deep Neural Networks (DNN)", icon: TbBinaryTree, color: "#10B981", level: 84 },
      { name: "Artificial Neural Networks (ANN)", icon: FaNetworkWired, color: "#3B82F6", level: 85 },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F89C1F", level: 88 },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00", level: 82 },
      { name: "Pandas", icon: SiPandas, color: "#150458", level: 90 },
      { name: "NumPy", icon: SiNumpy, color: "#013243", level: 90 },
      { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8", level: 80 },
      { name: "Matplotlib", icon: FaChartPie, color: "#11557C", level: 85 },
      { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B", level: 86 },
      { name: "Flask", icon: SiFlask, color: "#ECECEC", level: 84 },
      { name: "Data Preprocessing", icon: FaDatabase, color: "#14B8A6", level: 90 },
      { name: "Feature Engineering", icon: TbAdjustmentsCog, color: "#F59E0B", level: 88 },
      { name: "Model Training", icon: TbActivity, color: "#EF4444", level: 90 },
      { name: "Model Evaluation", icon: TbClipboardCheck, color: "#22C55E", level: 90 },
      { name: "Model Deployment", icon: TbRocket, color: "#3B82F6", level: 84 },
    ],
  },
  {
    category: "Cloud & DevOps",
    emoji: "☁️",
    skills: [
      { name: "Docker", icon: SiDocker, color: "#2496ED", level: 82 },
      { name: "Docker Compose", icon: SiDocker, color: "#1D63ED", level: 80 },
      { name: "Cloud Computing", icon: FaCloud, color: "#00A3E0", level: 84 },
      { name: "Vercel", icon: SiVercel, color: "#ECECEC", level: 90 },
      { name: "Render", icon: SiRender, color: "#46E3B7", level: 82 },
      { name: "Containerization", icon: FaCube, color: "#2496ED", level: 82 },
    ],
  },
  {
    category: "Data Analytics",
    emoji: "📊",
    skills: [
      { name: "Power BI", icon: FaChartBar, color: "#F2C811", level: 82 },
      { name: "Tableau", icon: FaChartPie, color: "#E8762D", level: 80 },
      { name: "Data Visualization", icon: FaChartPie, color: "#6366F1", level: 88 },
      { name: "Business Intelligence", icon: TbPresentationAnalytics, color: "#8B5CF6", level: 82 },
    ],
  },
  {
    category: "Computer Science Fundamentals",
    emoji: "🖥️",
    skills: [
      { name: "Data Structures & Algorithms", icon: FaCode, color: "#3B82F6", level: 86 },
      { name: "Object-Oriented Programming (OOP)", icon: FaCube, color: "#10B981", level: 88 },
      { name: "Operating Systems", icon: FaTerminal, color: "#F59E0B", level: 80 },
      { name: "DBMS", icon: FaDatabase, color: "#EC4899", level: 85 },
      { name: "Computer Networks", icon: FaNetworkWired, color: "#06B6D4", level: 82 },
      { name: "Software Engineering", icon: FaLaptopCode, color: "#6366F1", level: 86 },
      { name: "SDLC", icon: FaSync, color: "#14B8A6", level: 85 },
    ],
  },
  {
    category: "Tools & Technologies",
    emoji: "🛠️",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032", level: 92 },
      { name: "GitHub", icon: SiGithub, color: "#ECECEC", level: 94 },
      { name: "VS Code", icon: TbBrandVscode, color: "#007ACC", level: 90 },
      { name: "Postman", icon: SiPostman, color: "#FF6C37", level: 88 },
      { name: "Jupyter Notebook", icon: SiJupyter, color: "#F37626", level: 90 },
      { name: "XAMPP", icon: SiXampp, color: "#FB3E44", level: 80 },
      { name: "npm", icon: SiNpm, color: "#CB3837", level: 86 },
      { name: "JSON", icon: SiJson, color: "#ECECEC", level: 95 },
    ],
  },
  {
    category: "Languages",
    emoji: "🌍",
    skills: [
      { name: "English", icon: FaGlobe, color: "#3B82F6", level: 88 },
      { name: "Hindi", icon: FaLanguage, color: "#EF4444", level: 95 },
      { name: "Gujarati", icon: FaLanguage, color: "#10B981", level: 100 },
    ],
  },
];
