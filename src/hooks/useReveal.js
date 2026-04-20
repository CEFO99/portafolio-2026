import { useEffect } from "react";

export const useReveal = (className, origin = "bottom", delay = 200) => {
  useEffect(() => {
    if (typeof ScrollReveal !== "undefined") {
      ScrollReveal().reveal(className, {
        origin: origin,
        distance: "30px",
        duration: 800,
        delay: delay,
        easing: "cubic-bezier(0.5, 0, 0, 1)",
        reset: false, // Vital para evitar parpadeos futuros
      });
    }
  }, [className, origin, delay]);
};