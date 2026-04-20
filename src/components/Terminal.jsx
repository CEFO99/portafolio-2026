import React from 'react';

// 1. Sub-componente para limpiar el código principal
const CodeLine = ({ indent = 0, tag, children, className = "" }) => (
  <p className={`font-mono text-xs font-normal tracking-wide text-violet-400 ${indent === 3 ? 'ml-3' : indent === 6 ? 'ml-6' : ''}`}>
    <span className="text-slate-500">&lt;</span>
    <span className="text-pink-400">{tag}</span>
    {className && (
      <span className="ml-2">
        className<span className="text-slate-500">=</span>
        <span className="relative inline-block px-1 before:absolute before:-inset-0.5 before:block before:rounded before:bg-blue-500/10">
          <span className="relative text-blue-400">"{className}"</span>
        </span>
      </span>
    )}
    <span className="text-slate-500">&gt;</span>
    {children}
    {children && (
      <>
        <span className="text-slate-500">&lt;/</span>
        <span className="text-pink-400">{tag}</span>
        <span className="text-slate-500">&gt;</span>
      </>
    )}
  </p>
);

export const Terminal = () => {
  return (
    <div className="terminal m-16 md:m-4 lg:m-8 xl:m-16">
      <div className="relative rounded-lg bg-gray-900 p-2 shadow-2xl">
        {/* Header de la Terminal */}
        <div className="relative flex text-center mb-2">
          <div className="flex pl-3.5 pt-3">
            <div className="mr-1.5 h-3 w-3 rounded-full bg-red-500"></div>
            <div className="mr-1.5 h-3 w-3 rounded-full bg-yellow-500"></div>
            <div className="mr-1.5 h-3 w-3 rounded-full bg-green-500"></div>
          </div>
          <span className="absolute inset-x-0 top-2 text-xs text-slate-500 font-mono">
            AboutMe.jsx
          </span>
        </div>

        {/* Contenido de la Terminal */}
        <div className="mt-5 space-y-1.5 px-5 pb-10">
          <CodeLine tag="Card">
            
            <CodeLine indent={3} tag="Nombre">
              <span className="relative inline-block px-1 text-blue-400 bg-blue-500/10 rounded">César Figueroa</span>
            </CodeLine>

            <CodeLine indent={3} tag="Edad">
              <span className="relative inline-block px-1 text-blue-400 bg-blue-500/10 rounded">27</span>
            </CodeLine>

            <CodeLine indent={3} tag="Flex" className="mt-3">
              <CodeLine indent={3} tag="Text">
                <span className="text-blue-400">Soy un Ingeniero Informático apasionado por la automatización y el desarrollo eficiente. 
            Actualmente me desempeño como Analista de Relación con el Negocio, facilitando la 
            integración tecnológica entre los procesos comerciales y soluciones robustas.
            {"\n\n"}
            Mi enfoque principal es optimizar flujos mediante Power Platform, mientras escalo 
            mis habilidades hacia la Arquitectura de Software, dominando tecnologías como React, 
            Python y ecosistemas SAP.</span>
              </CodeLine>
            </CodeLine>
          </CodeLine>
        </div>
      </div>
    </div>
  );
};