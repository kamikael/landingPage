import React, { useState } from "react";
import emailjs from "emailjs-com";
import {
  UserIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
  UsersIcon,
  ChartBarIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  SparklesIcon,
} from "@heroicons/react/24/solid";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  agencyName: string;
  activeClients: string;
  channels: string[];
  biggestProblem: string;
}

const ApplicationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    agencyName: "",
    activeClients: "",
    channels: [],
    biggestProblem: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const channelOptions = [
    { value: "meta", label: "Meta Ads (Facebook/Instagram)" },
    { value: "google", label: "Google Ads" },
    { value: "linkedin", label: "LinkedIn Ads" },
    { value: "tiktok", label: "TikTok Ads" },
    { value: "other", label: "Autres canaux" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChannelToggle = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      channels: prev.channels.includes(value)
        ? prev.channels.filter((c) => c !== value)
        : [...prev.channels, value],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const templateParams = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      agency_name: formData.agencyName,
      active_clients: formData.activeClients,
      channels: formData.channels.join(", "),
      biggest_problem: formData.biggestProblem,
    };

    await emailjs.send(
      'service_quwnltq',
      'template_v3nwdek',
      templateParams,
      'RnDi1ReYXRR1RsPef'
    );

    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        agencyName: "",
        activeClients: "",
        channels: [],
        biggestProblem: "",
      });
    }, 5000);
  } catch (error) {
    console.error("Erreur EmailJS :", error);
    alert("Une erreur est survenue lors de l'envoi. Veuillez réessayer.");
  } finally {
    setIsSubmitting(false);
  }
};

  if (isSubmitted) {
    return (
      <section
        id="application-form"
        className="py-20 md:py-32 px-6 md:px-12 bg-gradient-to-b from-[#030420] via-[#0a0b2e] to-[#030420] relative overflow-hidden"
      >
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div className="p-12 rounded-2xl border border-green-500/50 bg-gradient-to-br from-green-500/10 via-[#030420] to-transparent backdrop-blur-xl">
            <div className="inline-flex p-6 rounded-full bg-gradient-to-br from-green-500 to-green-600 text-white mb-6 shadow-xl shadow-green-500/30">
              <CheckCircleIcon className="h-16 w-16" />
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
              Candidature envoyée !
            </h3>
            <p className="text-lg text-white/80 leading-relaxed">
              Merci pour votre candidature au programme ambassadeur.
              <br />
              <span className="font-bold text-green-400">
                Nous reviendrons vers vous sous 48h maximum.
              </span>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="application-form"
      className="py-20 md:py-32 px-6 md:px-12 bg-gradient-to-b from-[#030420] via-[#0a0b2e] to-[#030420] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#0c0fac]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#4d52ff]/5 rounded-full blur-3xl"></div>

        {/* Grid overlay */}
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

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0c0fac]/20 to-[#4d52ff]/10 border border-[#0c0fac]/60 backdrop-blur-sm mb-6 shadow-lg shadow-[#0c0fac]/20">
            <SparklesIcon className="h-5 w-5 text-[#0c0fac]" />
            <span className="text-sm font-bold text-[#0c0fac] uppercase tracking-wider">
              Dernière étape
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Formulaire de candidature
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-medium">
            Quelques informations pour qualifier votre profil sans vous faire perdre de temps
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div className="group">
              <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wider">
                Prénom *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-[#0c0fac]" />
                </div>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#0c0fac]/30 bg-[#030420]/50 text-white placeholder-white/40 focus:border-[#0c0fac] focus:ring-2 focus:ring-[#0c0fac]/20 transition-all duration-300 backdrop-blur-xl"
                  placeholder="Votre prénom"
                />
              </div>
            </div>

            {/* Last Name */}
            <div className="group">
              <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wider">
                Nom *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-[#0c0fac]" />
                </div>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#0c0fac]/30 bg-[#030420]/50 text-white placeholder-white/40 focus:border-[#0c0fac] focus:ring-2 focus:ring-[#0c0fac]/20 transition-all duration-300 backdrop-blur-xl"
                  placeholder="Votre nom"
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="group">
            <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wider">
              Email professionnel *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <EnvelopeIcon className="h-5 w-5 text-[#0c0fac]" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#0c0fac]/30 bg-[#030420]/50 text-white placeholder-white/40 focus:border-[#0c0fac] focus:ring-2 focus:ring-[#0c0fac]/20 transition-all duration-300 backdrop-blur-xl"
                placeholder="votre.email@agence.com"
              />
            </div>
          </div>

          {/* Agency Name */}
          <div className="group">
            <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wider">
              Nom de l'agence *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <BuildingOfficeIcon className="h-5 w-5 text-[#0c0fac]" />
              </div>
              <input
                type="text"
                name="agencyName"
                value={formData.agencyName}
                onChange={handleInputChange}
                required
                className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#0c0fac]/30 bg-[#030420]/50 text-white placeholder-white/40 focus:border-[#0c0fac] focus:ring-2 focus:ring-[#0c0fac]/20 transition-all duration-300 backdrop-blur-xl"
                placeholder="Nom de votre agence"
              />
            </div>
          </div>

          {/* Active Clients */}
          <div className="group">
            <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wider">
              Nombre de clients actifs *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <UsersIcon className="h-5 w-5 text-[#0c0fac]" />
              </div>
              <input
                type="text"
                name="activeClients"
                value={formData.activeClients}
                onChange={handleInputChange}
                required
                className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#0c0fac]/30 bg-[#030420]/50 text-white placeholder-white/40 focus:border-[#0c0fac] focus:ring-2 focus:ring-[#0c0fac]/20 transition-all duration-300 backdrop-blur-xl"
                placeholder="Ex: 5-10 clients"
              />
            </div>
          </div>

          {/* Channels */}
          <div className="group">
            <label className="block text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Canaux utilisés (Meta, Google, autres) *
            </label>
            <div className="space-y-3">
              {channelOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChannelToggle(option.value)}
                  className={`w-full flex items-center gap-3 p-4 rounded-lg border transition-all duration-300 ${
                    formData.channels.includes(option.value)
                      ? "border-[#0c0fac] bg-[#0c0fac]/10"
                      : "border-[#0c0fac]/30 bg-[#030420]/50 hover:border-[#0c0fac]/50"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                      formData.channels.includes(option.value)
                        ? "border-[#0c0fac] bg-[#0c0fac]"
                        : "border-white/30"
                    }`}
                  >
                    {formData.channels.includes(option.value) && (
                      <CheckCircleIcon className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <ChartBarIcon className="h-5 w-5 text-[#0c0fac]" />
                  <span className="text-white font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Biggest Problem */}
          <div className="group">
            <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wider">
              Plus gros problème actuel en reporting (champ libre) *
            </label>
            <div className="relative">
              <div className="absolute top-4 left-4 pointer-events-none">
                <DocumentTextIcon className="h-5 w-5 text-[#0c0fac]" />
              </div>
              <textarea
                name="biggestProblem"
                value={formData.biggestProblem}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#0c0fac]/30 bg-[#030420]/50 text-white placeholder-white/40 focus:border-[#0c0fac] focus:ring-2 focus:ring-[#0c0fac]/20 transition-all duration-300 backdrop-blur-xl resize-none"
                placeholder="Décrivez votre plus grande difficulté en matière de reporting avec vos clients..."
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full inline-flex items-center justify-center gap-2 px-10 py-5 font-bold text-white text-lg overflow-hidden rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#0c0fac]/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#4d52ff] to-[#0c0fac] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Shine effect */}
              <div className="absolute inset-0 overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 group-hover:translate-x-full transition-all duration-500"></div>
              </div>

              <span className="relative flex items-center gap-2">
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Envoi en cours...
                  </>
                ) : (
                  <>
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
                  </>
                )}
              </span>
            </button>

            <p className="mt-4 text-center text-white/60 text-sm">
              En postulant, vous acceptez que nous vous contactions par email concernant le programme ambassadeur
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ApplicationForm;