import React from "react";
import {
  CheckCircleIcon,
  XCircleIcon,
  UserGroupIcon,
  BriefcaseIcon,
  ChartBarIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/solid";

interface TargetItem {
  icon: React.ReactNode;
  text: string;
}

const TargetSection: React.FC = () => {
  const forWho: TargetItem[] = [
    {
      icon: <UserGroupIcon className="h-5 w-5" />,
      text: "Fondateurs d'agences marketing",
    },
    {
      icon: <BriefcaseIcon className="h-5 w-5" />,
      text: "Media buyers / account managers",
    },
    {
      icon: <ChartBarIcon className="h-5 w-5" />,
      text: "Agences gérant Meta Ads / Google Ads",
    },
    {
      icon: <RocketLaunchIcon className="h-5 w-5" />,
      text: "Équipes qui veulent scaler sans exploser en reporting",
    },
  ];

  const notForWho: TargetItem[] = [
    {
      icon: <XCircleIcon className="h-5 w-5" />,
      text: "Freelances occasionnels",
    },
    {
      icon: <XCircleIcon className="h-5 w-5" />,
      text: "Chercheurs d'outil magique",
    },
    {
      icon: <XCircleIcon className="h-5 w-5" />,
      text: "Agences sans clients actifs",
    },
  ];

  return (
    <section
      id="target"
      className="py-20 md:py-32 px-6 md:px-12 bg-[#030420] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#0c0fac]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#4d52ff]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Pour qui ? / Pour qui pas ?
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-medium">
            Qualification forte pour éviter les mauvaises surprises
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* FOR WHO - Left Column */}
          <div className="group relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>

            {/* Card */}
            <div className="relative p-8 md:p-10 rounded-xl border-2 border-green-500/50 bg-gradient-to-br from-green-500/10 via-[#030420] to-transparent backdrop-blur-xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/50 mb-6">
                <CheckCircleIcon className="h-5 w-5 text-green-400" />
                <span className="text-sm font-bold text-green-400 uppercase tracking-wider">
                  Pour qui
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-black text-white mb-8">
                Cet outil est fait pour vous si :
              </h3>

              {/* List */}
              <div className="space-y-4">
                {forWho.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-green-500/5 border border-green-500/20 hover:bg-green-500/10 hover:border-green-500/40 transition-all duration-300 group/item"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="flex-shrink-0 mt-0.5 p-2 rounded-lg bg-gradient-to-br from-green-500 to-green-600 text-white group-hover/item:scale-110 transition-transform duration-300 shadow-lg shadow-green-500/30">
                      {item.icon}
                    </div>
                    <p className="text-base md:text-lg text-white/90 font-medium leading-relaxed pt-1">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Checkmark visual indicator */}
              <div className="mt-8 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                <CheckCircleIcon className="h-20 w-20 text-green-500" />
              </div>
            </div>
          </div>

          {/* NOT FOR WHO - Right Column */}
          <div className="group relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>

            {/* Card */}
            <div className="relative p-8 md:p-10 rounded-xl border-2 border-red-500/50 bg-gradient-to-br from-red-500/10 via-[#030420] to-transparent backdrop-blur-xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/50 mb-6">
                <XCircleIcon className="h-5 w-5 text-red-400" />
                <span className="text-sm font-bold text-red-400 uppercase tracking-wider">
                  Pas pour qui
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-black text-white mb-8">
                Ce n'est PAS pour vous si :
              </h3>

              {/* List */}
              <div className="space-y-4">
                {notForWho.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-red-500/5 border border-red-500/20 hover:bg-red-500/10 hover:border-red-500/40 transition-all duration-300 group/item"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="flex-shrink-0 mt-0.5 p-2 rounded-lg bg-gradient-to-br from-red-500 to-red-600 text-white group-hover/item:scale-110 transition-transform duration-300 shadow-lg shadow-red-500/30">
                      {item.icon}
                    </div>
                    <p className="text-base md:text-lg text-white/90 font-medium leading-relaxed pt-1">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* X visual indicator */}
              <div className="mt-8 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                <XCircleIcon className="h-20 w-20 text-red-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Message */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-block p-6 rounded-xl bg-gradient-to-r from-[#0c0fac]/10 to-transparent border border-[#0c0fac]/30 backdrop-blur-xl">
            <p className="text-lg md:text-xl text-white/90 font-medium">
              Vous vous reconnaissez dans la colonne de gauche ?
              <br />
              <span className="text-[#0c0fac] font-bold">
                Alors postulez au programme ambassadeur 👇
              </span>
            </p>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .group/item {
            animation: slideIn 0.5s ease-out forwards;
            opacity: 0;
          }
        `}
      </style>
    </section>
  );
};

export default TargetSection;