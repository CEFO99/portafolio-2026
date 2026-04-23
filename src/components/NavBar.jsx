import React, { useState, useEffect } from "react";

export const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Estado para el menú móvil

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled((prev) => {
        if (prev !== isScrolled) return isScrolled;
        return prev;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Experiencia", href: "#experiencia" },
    { name: "Educación", href: "#educacion" },
    { name: "Proyectos", href: "#proyectos" },
  ];

  return (
    <header className="fixed top-6 transition-all w-full z-[100] px-4 flex justify-center pointer-events-none">
      <nav
        className={`
          relative flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-500 pointer-events-auto
          ${scrolled
            ? "bg-slate-900/80 backdrop-blur-lg border-indigo-500/20 shadow-2xl w-[95%] max-w-[600px]" 
            : "bg-transparent border-transparent w-[95%] max-w-4xl"
          }
          ${isOpen && "rounded-[2rem] bg-slate-900 border-indigo-500/40"} // Ajuste cuando está abierto
        `}
      >
        {/* Lado Izquierdo: Logo */}
        <div className="flex items-center">
          <div className="text-white font-bold tracking-tighter text-lg border-r border-slate-700 pr-6 mr-2">
            CEFO<span className="text-indigo-500">_</span>
          </div>

          {/* Links Escritorio (Ocultos en móvil) */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-400 text-xs font-mono hover:text-white transition-colors uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Lado Derecho: Botón Contacto (Escritorio) + Hamburguesa (Móvil) */}
        <div className="flex items-center">
          <div className="hidden sm:block ml-4 pl-6 border-l border-slate-700">
            <a
              href="#contacto"
              className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-tighter"
            >
              Contacto
            </a>
          </div>

          {/* Botón Hamburguesa Móvil */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 ml-4 outline-none"
          >
            <span className={`h-0.5 w-6 bg-indigo-500 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
            <span className={`h-0.5 w-6 bg-indigo-500 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
            <span className={`h-0.5 w-6 bg-indigo-500 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </button>
        </div>

        {/* Menú Desplegable Móvil */}
        <div 
          className={`
            absolute top-16 left-0 w-full overflow-hidden transition-all duration-500 ease-in-out md:hidden
            ${isOpen ? "max-h-64 opacity-100 mt-2" : "max-h-0 opacity-0"}
          `}
        >
          <div className="bg-slate-900/95 backdrop-blur-xl border border-indigo-500/20 rounded-[2rem] p-6 flex flex-col gap-4 shadow-2xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-300 text-xs font-mono hover:text-indigo-400 transition-colors uppercase tracking-widest border-b border-slate-800 pb-2"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setIsOpen(false)}
              className="text-indigo-400 text-xs font-bold uppercase tracking-widest pt-2"
            >
              Iniciar Proyecto _
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};