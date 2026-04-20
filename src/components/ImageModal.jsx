import React, { useState, useEffect } from "react";

export const ImageModal = ({ project, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reiniciar el índice cuando cambia el proyecto
  useEffect(() => {
    setCurrentIndex(0);
  }, [project]);

  if (!project) return null;

  // Manejar el caso de que solo haya una imagen o un arreglo
  const images = project.images || [project.image];

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div 
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-xl animate-fadeIn p-4"
      onClick={onClose}
    >
      {/* Botón Cerrar */}
      <button className="absolute top-8 right-8 text-white/50 hover:text-white z-50" onClick={onClose}>
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Navegación Izquierda */}
      {images.length > 1 && (
        <button className="absolute left-4 md:left-10 text-white/30 hover:text-white transition-all z-50" onClick={prevImage}>
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Contenedor de Imagen */}
      <div className="relative max-w-5xl w-full flex flex-col items-center animate-zoomIn">
        <img 
          src={images[currentIndex]} 
          alt={`Slide ${currentIndex}`} 
          className="rounded-2xl shadow-2xl max-h-[75vh] object-contain border border-white/10"
          onClick={(e) => e.stopPropagation()}
        />
        
        {/* Indicador de posición (Puntos tipo iOS) */}
        <div className="mt-8 flex gap-2">
          {images.map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentIndex === i ? "w-8 bg-indigo-500" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>

        <div className="mt-4 text-center">
           <h3 className="text-white font-bold text-xl">{project.title}</h3>
           <p className="text-slate-500 text-sm font-mono mt-1 uppercase tracking-widest">
             Vista {currentIndex + 1} de {images.length}
           </p>
        </div>
      </div>

      {/* Navegación Derecha */}
      {images.length > 1 && (
        <button className="absolute right-4 md:right-10 text-white/30 hover:text-white transition-all z-50" onClick={nextImage}>
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
};