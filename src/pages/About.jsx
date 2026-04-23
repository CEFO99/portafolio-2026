import React, { useEffect } from "react";
import MiFoto from "../assets/images/20251105_131605.webp";

export const About = () => {
  useEffect(() => {
    if (typeof ScrollReveal !== 'undefined') {
      ScrollReveal().reveal('.about-image', { delay: 300, distance: '50px', origin: 'left' });
      ScrollReveal().reveal('.about-text', { delay: 500, distance: '50px', origin: 'right' });
    }
  }, []);

  return (
    <section id="about" className="bg-gray-950 py-24 px-6 min-h-screen flex items-center relative overflow-hidden">
      {/* Resplandor de fondo sutil detrás de la foto */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Columna de la Foto */}
        <div className="about-image flex justify-center md:justify-end relative group">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Anillos decorativos giratorios */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/30 animate-[spin_60s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-indigo-500/10 animate-[spin_40s_linear_infinite_reverse]"></div>
            
            {/* Contenedor de la foto con borde de neón */}
            <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-slate-900 shadow-2xl shadow-indigo-500/20 group-hover:border-indigo-500/50 transition-colors duration-500">
              <img 
                src={MiFoto} 
                alt="Cesar Figueroa - Software Architect" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>
        </div>

        {/* Columna del Texto */}
        <div className="about-text space-y-6 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <span className="w-10 h-[1px] bg-indigo-500"></span>
            <h2 className="text-xl font-mono text-indigo-400 tracking-widest uppercase">
              Sobre Mí
            </h2>
          </div>
          
          <p className="text-4xl md:text-5xl font-bold text-white font-poppins leading-tight">
            Hola, soy César<span className="text-indigo-500">_</span>
          </p>
          
          <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            Ingeniero Informático salvadoreño enfocado en el diseño y desarrollo de arquitecturas de software escalables. 
            Actualmente, optimizo procesos críticos en <span className="text-white font-semibold">DIANA</span> conectando el negocio con soluciones tecnológicas de vanguardia.
          </p>

          <div className="pt-4 flex flex-wrap gap-4 justify-center md:justify-start">
            <span className="px-4 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 text-slate-300 text-xs font-mono">#ProblemSolver</span>
            <span className="px-4 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 text-slate-300 text-xs font-mono">#PythonAutomation</span>
            <span className="px-4 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 text-slate-300 text-xs font-mono">#ProcessOptimization</span>
          </div>
        </div>

      </div>
    </section>
  );
};