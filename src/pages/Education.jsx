import React, { useEffect } from "react";

export const Education = () => {
  useEffect(() => {
    // Revelado suave para las celdas
    ScrollReveal().reveal('.bento-item', { 
      delay: 200, 
      distance: '20px', 
      interval: 100,
      origin: 'bottom' 
    });
  }, []);

  return (
    <section className="bg-gray-950 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
            <span className="h-[1px] w-12 bg-indigo-500"></span>
            <span className="text-indigo-500 font-mono text-sm tracking-widest uppercase">
              03. Estudios
            </span>
          </div>
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 font-poppins text-center md:text-left">
          Formación Académica<span className="text-indigo-500">_</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 auto-rows-[200px]">
          
          {/* Título Principal: Ingeniería en la UCA */}
          <div className="bento-item md:col-span-2 md:row-span-2 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden group">
             {/* Decoración de fondo */}
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform duration-500">
               <svg className="w-40 h-40 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>
            </div>
            
            <span className="text-indigo-200 font-mono text-sm mb-2">2024</span>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">Ingeniero Informático</h3>
            <p className="text-indigo-100 text-lg opacity-90">Universidad Centroamericana José Simeón Cañas (UCA)</p>
          </div>

          {/* Bachillerato: Santa Cecilia */}
          <div className="bento-item bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-center">
            <span className="text-slate-500 font-mono text-xs mb-1">2017</span>
            <h4 className="text-lg font-bold text-white">Bachiller en Sistemas</h4>
            <p className="text-slate-400 text-sm">Colegio Santa Cecilia</p>
          </div>

          {/* Diploma de Inglés: ITCA */}
          <div className="bento-item bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-center items-center text-center hover:border-indigo-500/50 transition-colors">
            <div className="text-3xl mb-3">🇺🇸</div>
            <h4 className="text-xl font-bold text-white uppercase tracking-tight">English Diploma</h4>
            <p className="text-slate-400 text-sm mt-1">ITCA FEPADE</p>
            <span className="text-[10px] font-mono text-indigo-400 mt-2">Certified Proficiency</span>
          </div>

        </div>
      </div>
    </section>
  );
};