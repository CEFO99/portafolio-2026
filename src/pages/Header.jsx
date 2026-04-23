import React from "react";
import { BackgroundNodes } from "../components/BackgroundNodes";

export const Header = () => {
  return (
    <section className="relative h-screen w-full bg-gray-950 flex items-center justify-center overflow-hidden">

      {/* FONTO DE NODOS INTERACTIVOS */}
      <BackgroundNodes />

      <div className="relative z-10 text-center px-6">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 font-poppins tracking-tighter">
          Cesar<span className="text-indigo-500 italic">Figueroa</span>
        </h1>
        <h2 className="text-3xl md:text-5xl mb-6 font-bold text-white leading-[1.1]">
            Ingeniero de <br /> 
            <span className="text-indigo-500 italic">Sistemas</span> & Analista
          </h2>
        <p className="text-slate-400 font-mono text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Especializado en cerrar la brecha entre las necesidades empresariales y la tecnología,
          creando automatizaciones con Python y Power Platform.
        </p>

        {/*<div className="mt-10 flex gap-4 justify-center">
          <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-500 transition-all">
            Explorar Sistemas
          </button>
        </div>*/}
      </div>

      {/* Decoración lateral opcional 
      <div className="absolute bottom-10 left-10 text-white/5 font-mono text-[10px] hidden md:block">
        LAT_13.6894° N / LONG_89.1872° W <br />
        SAN SALVADOR, EL SALVADOR
      </div>
      */}
    </section>
  );
};