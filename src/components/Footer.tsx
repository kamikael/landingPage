import { BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import { useLocation } from "react-router-dom";

const ResponsiveFooter: React.FC = () => {
  const location = useLocation();
  const hideFooter = ["/reservation"];
  const shouldHideFooter = hideFooter.includes(location.pathname);

  const navLinks =  [
    { id: "problem", label: "Le Problème" },
    { id: "solution", label: "La Solution" },
    { id: "target", label: "Pour Qui" },
    { id: "ambassador", label: "Programme" },
    { id: "faq", label: "FAQ" },
  ];
  const reseau = [
    { icone: BsTwitter, link: "https://x.com/kamikael1" },
    { icone: BsInstagram, link: "https://www.instagram.com/kami.architectesystem/" },
    { icone: BsLinkedin, link: "https://www.linkedin.com/in/kami-mbarga-11598839b" }
  ];

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (shouldHideFooter) return null;

  return (
    <footer className="bg-[#030420] border-t border-[#0c0fac]/20 w-full p-8 md:p-12 relative overflow-hidden">
      {/* Effets lumineux d’arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-72 h-72 bg-[#0c0fac]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#4d52ff]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10">
        {/* Liens principaux */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {navLinks.map((item, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(item.id)}
              className="text-[0.9rem] text-white/70 font-medium cursor-pointer hover:text-transparent hover:bg-gradient-to-r hover:from-[#0c0fac] hover:to-[#4d52ff] hover:bg-clip-text transition-all duration-300"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Icônes sociales */}
        <div className="flex items-center gap-4">
          {reseau.map((Icon, i) => (
            <a
            href={Icon.link}
              key={i}
              className="text-[1.4rem] text-white/70 p-2 rounded-full transition-all duration-300 hover:scale-110 hover:text-white bg-gradient-to-br from-[#0c0fac]/10 to-transparent hover:from-[#0c0fac] hover:to-[#4d52ff]"
            >
              <Icon.icone />
            </a>
          ))}
        </div>

        {/* Séparateur */}
        <div className="border-t border-[#0c0fac]/20 w-full max-w-3xl pt-6 text-center">
          <p className="text-[0.85rem] text-white/50">
            © 2025{" "}
            <span className="font-semibold text-transparent bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] bg-clip-text">
              IA Francophone
            </span>
            . Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default ResponsiveFooter;
