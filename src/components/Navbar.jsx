import React, { useEffect, useRef, useState } from "react";
import useActiveSection from "../custom_hooks/useActiveSection";

const menus = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Experiences", id: "experiences" },
  { name: "Projects", id: "projects" },
  { name: "Certifications", id: "certifications" },
  { name: "Contact", id: "contact" },
];

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });
};

const Navbar = () => {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRefs = useRef([]);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const index = menus.findIndex((m) => m.id === active);
    if (menuRefs.current[index] && window.innerWidth >= 768) {
      setUnderline({
        left: menuRefs.current[index].offsetLeft,
        width: menuRefs.current[index].offsetWidth,
      });
    }
  }, [active]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
        const index = menus.findIndex((m) => m.id === active);
        if (menuRefs.current[index]) {
          setUnderline({
            left: menuRefs.current[index].offsetLeft,
            width: menuRefs.current[index].offsetWidth,
          });
        }
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [active]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/80 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl h-20 mx-auto px-6 md:px-10 flex items-center justify-between">
        <div
          className="text-2xl font-bold text-teal-400 cursor-pointer tracking-wider"
          onClick={() => scrollTo("home")}
        >
          Kevin.
        </div>

        <div className="hidden md:flex relative gap-12 text-zinc-300 font-medium">
          {menus.map((menu, index) => (
            <button
              key={menu.id}
              ref={(el) => (menuRefs.current[index] = el)}
              onClick={() => scrollTo(menu.id)}
              className={`cursor-pointer transition-colors duration-300 py-2 hover:text-teal-400 ${
                active === menu.id ? "text-teal-400" : ""
              }`}
            >
              {menu.name}
            </button>
          ))}
          <span
            className="absolute bottom-0 h-[2px] bg-teal-400 transition-all duration-300 rounded-full"
            style={{
              left: underline.left,
              width: underline.width,
            }}
          />
        </div>

        <button
          className="md:hidden text-zinc-300 hover:text-teal-400 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-zinc-950/95 backdrop-blur-lg border-t border-zinc-800 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center py-6 gap-6 text-zinc-300">
          {menus.map((menu) => (
            <button
              key={menu.id}
              onClick={() => {
                scrollTo(menu.id);
                setIsMobileMenuOpen(false);
              }}
              className={`text-lg font-medium transition-colors ${
                active === menu.id ? "text-teal-400" : "hover:text-teal-400"
              }`}
            >
              {menu.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
