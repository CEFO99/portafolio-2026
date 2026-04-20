import React from "react";
// Importa según el prefijo del nombre

// Agregamos valores por defecto directamente en las props
export const SkillCard = ({ name, Icon, color, category, level, revealClass }) => {
  return (
    <div className={`${revealClass} group bg-slate-900/40 border border-slate-800 p-5 rounded-2xl transition-all hover:bg-slate-800 hover:border-indigo-500/30`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 rounded-xl bg-slate-800 group-hover:scale-110 transition-transform" style={{ color: color }}>
          <Icon size="1.5em" />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm">{name}</h4>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">{category}</span>
        </div>
      </div>

      {/* Barra de Progreso */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[9px] font-mono text-slate-500 uppercase tracking-tighter">
          <span>Proficiency</span>
          <span>{level}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          {/* Animación de la barra: se llena al cargar */}
          <div 
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{ 
              width: `${level}%`, 
              backgroundColor: color,
              boxShadow: `0 0 10px ${color}40` // Un brillo sutil del mismo color
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};