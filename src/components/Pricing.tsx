import React from "react";
import {
  SparklesIcon,
  ChartBarIcon,
  BellAlertIcon,
  DocumentTextIcon,
  EyeIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const SolutionSection: React.FC = () => {
  const features: Feature[] = [
    {
      icon: <ChartBarIcon className="h-6 w-6" />,
      title: "Connexion Meta Ads, Google Ads, CRM",
      description: "Toutes vos sources de données centralisées en un seul endroit",
    },
    {
      icon: <SparklesIcon className="h-6 w-6" />,
      title: "KPI business par client (ROI, CPL réel, évolution des leads)",
      description: "Métriques orientées business, pas juste des vanity metrics",
    },
    {
      icon: <BellAlertIcon className="h-6 w-6" />,
      title: "Alertes IA en cas d'anomalie ou de risque",
      description: "Anticipez les problèmes avant que le client ne les détecte",
    },
    {
      icon: <DocumentTextIcon className="h-6 w-6" />,
      title: "Résumés automatiques prêts à être partagés",
      description: "Générez des rapports compréhensibles sans effort manuel",
    },
    {
      icon: <EyeIcon className="h-6 w-6" />,
      title: "Vision claire pour l'agence ET pour le client",
      description: "Un langage commun qui élimine les malentendus",
    },
  ];

  return (
    <section
      id="solution"
      className="py-20 md:py-32 px-6 md:px-12 bg-gradient-to-b from-[#030420] via-[#0a0b2e] to-[#030420] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#0c0fac]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#4d52ff]/5 rounded-full blur-3xl"></div>
        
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
        <div className="mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Ce que nous construisons
          </h2>
          
          <p className="text-2xl md:text-3xl text-white/90 font-semibold leading-relaxed max-w-4xl">
            Un outil qui transforme la data Ads en preuves business claires, automatiquement.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-xl border border-[#0c0fac]/30 bg-gradient-to-br from-[#0c0fac]/5 to-transparent backdrop-blur-xl hover:border-[#0c0fac]/60 hover:from-[#0c0fac]/10 transition-all duration-300"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0c0fac]/0 to-[#4d52ff]/0 group-hover:from-[#0c0fac]/10 group-hover:to-[#4d52ff]/5 transition-all duration-300 pointer-events-none"></div>

              <div className="relative flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 p-3 rounded-lg bg-gradient-to-br from-[#0c0fac] to-[#4d52ff] text-white group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#0c0fac]/20">
                  {feature.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#0c0fac] group-hover:to-[#4d52ff] group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Result Highlight Box */}
        <div className="relative group">
          {/* Animated gradient border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#0c0fac] via-[#4d52ff] to-[#0c0fac] rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
          
          {/* Main box */}
          <div className="relative p-8 md:p-12 rounded-xl border border-[#0c0fac]/50 bg-gradient-to-br from-[#0c0fac]/15 via-[#030420] to-transparent backdrop-blur-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Icon */}
              <div className="flex-shrink-0 p-4 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-xl shadow-green-500/30">
                <CheckCircleIcon className="h-10 w-10 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/50 mb-4">
                  <span className="text-xs font-bold text-green-400 uppercase tracking-wider">
                    Le résultat
                  </span>
                </div>
                
                <p className="text-2xl md:text-3xl font-black text-white leading-tight">
                  🎯 Moins de stress, moins de reporting manuel, plus de valeur perçue.
                </p>
              </div>

              {/* Decorative element */}
              <div className="hidden lg:block flex-shrink-0 opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500">
                <svg
                  className="h-20 w-20 text-[#0c0fac]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>

            {/* Additional value points */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "Temps gagné",
                "Clients rassurés",
                "Performance prouvée",
              ].map((point, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/10"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#0c0fac] to-[#4d52ff]"></div>
                  <span className="text-sm font-semibold text-white/80">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .group > div {
            animation: slideInUp 0.6s ease-out forwards;
            opacity: 0;
          }
        `}
      </style>
    </section>
  );
};

export default SolutionSection;