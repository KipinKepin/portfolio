import { useEffect, useState } from "react";

const routes = {
  home: "/",
  about: "/about",
  experiences: "/experiences",
  projects: "/projects",
  certifications: "/certifications",
  contact: "/contact",
};

const useActiveSection = () => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        // Balik logikanya: kita periksa semua entry yang sedang memotong viewport
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;

            // Cek apakah sectionId ada di dalam daftar routes kita
            if (routes[sectionId]) {
              setActive(sectionId);
              window.history.replaceState({}, "", routes[sectionId]);
            }
          }
        });
      },
      {
        rootMargin: "-20% 0px -40% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return active;
};

export default useActiveSection;
