import React, { useEffect } from "react";
import { ExperienceTabs } from "../components/ExperienceTabs";
import { EXPERIENCES } from "../data/experience";

export const Experience = () => {
  useEffect(() => {
  if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal().reveal('.exp-container', { 
      delay: 500, 
      origin: 'bottom', 
      distance: '50px',
      reset: false,
      useDelay: 'always',
      viewFactor: 0.2
    });
  }
}, []);

  return (
    <section className="bg-gray-950 py-24 px-6 min-h-screen flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* Encabezado con estilo de terminal/código */}
        <div className="exp-header mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[1px] w-12 bg-indigo-500"></span>
            <span className="text-indigo-500 font-mono text-sm tracking-widest uppercase">
              02. Trayectoria
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold font-poppins text-white mb-6">
            Donde he trabajado<span className="text-indigo-500">.</span>
          </h2>
          <p className="text-gray-400 font-poppins text-lg max-w-2xl leading-relaxed">
            Mi carrera se ha centrado en el puente entre los procesos de negocio y la tecnología, 
            optimizando flujos en entornos corporativos y desarrollando soluciones web modernas.
          </p>
        </div>

        {/* Contenedor de las Tabs */}
        <div className="exp-container bg-slate-900/20 p-4 md:p-8 rounded-3xl border border-slate-800/50 backdrop-blur-sm">
          <ExperienceTabs experiences={EXPERIENCES} />
        </div>

        {/* Nota al pie (Opcional, estilo CV) */}
        <div className="mt-12 flex justify-center md:justify-start">
          <a 
            href="/Cesar-Figueroa-Power-Platform-Developer.pdf" 
            download="Cesar-Figueroa-Power-Platform-Developer.pdf"
            target="_blank"
            className="px-6 py-3 border border-indigo-500 text-indigo-400 font-mono text-sm rounded hover:bg-indigo-500/10 transition-all"
          >
            Descargar CV Completo (PDF)
          </a>
        </div>

      </div>
    </section>
  );
};