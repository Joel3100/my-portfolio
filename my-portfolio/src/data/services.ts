import type { IconType } from "react-icons";
import { FaFigma, FaShoppingCart, FaBug, FaServer, FaSearch } from "react-icons/fa";
import { MdDashboard, MdSpeed, MdOutlineDevicesOther, MdBuild } from "react-icons/md";
import { TbApi, TbCode } from "react-icons/tb";

export interface Service {
  title: string;
  description: string;
  icon: IconType;
}

export const services: Service[] = [
  {
    title: "Full-Stack Web Development",
    description: "Build complete, production-ready web applications with modern frontend and backend technologies.",
    icon: TbCode,
  },
  {
    title: "Figma to React",
    description: "Convert Figma or Adobe XD designs into pixel-perfect, responsive React websites.",
    icon: FaFigma,
  },
  {
    title: "E-Commerce Frontends",
    description: "Develop fast, conversion-focused frontends for online stores.",
    icon: FaShoppingCart,
  },
  {
    title: "Backend Development",
    description: "Build secure and scalable backend systems with Node.js, Express.js, and PostgreSQL.",
    icon: FaServer,
  },
  {
    title: "Admin Dashboards",
    description: "Build clean, functional admin dashboards for managing data and operations.",
    icon: MdDashboard,
  },
  {
    title: "API Integration",
    description: "Connect your frontend to REST APIs for dynamic, real-time functionality.",
    icon: TbApi,
  },
  {
    title: "Debugging & Fixes",
    description: "Debug and fix issues in existing React applications, big or small.",
    icon: FaBug,
  },
  {
    title: "Performance Optimization",
    description: "Improve load times and runtime performance for a faster, smoother site.",
    icon: MdSpeed,
  },
  {
    title: "Responsive Design",
    description: "Make your website look and work great on every screen size.",
    icon: MdOutlineDevicesOther,
  },
  {
    title: "Website Redesign & Maintenance",
    description: "Refresh existing websites and keep them secure, reliable, and up to date.",
    icon: MdBuild,
  },
  {
    title: "SEO Optimization",
    description: "Optimize websites for better search visibility, performance, and search-engine discoverability.",
    icon: FaSearch,
  },
];
