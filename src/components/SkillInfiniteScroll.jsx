import React from "react";
// Importa tus logos locales o de Iconify
import { Icon } from '@iconify/react';

const skillsRow1 = [
  { name: "Python", icon: "logos:python" },
  { name: "React", icon: "logos:react" },
  { name: "Power Apps", icon: "logos:microsoft-icon" },
  { name: "Selenium", icon: "logos:selenium" },
  { name: "Tailwind", icon: "logos:tailwindcss-icon" },
  { name: "C++", icon: "logos:c-plusplus" },
  { name: "Jira", icon: "logos:jira" },
];

const skillsRow2 = [
  { name: "SQL", icon: "logos:mysql" },
  { name: "Power BI", icon: "logos:microsoft-power-bi" },
  { name: "Node.js", icon: "logos:nodejs-icon" },
  { name: "GitHub", icon: "logos:github-icon" },
  { name: "C#", icon: "logos:c-sharp" },
  { name: "MongoDB", icon: "logos:mongodb" },
];

export const SkillInfiniteScroll = () => {
  return (
    <div className="bg-gray-950 py-20 overflow-hidden flex flex-col gap-10">
      
      {/* Fila 1: Hacia la Izquierda */}
      <div className="flex w-[200%] animate-scroll-left hover:[animation-play-state:paused] cursor-pointer">
        {[...skillsRow1, ...skillsRow1].map((skill, index) => (
          <div key={index} className="flex items-center gap-4 bg-slate-900/50 border border-slate-800 px-8 py-4 rounded-2xl mx-4 min-w-[250px]">
            <Icon icon={skill.icon} className="text-3xl" />
            <span className="text-white font-bold">{skill.name}</span>
          </div>
        ))}
      </div>

      {/* Fila 2: Hacia la Derecha */}
      <div className="flex w-[200%] animate-scroll-right hover:[animation-play-state:paused] cursor-pointer">
        {[...skillsRow2, ...skillsRow2].map((skill, index) => (
          <div key={index} className="flex items-center gap-4 bg-slate-900/50 border border-slate-800 px-8 py-4 rounded-2xl mx-4 min-w-[250px]">
            <Icon icon={skill.icon} className="text-3xl" />
            <span className="text-white font-bold">{skill.name}</span>
          </div>
        ))}
      </div>

    </div>
  );
};