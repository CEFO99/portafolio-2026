import React, { useState, useEffect } from "react";

export const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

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
          flex items-center gap-6 px-6 py-3 rounded-full border transition-all duration-500 pointer-events-auto
          ${scrolled
            ? "bg-slate-900/80 backdrop-blur-lg border-indigo-500/20 shadow-2xl w-[90%] max-w-[600px]" // Ancho fijo para la isla
            : "bg-transparent border-transparent w-[95%] max-w-4xl" // Ancho extendido al inicio
          }
`}
      >
        {/* Logo Minimalista */}
        <div className="text-white font-bold tracking-tighter text-lg border-r border-slate-700 pr-6 mr-2">
          CEFO<span className="text-indigo-500">_</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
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

        {/* Botón de Acción Principal */}
        <div className="ml-4 pl-6 border-l border-slate-700 hidden sm:block">
          <a
            href="#contacto"
            className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-tighter"
          >
            Contacto
          </a>
        </div>
      </nav>
    </header>
  );
};