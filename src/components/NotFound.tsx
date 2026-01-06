import React from 'react';
import { ArrowLeftIcon, HomeIcon, EnvelopeIcon } from '@heroicons/react/24/solid';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#030420] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0c0fac]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0c0fac]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* 404 Animation */}
        <div className="mb-8">
          <div className="inline-block relative">
            <div className="text-8xl md:text-9xl font-black text-transparent bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] bg-clip-text animate-bounce" style={{ animationDuration: '2s' }}>
              404
            </div>
            <div className="absolute inset-0 text-8xl md:text-9xl font-black text-[#0c0fac] blur-lg opacity-50 animate-bounce" style={{ animationDuration: '2s', animationDelay: '0.1s' }}>
              404
            </div>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
          Page non trouvée
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/70 max-w-md mx-auto mb-8 leading-relaxed">
          Oups ! Il semble que vous ayez atterri sur une page qui n'existe pas. Pas de panique, notre IA n'a pas disparu, juste cette page.
        </p>

        {/* Error Details */}
        <div className="mb-12 p-6 rounded-lg border border-[#0c0fac]/30 bg-[#0c0fac]/5 backdrop-blur-xl">
          <p className="text-white/60 font-mono text-sm">
            <span className="text-red-400">Error:</span> <span className="text-white/80">Route not found</span>
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Back Button */}
          <button
            onClick={() => window.history.back()}
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-white border-2 border-[#0c0fac] rounded-lg hover:bg-[#0c0fac]/10 transition-all duration-300"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            Retour à la page précédente
          </button>

          {/* Home Button */}
          <a
            href="/"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-white bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] rounded-lg hover:shadow-lg hover:shadow-[#0c0fac]/50 transition-all duration-300"
          >
            <HomeIcon className="h-5 w-5" />
            Aller à l'accueil
          </a>
        </div>

        {/* Support Link */}
        <div className="mt-12 pt-8 border-t border-[#0c0fac]/20">
          <p className="text-white/60 mb-4">Vous avez besoin d'aide ?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-[#0c0fac] hover:text-white transition-colors duration-300"
          >
            <EnvelopeIcon className="h-5 w-5" />
            Contactez notre équipe
          </a>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 border-2 border-[#0c0fac]/20 rounded-lg rotate-45 opacity-30 animate-spin" style={{ animationDuration: '20s' }}></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 border-2 border-[#0c0fac]/20 rounded-full opacity-20 animate-pulse"></div>
      </div>
    </div>
  );
};

export default NotFound;