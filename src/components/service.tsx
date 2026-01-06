import React from "react";
import {
  ExclamationTriangleIcon,
  ClockIcon,
  ChartBarIcon,
  BellAlertIcon,
  FireIcon,
} from "@heroicons/react/24/solid";

const ProblemSection: React.FC = () => {
  const problems = [
    {
      icon: <ChartBarIcon className="h-6 w-6" />,
      text: "Trop d'outils, trop de dashboards",
    },
    {
      icon: <ClockIcon className="h-6 w-6" />,
      text: "Des heures perdues à expliquer des chiffres",
    },
    {
      icon: <ExclamationTriangleIcon className="h-6 w-6" />,
      text: "Des clients qui jugent sur des KPI mal compris",
    },
    {
      icon: <BellAlertIcon className="h-6 w-6" />,
      text: "Des problèmes détectés trop tard",
    },
    {
      icon: <FireIcon className="h-6 w-6" />,
      text: "Une pression constante pour « prouver la performance »",
    },
  ];

  return (
    <section
      id="problem"
      className="py-20 md:py-32 px-6 md:px-12 bg-[#030420] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0c0fac]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">
            Le problème réel des agences
          </h2>
          
          <div className="space-y-6">
            <p className="text-xl md:text-2xl text-white/80 font-medium leading-relaxed">
              Aujourd'hui, dans la plupart des agences 👇
            </p>

            {/* Problems List */}
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-4 p-5 rounded-xl border border-red-500/20 bg-gradient-to-r from-red-500/5 to-transparent backdrop-blur-sm hover:border-red-500/40 hover:from-red-500/10 transition-all duration-300"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="flex-shrink-0 mt-1 p-3 rounded-lg bg-gradient-to-br from-red-500/20 to-red-600/10 text-red-400 group-hover:scale-110 group-hover:from-red-500/30 transition-all duration-300">
                    {problem.icon}
                  </div>
                  <p className="text-lg md:text-xl text-white/85 font-medium leading-relaxed pt-2">
                    {problem.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Insight Box */}
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#0c0fac] via-[#4d52ff] to-[#0c0fac] rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
          
          {/* Main box */}
          <div className="relative p-8 md:p-10 rounded-xl border border-[#0c0fac]/40 bg-gradient-to-br from-[#0c0fac]/10 to-transparent backdrop-blur-xl">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-3 rounded-lg bg-gradient-to-br from-[#0c0fac] to-[#4d52ff]">
                <svg
                  className="h-8 w-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
                  Le problème n'est pas la data.
                </p>
                <p className="text-xl md:text-2xl text-white/90 font-semibold leading-relaxed">
                  C'est ce qu'on en fait (et comment on l'explique).
                </p>
              </div>
            </div>

            {/* Decorative arrow */}
            <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 text-[#0c0fac] opacity-50 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
              <svg
                className="h-12 w-12"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </div>
          </div>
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

          .group > div {
            animation: fadeInUp 0.6s ease-out forwards;
            opacity: 0;
          }
        `}
      </style>
    </section>
  );
};

export default ProblemSection;