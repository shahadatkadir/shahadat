import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTailwindcss,
  SiSass,
  SiPhp,
  SiLaravel,
  SiPython,
  SiMysql,
  SiGit,
} from "react-icons/si";
import { FaLightbulb, FaPlug } from "react-icons/fa";

// level: 0-100. badge: optional label shown on the card.
const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML5", level: 100, icon: SiHtml5 },
      { name: "CSS3", level: 100, icon: SiCss3, badge: "Expert" },
      { name: "JavaScript", level: 100, icon: SiJavascript },
      { name: "Tailwind CSS", level: 100, icon: SiTailwindcss },
      { name: "Sass/SCSS", level: 100, icon: SiSass },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "PHP", level: 95, icon: SiPhp },
      { name: "Laravel", level: 50, icon: SiLaravel },
      { name: "Python", level: 80, icon: SiPython },
    ],
  },
  {
    id: "database",
    label: "Database",
    skills: [{ name: "MySQL", level: 86, icon: SiMysql }],
  },
  {
    id: "core",
    label: "Core",
    skills: [
      { name: "Problem Solving", level: 90, icon: FaLightbulb },
      { name: "REST API", level: 85, icon: FaPlug },
      { name: "Git & GitHub", level: 88, icon: SiGit },
    ],
  },
];

export default skillCategories;