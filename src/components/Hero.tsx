import React from "react";
import { ChevronRightIcon, SparklesIcon } from "@heroicons/react/24/solid";

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 md:px-12 pt-24 relative overflow-hidden bg-[#030420]"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-20 -left-40 w-80 h-80 bg-[#0c0fac]/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-40 -right-40 w-80 h-80 bg-[#0c0fac]/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-[#0c0fac]/15 rounded-full blur-3xl animate-blob animation-delay-4000"></div>

        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(12, 15, 172, 0.5) 25%, rgba(12, 15, 172, 0.5) 26%, transparent 27%, transparent 74%, rgba(12, 15, 172, 0.5) 75%, rgba(12, 15, 172, 0.5) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(12, 15, 172, 0.5) 25%, rgba(12, 15, 172, 0.5) 26%, transparent 27%, transparent 74%, rgba(12, 15, 172, 0.5) 75%, rgba(12, 15, 172, 0.5) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0c0fac]/20 to-[#0c0fac]/10 border border-[#0c0fac]/60 rounded-full backdrop-blur-sm hover:border-[#0c0fac] transition-all duration-300 group cursor-default shadow-lg shadow-[#0c0fac]/10">
            <SparklesIcon className="h-4 w-4 text-[#0c0fac] group-hover:animate-spin" />
            <span className="text-sm font-semibold text-[#0c0fac]">
              Programme Ambassadeur — Places limitées
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight tracking-tight">
              Le copilote de performance
              <br />
              <span className="bg-gradient-to-r from-[#0c0fac] via-[#4d52ff] to-[#0c0fac] bg-clip-text text-transparent">
                pensé pour les agences
              </span>
              <br />
              marketing.
            </h1>

            <p className="text-xl md:text-2xl text-white/90 max-w-3xl leading-relaxed font-medium">
              Centralisez vos données Ads, prouvez votre valeur sans stress,
              <br className="hidden md:block" />
              et gagnez du temps sur le reporting grâce à l'IA.
            </p>

            {/* Key benefits bullets */}
            <div className="pt-4 space-y-3 max-w-3xl">
              {[
                "Un seul dashboard par client",
                "ROI, CPL et leads connectés au business réel",
                "Alertes intelligentes avant que le client panique",
                "Résumés automatiques compréhensibles par vos clients"
              ].map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 group"
                >
                  <div className="mt-1 w-5 h-5 rounded-full bg-gradient-to-br from-[#0c0fac] to-[#4d52ff] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-lg text-white/85 font-medium leading-tight">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            {/* Primary CTA */}
            <button
              onClick={() => scrollToSection("application-form")}
              className="group relative inline-flex items-center justify-center gap-2 px-10 py-5 font-bold text-white text-lg overflow-hidden rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#0c0fac]/50"
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#4d52ff] to-[#0c0fac] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Shine effect */}
              <div className="absolute inset-0 overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 group-hover:translate-x-full transition-all duration-500"></div>
              </div>

              <span className="relative flex items-center gap-2">
                Postuler au programme ambassadeur
                <ChevronRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>

          {/* Trust proof - subtle */}
          <div className="pt-8 flex items-center gap-6 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#0c0fac]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Aucune carte bancaire</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-[#0c0fac]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Aucun engagement long</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#0c0fac] text-sm font-semibold">
            Découvrir
          </span>
          <div className="w-6 h-10 border-2 border-[#0c0fac] rounded-full flex items-center justify-center">
            <div className="w-1 h-2 bg-[#0c0fac] rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes blob {
            0%, 100% {
              transform: translate(0, 0) scale(1);
            }
            25% {
              transform: translate(20px, -50px) scale(1.1);
            }
            50% {
              transform: translate(-20px, 20px) scale(0.9);
            }
            75% {
              transform: translate(50px, 50px) scale(1.05);
            }
          }

          .animate-blob {
            animation: blob 7s infinite;
          }

          .animation-delay-2000 {
            animation-delay: 2s;
          }

          .animation-delay-4000 {
            animation-delay: 4s;
          }
        `}
      </style>
    </section>
  );
};

export default Hero;