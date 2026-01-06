import React, { useState } from "react";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/solid";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { id: "problem", label: "Le Problème" },
    { id: "solution", label: "La Solution" },
    { id: "target", label: "Pour Qui" },
    { id: "ambassador", label: "Programme" },
    { id: "faq", label: "FAQ" },
  ];

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const scrollToForm = () => {
    const form = document.getElementById("application-form");
    if (form) {
      form.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#030420]/95 backdrop-blur-md border-b border-[#0c0fac]/20 shadow-2xl shadow-[#0c0fac]/5"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
<button
  onClick={() => scrollToSection("hero")}
  className="group flex items-center gap-3 transition-opacity duration-300 hover:opacity-90"
  aria-label="Retour à l'accueil"
>
  {/* Logo Container */}
  <div className="flex items-center gap-2">
    
    {/* Text Logo */}
    <div className="leading-none">
      <div className="flex items-end gap-1">
        <span className="text-2xl md:text-3xl font-serif font-semibold text-[#f2c94c] tracking-wide">
          Rabi
        </span>
        <span className="text-sm md:text-base font-bold text-[#f2c94c] mb-1">
          AI
        </span>
      </div>

      {/* Wave + Arrow */}
      <div className="flex items-center gap-1 mt-0.5">
        <svg
          width="60"
          height="12"
          viewBox="0 0 60 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#f2c94c]"
        >
          <path
            d="M1 6C8 2 14 10 21 6C28 2 34 10 41 6C48 2 54 10 59 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M55 2L59 6L55 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</button>


        {/* Menu Desktop */}
        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="px-4 py-2 text-sm font-semibold text-white/80 hover:text-white transition-all duration-300 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] group-hover:w-full transition-all duration-300"></span>
            </button>
          ))}
        </div>

        {/* Bouton CTA Desktop */}
        <div className="hidden md:block">
          <button
            onClick={scrollToForm}
            className="group relative inline-flex items-center gap-2 px-6 py-3 font-bold text-white text-sm overflow-hidden rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#0c0fac]/50"
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#4d52ff] to-[#0c0fac] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Shine effect */}
            <div className="absolute inset-0 overflow-hidden rounded-lg">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-all duration-500"></div>
            </div>

            <span className="relative flex items-center gap-2">
              Postuler maintenant
              <ChevronRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* Bouton hamburger mobile */}
        <button
          className="md:hidden relative z-40 p-2 text-white hover:bg-[#0c0fac]/10 rounded-lg transition-colors duration-300"
          onClick={toggleMenu}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Menu Mobile */}
      <div
        className={`md:hidden fixed top-[72px] left-0 right-0 bg-[#030420]/98 backdrop-blur-lg border-b border-[#0c0fac]/20 transition-all duration-300 ease-out overflow-hidden shadow-2xl shadow-[#0c0fac]/10 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 space-y-2">
          {navLinks.map((link, index) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="w-full text-left px-4 py-3 text-base font-semibold text-white/80 hover:text-white hover:bg-[#0c0fac]/10 rounded-lg transition-all duration-300"
              style={{
                animationDelay: isOpen ? `${index * 50}ms` : "0ms",
              }}
            >
              {link.label}
            </button>
          ))}

          {/* Divider */}
          <div className="py-2">
            <div className="h-px bg-gradient-to-r from-transparent via-[#0c0fac]/30 to-transparent"></div>
          </div>

          {/* Bouton CTA Mobile */}
          <button
            onClick={scrollToForm}
            className="w-full group relative px-4 py-4 font-bold text-white text-center rounded-lg overflow-hidden transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#4d52ff] to-[#0c0fac] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center justify-center gap-2">
              Postuler au programme
              <ChevronRightIcon className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm -z-10"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;