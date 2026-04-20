import React from "react";

export const ProjectCard = ({ title, description, tags, type, image, onClick, revealClass }) => {
  return (
    <div 
      className={`${revealClass} group bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden transition-all hover:bg-slate-800/60 cursor-pointer`}
      onClick={onClick}
    >
      {/* Contenedor de la Imagen / Mockup */}
      <div className="relative h-48 w-full overflow-hidden border-b border-slate-800">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay sutil al hacer hover */}
        <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-white text-xs font-mono bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">
            Click para expandir
          </span>
        </div>
      </div>

      {/* Contenido de la Card */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 font-poppins">{title}</h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="text-[9px] font-mono text-indigo-300">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};