import React, { useState} from 'react';
import emailjs from '@emailjs/browser';
import { CheckCircleIcon, ArrowRightIcon } from '@heroicons/react/24/solid';

interface FormData {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  service: string;
  objective: string;
  description: string;
}

interface FormErrors {
  [key: string]: string;
}

const LeadForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    service: '',
    objective: '',
    description: '',
  });

  const services = [
    { id: 1, label: 'Automatisation de processus', icon: '⚙️' },
    { id: 2, label: 'Chatbot IA (WhatsApp / site web)', icon: '💬' },
    { id: 3, label: 'Système CRM / intégration no-code', icon: '🔗' },
    { id: 4, label: 'Autre projet IA personnalisé', icon: '✨' },
  ];

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: FormErrors = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Le nom est requis';
      if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
      else if (!validateEmail(formData.email)) newErrors.email = 'Email invalide';
      if (!formData.whatsapp.trim()) newErrors.whatsapp = 'Le WhatsApp est requis';
    }

    if (currentStep === 2) {
      if (!formData.company.trim()) newErrors.company = 'L\'entreprise/projet est requis';
      if (!formData.service) newErrors.service = 'Veuillez sélectionner un service';
    }

    if (currentStep === 3) {
      if (!formData.objective.trim()) newErrors.objective = 'L\'objectif est requis';
      if (!formData.description.trim()) newErrors.description = 'La description du besoin est requise';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);

    try {
      // Replace with your EmailJS credentials
      await emailjs.send(
        'service_2guq2gb',
        'template_ghvupgk',
        {
          from_name: formData.name,
          from_email: formData.email,
          whatsapp: formData.whatsapp,
          company: formData.company,
          service: formData.service,
          objective: formData.objective,
          description: formData.description,
          to_email: 'kamikaelmbarga@gmail.com',
        },
        'LBhqzFjDl2lPC6u6l'
      );

      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        company: '',
        service: '',
        objective: '',
        description: '',
      });
      setStep(1);

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error sending email:', error);
      setErrorMessage('Erreur lors de l\'envoi du formulaire. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success Message
  React.useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        window.location.href = 'https://calendly.com/infinityagence/30min';
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess]);

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#030420] flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-[#0c0fac] to-[#4d52ff] text-white animate-bounce">
              <CheckCircleIcon className="h-8 w-8" />
            </div>
          </div>
          <h2 className="text-3xl font-black text-white mb-4">Parfait !</h2>
          <p className="text-lg text-white/70 mb-8">
            Votre demande a été reçue avec succès. Redirection vers Calendly en cours...
          </p>
        </div>
      </div>
    );
  }

  return (
    <section id="lead-form" className="min-h-screen bg-[#030420] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#0c0fac]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0c0fac]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        {/* Error Message */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-lg border border-red-500/50 bg-red-500/10 backdrop-blur-xl animate-in fade-in slide-in-from-top">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-500 flex-shrink-0 mt-0.5"></div>
              <div>
                <p className="font-bold text-red-400">Erreur</p>
                <p className="text-sm text-red-300">{errorMessage}</p>
              </div>
              <button
                onClick={() => setErrorMessage('')}
                className="ml-auto text-red-400 hover:text-red-300 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        )}
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-1.5 mx-1 rounded-full transition-all duration-300 ${
                  s <= step ? 'bg-gradient-to-r from-[#0c0fac] to-[#4d52ff]' : 'bg-[#0c0fac]/20'
                }`}
              ></div>
            ))}
          </div>
          <p className="text-sm text-white/60 text-center">Étape {step} sur 3</p>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit} className="p-8 md:p-10 rounded-2xl border border-[#0c0fac]/30 bg-gradient-to-br from-[#0c0fac]/5 to-transparent backdrop-blur-xl">
          <div className="space-y-6">
            {/* STEP 1 - CONTACT INFO */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">Parlons de vous</h2>
                  <p className="text-white/60">Commençons par quelques informations de contact</p>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-white mb-2">
                    Votre nom <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    className={`w-full px-4 py-3 rounded-lg bg-[#0c0fac]/10 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.name
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#0c0fac]/30 focus:border-[#0c0fac]/60 focus:ring-[#0c0fac]/20'
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-white mb-2">
                    Votre email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jean@entreprise.com"
                    className={`w-full px-4 py-3 rounded-lg bg-[#0c0fac]/10 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#0c0fac]/30 focus:border-[#0c0fac]/60 focus:ring-[#0c0fac]/20'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                {/* WhatsApp */}
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-bold text-white mb-2">
                    Votre WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+33 7 XX XX XX XX"
                    className={`w-full px-4 py-3 rounded-lg bg-[#0c0fac]/10 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.whatsapp
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#0c0fac]/30 focus:border-[#0c0fac]/60 focus:ring-[#0c0fac]/20'
                    }`}
                  />
                  {errors.whatsapp && <p className="text-red-500 text-sm mt-1">{errors.whatsapp}</p>}
                </div>
              </div>
            )}

            {/* STEP 2 - PROJECT INFO */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">Votre projet</h2>
                  <p className="text-white/60">Décrivez votre contexte et vos besoins</p>
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block text-sm font-bold text-white mb-2">
                    Entreprise / Projet <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Ex: Mon E-commerce"
                    className={`w-full px-4 py-3 rounded-lg bg-[#0c0fac]/10 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.company
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#0c0fac]/30 focus:border-[#0c0fac]/60 focus:ring-[#0c0fac]/20'
                    }`}
                  />
                  {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-sm font-bold text-white mb-3">
                    Service souhaité <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => {
                          setFormData(prev => ({ ...prev, service: svc.label }));
                          if (errors.service) setErrors(prev => ({ ...prev, service: '' }));
                        }}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 text-left font-semibold ${
                          formData.service === svc.label
                            ? 'border-[#0c0fac] bg-[#0c0fac]/20 text-white'
                            : 'border-[#0c0fac]/30 bg-[#0c0fac]/5 text-white/80 hover:border-[#0c0fac]/60'
                        }`}
                      >
                        <span className="text-xl mr-2">{svc.icon}</span>
                        {svc.label}
                      </button>
                    ))}
                  </div>
                  {errors.service && <p className="text-red-500 text-sm mt-2">{errors.service}</p>}
                </div>
              </div>
            )}

            {/* STEP 3 - OBJECTIVES */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">Vos objectifs</h2>
                  <p className="text-white/60">Aidez-nous à comprendre vos besoins précis</p>
                </div>

                {/* Objective */}
                <div>
                  <label htmlFor="objective" className="block text-sm font-bold text-white mb-2">
                    Objectif recherché <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="objective"
                    name="objective"
                    value={formData.objective}
                    onChange={handleChange}
                    placeholder="Ex: Augmenter mes ventes de 30%"
                    className={`w-full px-4 py-3 rounded-lg bg-[#0c0fac]/10 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all duration-300 ${
                      errors.objective
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#0c0fac]/30 focus:border-[#0c0fac]/60 focus:ring-[#0c0fac]/20'
                    }`}
                  />
                  {errors.objective && <p className="text-red-500 text-sm mt-1">{errors.objective}</p>}
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-bold text-white mb-2">
                    Description du besoin <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Décrivez en détail votre défi et ce que vous aimeriez accomplir..."
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg bg-[#0c0fac]/10 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all duration-300 resize-none ${
                      errors.description
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#0c0fac]/30 focus:border-[#0c0fac]/60 focus:ring-[#0c0fac]/20'
                    }`}
                  />
                  {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                </div>
              </div>
            )}

           {/* Navigation Buttons */}
<div className="flex gap-4 pt-6 mt-8 border-t border-[#0c0fac]/20">
  {step > 1 && (
    <button
      type="button"
      onClick={handleBack}
      className="flex-1 px-6 py-3 font-bold text-white border-2 border-[#0c0fac] rounded-lg hover:bg-[#0c0fac]/10 transition-all duration-300"
    >
      ← Retour
    </button>
  )}

  {step < 3 ? (
    <button
      type="button"
      onClick={handleNext}
      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 font-bold text-white bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] rounded-lg hover:shadow-lg hover:shadow-[#0c0fac]/50 transition-all duration-300"
    >
      Suivant
      <ArrowRightIcon className="h-4 w-4" />
    </button>
  ) : (
    <button
      type="submit"
      disabled={isSubmitting}
      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 font-bold text-white bg-gradient-to-r from-[#0c0fac] to-[#4d52ff] rounded-lg hover:shadow-lg hover:shadow-[#0c0fac]/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isSubmitting ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          Envoi...
        </>
      ) : (
        <>
          Envoyer
          <ArrowRightIcon className="h-4 w-4" />
        </>
      )}
    </button>
  )}
</div>

          </div>
        </form>
      </div>
    </section>
  );
};

export default LeadForm;