import React, { useState } from "react";

export const ExperienceTabs = ({ experiences }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="flex flex-col md:flex-row gap-8 min-h-[400px]">
      
      {/* Columna Izquierda: Nombres de Empresas (Tabs) */}
      <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l-2 border-slate-800 min-w-[150px]">
        {experiences.map((exp, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-6 py-4 text-sm font-mono text-left transition-all duration-300 whitespace-nowrap
              ${activeTab === index 
                ? "text-indigo-400 bg-indigo-500/5 md:border-l-2 md:-ml-[2px] border-indigo-500" 
                : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/30"
              }`}
          >
            {exp.company}
          </button>
        ))}
      </div>

      {/* Columna Derecha: Detalles del Puesto */}
      <div className="flex-1 animate-fadeIn">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-white">
            {experiences[activeTab].role}{" "}
            <span className="text-indigo-500">@ {experiences[activeTab].company}</span>
          </h3>
          <p className="font-mono text-xs text-slate-500 mt-2">
            {experiences[activeTab].period}
          </p>
        </div>

        {/* Lista de Logros */}
        <ul className="space-y-4">
          {experiences[activeTab].achievements.map((item, i) => (
            <li key={i} className="text-slate-400 text-sm leading-relaxed flex gap-3">
              <span className="text-indigo-500 mt-1">▹</span>
              {item}
            </li>
          ))}
        </ul>

        {/* Stack Tecnológico */}
        <div className="mt-8 flex flex-wrap gap-2">
          {experiences[activeTab].stack.map((tech) => (
            <span key={tech} className="text-[10px] bg-slate-800/50 text-indigo-300/80 px-2 py-1 rounded border border-indigo-500/20">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};