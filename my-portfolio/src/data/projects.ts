// Shelfex
import shelfex1 from "../assets/images/work/shelfex_1.png";
import shelfex2 from "../assets/images/work/shelfex_2.png";
import shelfex3 from "../assets/images/work/shelfex_3.png";
import shelfex4 from "../assets/images/work/shelfex_4.png";
import shelfex5 from "../assets/images/work/shelfex_5.png";
import shelfex6 from "../assets/images/work/shelfex_6.png";

// GTM
import gtm1 from "../assets/images/work/GTM_1.png";
import gtm2 from "../assets/images/work/GTM_2.png";
import gtm3 from "../assets/images/work/GTM_3.png";
import gtm4 from "../assets/images/work/GTM_4.png";
import gtm5 from "../assets/images/work/GTM_5.png";
import gtm6 from "../assets/images/work/GTM_6.png";
import gtm7 from "../assets/images/work/GTM_7.png";

// Foodie
import foodie1 from "../assets/images/work/foodie_1.png";
import foodie2 from "../assets/images/work/foodie_2.png";
import foodie3 from "../assets/images/work/foodie_3.png";
import foodie4 from "../assets/images/work/foodie_4.png";
import foodie5 from "../assets/images/work/foodie_5.png";

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  images: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: "live" | "inProgress";
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "shelfex",
    name: "Shelfex",
    description:
      "A personal digital library web app for organizing and tracking books, built with React, TypeScript, and Tailwind CSS. Features a custom Context API implementation for state management and persistent storage via localStorage.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Vite", "Context API", "LocalStorage"],
    images: [shelfex1, shelfex2, shelfex3, shelfex4, shelfex5, shelfex6],
    liveUrl: "https://shelfex-library.vercel.app",
    githubUrl: "https://github.com/Joel3100/shelfex",
    status: "live",
    featured: true,
  },
  {
    id: "gtm",
    name: "Gospel Truth Ministry",
    description:
      "A bilingual (English/Amharic) website built for a real church organization, live and actively used today. Built with React, Vite, and Tailwind CSS, with custom language-switching, YouTube API integration for sermon videos, an EmailJS contact form, and a Google Maps location embed.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Vite", "API Integration", "React Router"],
    images: [gtm1, gtm2, gtm3, gtm4, gtm5, gtm6, gtm7],
    liveUrl: "https://gospel-truth-ministry.vercel.app",
    githubUrl: "https://github.com/Joel3100/gospel-truth-ministry",
    status: "live",
    featured: true,
  },
  {
    id: "foodie",
    name: "Foodie",
    description:
      "A responsive food landing page built with React and Tailwind CSS, focused on clean layout, mobile responsiveness, and conversion-friendly design for a restaurant/food business use case.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Responsive Design"],
    images: [foodie1, foodie2, foodie3, foodie4, foodie5],
    liveUrl: "https://foodie-food-landing-page.vercel.app",
    githubUrl: "https://github.com/Joel3100/foodie",
    status: "live",
    featured: false,
  },
];
