import imgPortfolio from "../assets/images/portafolio1.webp"
import imgPortfolio2 from "../assets/images/portafolio2.webp"
import imgInventario from "../assets/images/inventariocsharp.webp"
import imgParking1 from "../assets/images/parking1.webp"
import imgParking2 from "../assets/images/parking2.webp"
import imgParking3 from "../assets/images/parking3.webp"
import imgAndroid1 from "../assets/images/android1.webp"
import imgPowerApp from "../assets/images/powerapp1.webp"

export const PROJECTS_DATA = [
  {
    title: "Parking Automator",
    slug: "park_bot",
    description: "Script de Python para la gestión automatizada de espacios de parqueo utilizando Selenium y Requests.",
    tags: ["Python", "Selenium", "WebScraping"],
    repo: "https://github.com/tu-usuario/proyecto1",
    link: "#",
    image: imgParking1,
    images: [imgParking1, imgParking2, imgParking3] // Ejemplo de proyecto con múltiples imágenes
  },
  {
    title: "Portfolio React + Tailwind",
    slug: "portfolio_v1",
    description: "Sitio web personal con animaciones avanzadas y componentes reutilizables.",
    tags: ["React", "Tailwind", "Vite"],
    repo: "https://github.com/tu-usuario/portfolio",
    link: "https://tu-demo.com",
    image: imgPortfolio,
    images: [imgPortfolio, imgPortfolio2] // Ejemplo de proyecto con múltiples imágenes
  },
  {
    title: "Sistema de inventario C#",
    slug: "inventario_csharp",
    description: "Aplicación de gestión de inventario desarrollada en C# con interfaz gráfica.",
    tags: ["CSharp", "WindowsForms", "SQLServer"],
    repo: "https://github.com/tu-usuario/inventario-csharp",
    link: "#",
    image: imgInventario,
    images: [imgInventario] // Ejemplo de proyecto con múltiples imágenes
  },
  {
    title: "Control de gastos Kotlin",
    slug: "gastos_kotlin",
    description: "Aplicación de gestión de gastos desarrollada en Kotlin con interfaz gráfica.",
    tags: ["Kotlin", "AndroidStudio", "Mobile"],
    repo: "https://github.com/tu-usuario/gastos-kotlin",
    link: "#",
    image: imgAndroid1,
    images: [imgAndroid1] // Ejemplo de proyecto con múltiples imágenes
  },
  {
    title: "Aplicaciones Power Platform",
    slug: "power_platform",
    description: "Aplicaciones Low-Code desarrolladas en Power Platform para optimización de procesos empresariales.",
    tags: ["PowerApps", "PowerAutomate", "PowerBI"],
    repo: "https://github.com/tu-usuario/power-platform",
    link: "#",
    image: imgPowerApp,
    images: [imgPowerApp] // Ejemplo de proyecto con múltiples imágenes
  }
];