import React, { useState } from "react";
import { ChevronDownIcon, ShieldCheckIcon } from "@heroicons/react/24/solid";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const ProcessAndFAQ: React.FC = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const processSteps: ProcessStep[] = [
    {
      number: "1️⃣",
      title: "Vous postulez via le formulaire",
      description: "Remplissez le formulaire de candidature ci-dessous en quelques minutes",
    },
    {
      number: "2️⃣",
      title: "Nous validons le profil",
      description: "Notre équipe examine votre candidature sous 48h maximum",
    },
    {
      number: "3️⃣",
      title: "On vous onboard rapidement",
      description: "Session de prise en main personnalisée pour démarrer vite",
    },
    {
      number: "4️⃣",
      title: "Vous testez avec vos clients",
      description: "Utilisation réelle dans votre contexte agence quotidien",
    },
    {
      number: "5️⃣",
      title: "On améliore le produit ensemble",
      description: "Vos retours façonnent directement l'évolution de l'outil",
    },
  ];

  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: "Combien de temps dure la licence gratuite ?",
      answer: "Pendant toute la phase ambassadeur.",
    },
    {
      id: 2,
      question: "Y a-t-il une obligation de continuer ensuite ?",
      answer: "Non. Aucune obligation.",
    },
    {
      id: 3,
      question: "Est-ce adapté aux petites agences ?",
      answer: "Oui, surtout celles qui veulent structurer leur croissance.",
    },
    {
      id: 4,
      question: "Puis-je utiliser l'outil avec mes clients actuels ?",
      answer: "C'est même recommandé.",
    },
  ];

  const toggleFAQ = (id: number) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const scrollToForm = () => {
    const form = document.getElementById("application-form");
    if (form) {
      form.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#030420]">
      {/* PROCESS SECTION */}
      <section
        id="process"
        className="py-20 md:py-32 px-6 md:px-12 relative overflow-hidden border-b border-[#0c0fac]/10"
      >
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#0c0fac]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-[#4d52ff]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-12 md:mb-16 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Comment ça se passe ?
            </h2>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-medium">
              Un processus simple et transparent pour réduire toute friction
            </p>
          </div>

          {/* Process Steps */}
          <div className="space-y-6 mb-12">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="group relative"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="flex items-start gap-6 p-6 md:p-8 rounded-xl border border-[#0c0fac]/30 bg-gradient-to-r from-[#0c0fac]/5 to-transparent backdrop-blur-xl hover:border-[#0c0fac]/60 hover:from-[#0c0fac]/10 transition-all duration-300">
                  {/* Step Number */}
                  <div className="flex-shrink-0 text-5xl md:text-6xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                    {step.number}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl md:text-2xl font-black text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#0c0fac] group-hover:to-[#4d52ff] group-hover:bg-clip-text transition-all duration-300">
                      {step.title}
                    </h3>
                    <p className="text-base md:text-lg text-white/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow connector (not on last item) */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute -bottom-3 left-1/2 transform -translate-x-1/2 text-[#0c0fac] opacity-50">
                      <svg
                        className="h-6 w-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M7 10l5 5 5-5z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Reassurance Box */}
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

            {/* Card */}
            <div className="relative p-8 rounded-xl border border-green-500/50 bg-gradient-to-br from-green-500/10 via-[#030420] to-transparent backdrop-blur-xl">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                {/* Icon */}
                <div className="flex-shrink-0 p-4 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-xl shadow-green-500/30">
                  <ShieldCheckIcon className="h-10 w-10 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-white mb-3">
                    Mentions rassurantes
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="text-lg text-white/90 font-semibold">
                        👉 Aucun engagement long
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="text-lg text-white/90 font-semibold">
                        👉 Aucune carte bancaire
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className="py-20 md:py-32 px-6 md:px-12 relative overflow-hidden"
      >
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#0c0fac]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#0c0fac]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 md:mb-16 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              Questions fréquentes
            </h2>
            <p className="text-lg md:text-xl text-white/70 font-medium">
              Tout ce que vous devez savoir sur le programme ambassadeur
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4 mb-12">
            {faqItems.map((item) => (
              <div key={item.id} className="group relative">
                {/* FAQ Item */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full text-left p-6 rounded-xl border border-[#0c0fac]/30 bg-gradient-to-r from-[#0c0fac]/5 to-transparent backdrop-blur-xl transition-all duration-300 hover:border-[#0c0fac]/60 hover:bg-[#0c0fac]/10 group/btn"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover/btn:text-transparent group-hover/btn:bg-gradient-to-r group-hover/btn:from-[#0c0fac] group-hover/btn:to-[#4d52ff] group-hover/btn:bg-clip-text transition-all duration-300 flex-grow pt-0.5">
                      {item.question}
                    </h3>
                    <ChevronDownIcon
                      className={`h-6 w-6 text-[#0c0fac] flex-shrink-0 transition-transform duration-300 ${
                        expandedFAQ === item.id ? "transform rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    expandedFAQ === item.id ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 py-5 text-base md:text-lg text-white/80 leading-relaxed border-x border-b border-[#0c0fac]/20 rounded-b-xl bg-[#0c0fac]/5 backdrop-blur-xl font-medium">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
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
              Réponse sous 48h • Aucune obligation • Aucune carte bancaire
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProcessAndFAQ;