import React, { useState } from "react";
import { PROJECTS_DATA } from "../data/projects";

export const ProjectTerminal = () => {
  // Estado para saber qué proyecto mostrar (por defecto el primero)
  const [activeProject, setActiveProject] = useState(PROJECTS_DATA[0]);

  return (
    <div className="bg-slate-900 rounded-lg shadow-2xl overflow-hidden font-mono border border-slate-700">
      {/* Barra superior estilo Mac */}
      <div className="bg-slate-800 p-3 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="text-xs text-slate-400 mx-auto">projects.sh — 80x24</span>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Menú Izquierdo (Comandos) */}
        <div className="border-r border-slate-800 pr-4">
          <p className="text-emerald-400 mb-4">$ ls projects/</p>
          <ul className="space-y-3">
            {PROJECTS_DATA.map((project) => (
              <li 
                key={project.title}
                onClick={() => setActiveProject(project)}
                className={`cursor-pointer hover:text-indigo-400 transition-colors ${
                  activeProject.title === project.title ? "text-indigo-400 underline" : "text-slate-300"
                }`}
              >
                ./{project.slug}.sh
              </li>
            ))}
          </ul>
        </div>

        {/* Visualización del Proyecto (A la derecha) */}
        <div className="md:col-span-2">
          <p className="text-slate-500 mb-2"># Detalle del proyecto seleccionado</p>
          <h3 className="text-xl text-white font-bold mb-4">{activeProject.title}</h3>
          
          <div className="space-y-4">
            <p className="text-slate-300 text-sm leading-relaxed">
              {activeProject.description}
            </p>
            
            <div>
              <span className="text-pink-400">technologies: </span>
              <span className="text-blue-400">[{activeProject.tags.join(", ")}]</span>
            </div>

            <div className="pt-4 flex gap-4">
              <a href={activeProject.repo} target="_blank" className="text-yellow-400 hover:underline">
                [Ver Código]
              </a>
              {activeProject.link !== "#" && (
                <a href={activeProject.link} target="_blank" className="text-emerald-400 hover:underline">
                  [Ejecutar Demo]
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};