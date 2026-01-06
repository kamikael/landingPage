import React from "react";
import {
  SparklesIcon,
  CheckCircleIcon,
  RocketLaunchIcon,
  UserGroupIcon,
  ChartBarIcon,
  LightBulbIcon,
} from "@heroicons/react/24/solid";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Expectation {
  icon: React.ReactNode;
  text: string;
}

const AmbassadorSection: React.FC = () => {
  const benefits: Benefit[] = [
    {
      icon: <CheckCircleIcon className="h-6 w-6" />,
      title: "Licence gratuite pendant la phase de test",
      description: "Accès complet sans aucun coût durant toute la période ambassadeur",
    },
    {
      icon: <RocketLaunchIcon className="h-6 w-6" />,
      title: "Accès prioritaire aux fonctionnalités",
      description: "Découvrez et testez les nouvelles features avant tout le monde",
    },
    {
      icon: <UserGroupIcon className="h-6 w-6" />,
      title: "Échange direct avec l'équipe produit",
      description: "Ligne directe avec nos développeurs et product managers",
    },
    {
      icon: <LightBulbIcon className="h-6 w-6" />,
      title: "Influence réelle sur la roadmap",
      description: "Vos retours façonnent directement l'évolution du produit",
    },
  ];

  const expectations: Expectation[] = [
    {
      icon: <ChartBarIcon className="h-5 w-5" />,
      text: "Utilisation réelle avec vos clients",
    },
    {
      icon: <SparklesIcon className="h-5 w-5" />,
      text: "Feedback structuré",
    },
    {
      icon: <CheckCircleIcon className="h-5 w-5" />,
      text: "Retours sur la valeur perçue côté client",
    },
  ];

  const scrollToForm = () => {
    const form = document.getElementById("application-form");
    if (form) {
      form.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="ambassador"
      className="py-20 md:py-32 px-6 md:px-12 bg-gradient-to-b from-[#030420] via-[#0a0b2e] to-[#030420] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#0c0fac]/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-[#4d52ff]/10 rounded-full blur-3xl"></div>
        
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(12, 15, 172, 0.5) 25%, rgba(12, 15, 172, 0.5) 26%, transparent 27%),
              linear-gradient(90deg, transparent 24%, rgba(12, 15, 172, 0.5) 25%, rgba(12, 15, 172, 0.5) 26%, transparent 27%)
            `,
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0c0fac]/20 to-[#4d52ff]/10 border border-[#0c0fac]/60 backdrop-blur-sm mb-6 shadow-lg shadow-[#0c0fac]/20">
            <SparklesIcon className="h-5 w-5 text-[#0c0fac]" />
            <span className="text-sm font-bold text-[#0c0fac] uppercase tracking-wider">
              Places limitées
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            🤝 Programme Ambassadeur
            <br />
            <span className="bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] bg-clip-text text-transparent">
              Phase Early Access
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium">
            Nous ouvrons un nombre limité de places pour des agences qui veulent :
          </p>
        </div>

        {/* Three Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            "Tester l'outil en conditions réelles",
            "Donner un feedback terrain honnête",
            "Participer activement à la construction du produit",
          ].map((point, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-[#0c0fac]/30 bg-gradient-to-br from-[#0c0fac]/5 to-transparent backdrop-blur-xl hover:border-[#0c0fac]/60 hover:from-[#0c0fac]/10 transition-all duration-300"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#0c0fac] to-[#4d52ff] flex items-center justify-center text-white font-bold shadow-lg shadow-[#0c0fac]/30">
                  {index + 1}
                </div>
                <p className="text-lg text-white/90 font-medium leading-relaxed pt-0.5">
                  {point}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* What You Receive */}
          <div className="group relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

            {/* Card */}
            <div className="relative p-8 rounded-xl border border-[#0c0fac]/50 bg-gradient-to-br from-[#0c0fac]/10 via-[#030420] to-transparent backdrop-blur-xl h-full">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/50 mb-6">
                <CheckCircleIcon className="h-4 w-4 text-green-400" />
                <span className="text-xs font-bold text-green-400 uppercase tracking-wider">
                  Ce que vous recevez
                </span>
              </div>

              <h3 className="text-2xl font-black text-white mb-6">
                Avantages exclusifs
              </h3>

              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#0c0fac]/40 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 p-2 rounded-lg bg-gradient-to-br from-[#0c0fac] to-[#4d52ff] text-white shadow-lg shadow-[#0c0fac]/20">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What We Expect */}
          <div className="group relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#4d52ff] to-[#0c0fac] rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

            {/* Card */}
            <div className="relative p-8 rounded-xl border border-[#0c0fac]/50 bg-gradient-to-br from-[#4d52ff]/10 via-[#030420] to-transparent backdrop-blur-xl h-full">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/50 mb-6">
                <UserGroupIcon className="h-4 w-4 text-blue-400" />
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  Ce que nous attendons
                </span>
              </div>

              <h3 className="text-2xl font-black text-white mb-6">
                Votre engagement
              </h3>

              <div className="space-y-4">
                {expectations.map((expectation, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#4d52ff]/40 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 mt-1 p-2 rounded-lg bg-gradient-to-br from-[#4d52ff] to-[#0c0fac] text-white shadow-lg shadow-[#4d52ff]/20">
                      {expectation.icon}
                    </div>
                    <p className="text-base text-white/90 font-medium leading-relaxed pt-1">
                      {expectation.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Additional info box */}
              <div className="mt-6 p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
                <p className="text-sm text-white/80 leading-relaxed">
                  <span className="font-semibold text-blue-400">Note :</span> Nous cherchons des partenaires qui veulent vraiment améliorer leur agence, pas juste tester pour tester.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={scrollToForm}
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
              👉 Postuler au programme ambassadeur
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </button>

          <p className="mt-6 text-white/60 text-sm">
            Places limitées • Sélection sur profil • Réponse sous 48h
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default AmbassadorSection;