export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-slate-900 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Lado Izquierdo: Branding */}
        <div className="text-center md:text-left">
          <div className="text-white font-bold text-xl tracking-tighter mb-2">
            CEFO<span className="text-indigo-500">.</span>
          </div>
          <p className="text-slate-500 text-xs font-mono uppercase tracking-widest">
            Software Architect & Business Analyst
          </p>
        </div>

        {/* Lado Derecho: Info Técnica */}
        <div className="text-center md:text-right space-y-2">
          <div className="flex justify-center md:justify-end gap-6 mb-4">
            <a href="#inicio" className="text-slate-400 hover:text-white text-xs transition-colors">Inicio</a>
            <a href="#proyectos" className="text-slate-400 hover:text-white text-xs transition-colors">Proyectos</a>
            <a href="#contacto" className="text-slate-400 hover:text-white text-xs transition-colors">Contacto</a>
          </div>
          
          <p className="text-slate-600 text-[10px] font-mono uppercase">
            © {currentYear} — Built with React & Tailwind
          </p>
          <p className="text-[10px] text-indigo-500/50 font-mono">
            V.2.0.26 // DEPLOYED_IN_SAN_SALVADOR
          </p>
        </div>

      </div>
    </footer>
  );
};