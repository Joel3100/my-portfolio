import type { IconType } from "react-icons";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma, FaSearchengin, FaUniversalAccess, FaLock } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiTypescript, SiNextdotjs, SiExpress, SiPostgresql, SiSupabase, SiPostman } from 'react-icons/si';
import { FaCloudArrowUp } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { TbApi } from "react-icons/tb";
import { MdSpeed, MdOutlineDevicesOther } from "react-icons/md";

export interface Skill {
  name: string;
  icon: IconType;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript},
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
    { name: "Express.js", icon: SiExpress },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Supabase", icon: SiSupabase },
    { name: "REST APIs", icon: TbApi },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: VscVscode },
      { name: "Figma", icon: FaFigma },
      { name: "Postman", icon: SiPostman}
    ],
  },
  {
    title: "Other",
    skills: [
      { name: "Responsive Design", icon: MdOutlineDevicesOther },
      { name: "SEO", icon: FaSearchengin },
      { name: "Performance Optimization", icon: MdSpeed },
      { name: "Accessibility", icon: FaUniversalAccess },
      { name: "Authentication", icon: FaLock },
      { name: "Deployment", icon: FaCloudArrowUp },
    ],
  },
];
