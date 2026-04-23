import React, { useEffect } from "react";
import { SkillInfiniteScroll } from "../components/SkillInfiniteScroll";

export const Skills = () => {
  useEffect(() => {
    // Revelamos el título antes de que aparezca el scroll infinito
    if (typeof ScrollReveal !== 'undefined') {
      ScrollReveal().reveal('.skills-header', { 
        delay: 300, 
        distance: '20px', 
        origin: 'bottom' 
      });
    }
  }, []);

  return (
    <section className="bg-gray-950 py-20">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-2 mb-4">
            <span className="h-[1px] w-12 bg-indigo-500"></span>
            <span className="text-indigo-500 font-mono text-sm tracking-widest uppercase">
              04. Habilidades
            </span>
          </div>
        {/* Encabezado de la sección */}
        <div className="skills-header text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-bold font-poppins text-white mb-4">
            Tech Stack & Tools<span className="text-indigo-500">.</span>
          </h2>
          <p className="text-gray-400 font-poppins text-lg max-w-2xl">
            Un vistazo a las tecnologías que domino y utilizo para construir soluciones de 
            automatización, desarrollo web e integración empresarial.
          </p>
        </div>
      </div>

      {/* El componente de Scroll Infinito ocupa todo el ancho de la pantalla */}
      <div className="relative">
        {/* Añadimos un difuminado lateral para que los iconos no "aparezcan" de la nada */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
        
        <SkillInfiniteScroll />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 text-center md:text-right">
        <p className="text-indigo-500/50 font-mono text-xs uppercase tracking-[0.3em]">
          Continuously learning new technologies
        </p>
      </div>
    </section>
  );
};