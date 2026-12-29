import React from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiDocker,
  SiKubernetes,
  SiAmazonwebservices,
  SiGraphql,
  SiFlutter,
  SiFigma,
  SiGit,
  SiGithub,
  SiFirebase,
  SiVuedotjs,
  SiAngular,
  SiPhp,
  SiLaravel,
  SiWordpress,
  SiHtml5,
  SiCss3,
  SiExpress,
} from "react-icons/si";
import { Code2 } from "lucide-react";

interface TechMeta {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

const techMap: Record<string, TechMeta> = {
  react: { icon: SiReact, color: "#61DAFB" },
  reactjs: { icon: SiReact, color: "#61DAFB" },
  "react.js": { icon: SiReact, color: "#61DAFB" },
  next: { icon: SiNextdotjs, color: "#FFFFFF" },
  nextjs: { icon: SiNextdotjs, color: "#FFFFFF" },
  "next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  ts: { icon: SiTypescript, color: "#3178C6" },
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  js: { icon: SiJavascript, color: "#F7DF1E" },
  tailwind: { icon: SiTailwindcss, color: "#38BDF8" },
  tailwindcss: { icon: SiTailwindcss, color: "#38BDF8" },
  "tailwind css": { icon: SiTailwindcss, color: "#38BDF8" },
  node: { icon: SiNodedotjs, color: "#5FA04E" },
  nodejs: { icon: SiNodedotjs, color: "#5FA04E" },
  "node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  express: { icon: SiExpress, color: "#FFFFFF" },
  "express.js": { icon: SiExpress, color: "#FFFFFF" },
  expressjs: { icon: SiExpress, color: "#FFFFFF" },
  python: { icon: SiPython, color: "#3776AB" },
  postgresql: { icon: SiPostgresql, color: "#4169E1" },
  postgres: { icon: SiPostgresql, color: "#4169E1" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  mongo: { icon: SiMongodb, color: "#47A248" },
  mysql: { icon: SiMysql, color: "#4479A1" },
  redis: { icon: SiRedis, color: "#DC382D" },
  docker: { icon: SiDocker, color: "#2496ED" },
  kubernetes: { icon: SiKubernetes, color: "#326CE5" },
  k8s: { icon: SiKubernetes, color: "#326CE5" },
  aws: { icon: SiAmazonwebservices, color: "#FF9900" },
  "amazon web services": { icon: SiAmazonwebservices, color: "#FF9900" },
  graphql: { icon: SiGraphql, color: "#E10098" },
  flutter: { icon: SiFlutter, color: "#02569B" },
  figma: { icon: SiFigma, color: "#F24E1E" },
  git: { icon: SiGit, color: "#F05032" },
  github: { icon: SiGithub, color: "#FFFFFF" },
  firebase: { icon: SiFirebase, color: "#FFCA28" },
  vue: { icon: SiVuedotjs, color: "#4FC08D" },
  vuejs: { icon: SiVuedotjs, color: "#4FC08D" },
  "vue.js": { icon: SiVuedotjs, color: "#4FC08D" },
  angular: { icon: SiAngular, color: "#DD0031" },
  php: { icon: SiPhp, color: "#777BB4" },
  laravel: { icon: SiLaravel, color: "#FF2D20" },
  wordpress: { icon: SiWordpress, color: "#21759B" },
  html: { icon: SiHtml5, color: "#E34F26" },
  html5: { icon: SiHtml5, color: "#E34F26" },
  css: { icon: SiCss3, color: "#1572B6" },
  css3: { icon: SiCss3, color: "#1572B6" },
};

export default function TechBadge({ tech }: { tech: string }) {
  const normalized = tech.trim().toLowerCase();
  const match = techMap[normalized];
  const Icon = match?.icon || Code2;
  const color = match?.color || "#00c5cc";

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/20 transition-all duration-200 group/tech shadow-2xs">
      <Icon
        className="w-3.5 h-3.5 shrink-0 transition-transform group-hover/tech:scale-115"
        style={{ color }}
      />
      <span>{tech}</span>
    </span>
  );
}

