import React, { useEffect, useState } from "react"; // Importamos useState aquí
import { ProjectCard } from "../components/ProjectCard";
import { PROJECTS_DATA } from "../data/projects";
import { ImageModal } from "../components/ImageModal";

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (typeof ScrollReveal !== 'undefined') {
      ScrollReveal().reveal('.project-card', { 
        delay: 200, 
        interval: 100, 
        distance: '20px', 
        origin: 'bottom',
        reset: false // 2. Cambiado a false para estabilidad
      });
    }
  }, []);

  return (
    <section id="proyectos" className="bg-gray-950 py-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16 text-center md:text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[1px] w-12 bg-indigo-500"></span>
            <span className="text-indigo-500 font-mono text-sm tracking-widest uppercase">
              05. Lo que he hecho
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 font-poppins">
            Proyectos<span className="text-indigo-500">_</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Una selección de mis trabajos más recientes en desarrollo web, 
            automatización y arquitectura de sistemas.
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard 
              key={index} 
              // 3. Pasamos la imagen del proyecto, no la foto de perfil fija
              {...project} 
              onClick={() => setSelectedProject(project)}
              revealClass="project-card" 
            />
          ))}
        </div>

      </div>

      {/* Modal */}
      <ImageModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};