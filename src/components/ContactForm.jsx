export const ContactBento = () => {
  return (
    <section id="contacto" className="py-24 bg-gray-950">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card Principal: LinkedIn */}
        <a href="https://www.linkedin.com/in/icesarfigueroa/" target="_blank" rel="noopener noreferrer"
           className="md:col-span-2 bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:border-indigo-500 transition-all group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-indigo-400 font-mono text-sm mb-2">// Red Profesional</p>
              <h3 className="text-3xl font-bold text-white">Conectemos en LinkedIn</h3>
              <p className="text-slate-400 mt-4">Para propuestas laborales o networking</p>
            </div>
            <div className="bg-indigo-500/10 p-4 rounded-2xl group-hover:bg-indigo-500 transition-colors">
               <svg className="w-8 h-8 text-indigo-500 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
               </svg>
            </div>
          </div>
        </a>

        {/* Card: GitHub */}
        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between">
          <p className="text-slate-500 font-mono text-xs">REPOSITORIOS</p>
          <h4 className="text-white font-bold text-xl mt-4">Explora mi código en GitHub</h4>
          <a href="https://github.com/CEFO99?tab=repositories" target="_blank" rel="noopener noreferrer" className="mt-6 text-indigo-400 hover:underline text-sm italic">github.com/CEFO99</a>
        </div>

        {/* Card: Email Directo */}
        <div className="bg-indigo-600 p-8 rounded-3xl flex flex-col justify-between group cursor-pointer">
          <h4 className="text-white font-bold text-2xl">¿Tienes un proyecto en mente?</h4>
          <p className="text-indigo-100 mt-2 text-sm">Hablemos por correo directamente.</p>
          <a href="mailto:cesarefo21@gmail.com" className="mt-8 bg-white text-indigo-600 text-center py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
            Enviar Email
          </a>
        </div>

        {/* Card: Location (San Salvador) */}
        <div className="md:col-span-2 bg-slate-900/40 border border-slate-800 p-8 rounded-3xl flex items-center justify-between overflow-hidden relative">
           <div className="z-10">
              <p className="text-slate-500 font-mono text-xs uppercase tracking-tighter">Ubicación Actual</p>
              <h4 className="text-white font-bold text-xl">San Salvador, El Salvador</h4>
              <p className="text-slate-400 text-sm mt-1">Disponible para proyectos remotos (UTC-6)</p>
           </div>
           {/* Decoración: Un mapa minimalista o coordenadas en el fondo */}
           <div className="absolute right-[-10%] opacity-10">
              <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
           </div>
        </div>

      </div>
    </section>
  );
};