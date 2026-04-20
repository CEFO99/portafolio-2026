import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Header } from "./pages/Header";
import { About } from "./pages/About";
import { Experience } from "./pages/Experience";
import { Skills } from "./pages/Skills";
import { Projects } from "./pages/Projects";
import { Education } from "./pages/Education";
import { Footer } from "./components/Footer";
import { NavBar } from "./components/NavBar";
import { ContactBento } from "./components/ContactForm";

function App() {

  return (
    <>
      <NavBar />
      <section id="inicio">
        <Header />
      </section>
      <section id="sobre-mi">
        <About />
      </section>
      <section id="experiencia">
        <Experience />
      </section>
      <section id="educacion">
        <Education />
      </section>
      <section id="habilidades">
        <Skills />
      </section>
      <section id="proyectos">
        <Projects />
      </section>
      <section id="contacto">
        <ContactBento />
      </section>
      <Footer />
    </>
  );
}

export default App;
