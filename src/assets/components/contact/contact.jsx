import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2 } from 'lucide-react';
import SplitLineReveal from '../animations/SplitLineReveal';
import { useLanguage } from '../../../context/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const email = "marchelinokurniawan321@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setIsSuccess(false);

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mzbnwgvw", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSuccess(true);
        form.reset();
        setTimeout(() => setIsSuccess(false), 3500);
      } else {
        setErrorMessage(t('contact.errorSend')(email));
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(t('contact.errorNetwork')(email));
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/marchelino-kurniawan/' },
    { name: 'GitHub', url: 'https://github.com/Acelinoo' },
    { name: 'Instagram', url: 'https://www.instagram.com/acelino/' },
  ];

  return (
    <section
      id="contact"
      className="w-full py-16 sm:py-24 md:py-32 lg:py-36 px-4 sm:px-6 md:px-12 lg:px-20 bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300 relative overflow-hidden border-t border-gray-100 dark:border-gray-900"
    >
      <div className="max-w-7xl mx-auto">

        {/* Top Header: Monospace Tag + Massive 'Say hello.' Display */}
        <div className="mb-10 sm:mb-16 md:mb-20 lg:mb-24">
          <div className="flex items-center gap-3 mb-3 sm:mb-5">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-gray-400 uppercase">
              {t('contact.tag')}
            </span>
            <span className="h-[1px] w-12 bg-gray-200 dark:bg-gray-800" />
          </div>

          <SplitLineReveal
            as="h2"
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-normal font-sans tracking-tight text-gray-900 dark:text-white leading-[1.05]"
          >
            {t('contact.title')}
          </SplitLineReveal>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-20 items-start">

          {/* Left Column: Email & Social Elsewhere */}
          <div className="lg:col-span-5 flex flex-col gap-8 sm:gap-12">

            {/* (EMAIL) Block with Click-to-Copy */}
            <div>
              <span className="text-xs font-mono tracking-widest text-gray-400 uppercase block mb-2 sm:mb-3">
                {t('contact.emailTag')}
              </span>

              <div
                onClick={handleCopy}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleCopy()}
                className="group cursor-pointer inline-block"
              >
                <p className="text-base sm:text-xl md:text-2xl font-medium font-sans text-gray-900 dark:text-white group-hover:opacity-60 transition-opacity break-all">
                  {email}
                </p>
                <p className="text-xs font-mono text-gray-400 mt-2 flex items-center gap-1.5 transition-colors group-hover:text-black dark:group-hover:text-white">
                  {copied ? (
                    <span className="text-black dark:text-white font-bold">{t('contact.copied')}</span>
                  ) : (
                    <span>{t('contact.clickToCopy')}</span>
                  )}
                </p>
              </div>
              <div className="mt-2">
                <a
                  href={`mailto:${email}`}
                  className="text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white underline underline-offset-4 transition-colors"
                >
                  {t('contact.sendEmail')}
                </a>
              </div>
            </div>

            {/* (AVAILABILITY) Block */}
            <div>
              <span className="text-xs font-mono tracking-widest text-gray-400 uppercase block mb-2 sm:mb-3">
                {t('contact.availabilityTag')}
              </span>
              <p className="text-sm sm:text-base font-medium font-sans text-gray-900 dark:text-white">
                {t('contact.availabilityMain')}
              </p>
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-1">
                {t('contact.availabilitySub')}
              </p>
            </div>

            {/* (ELSEWHERE) Block */}
            <div>
              <span className="text-xs font-mono tracking-widest text-gray-400 uppercase block mb-3 sm:mb-4">
                {t('contact.elsewhereTag')}
              </span>

              <ul className="space-y-2.5 sm:space-y-3 font-sans text-sm sm:text-base md:text-lg font-medium">
                {socialLinks.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit Marchelino's ${item.name}`}
                      className="inline-flex items-center gap-1.5 text-gray-900 dark:text-white hover:opacity-60 transition-opacity"
                    >
                      <span>{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right Column: Minimalist Underline Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 md:space-y-10">

              {/* Name Field */}
              <div className="relative group">
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] sm:text-xs font-mono tracking-widest uppercase text-gray-500 dark:text-gray-400 mb-1.5 sm:mb-2"
                >
                  {t('contact.nameLabel')}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  type="text"
                  placeholder={t('contact.namePlaceholder')}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400/70 pb-2.5 sm:pb-3 pt-1 text-sm sm:text-base md:text-lg focus:outline-none focus:border-black dark:focus:border-white transition-colors duration-200 rounded-none"
                />
              </div>

              {/* Email Address Field */}
              <div className="relative group">
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] sm:text-xs font-mono tracking-widest uppercase text-gray-500 dark:text-gray-400 mb-1.5 sm:mb-2"
                >
                  {t('contact.emailLabel')}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  placeholder={t('contact.emailPlaceholder')}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400/70 pb-2.5 sm:pb-3 pt-1 text-sm sm:text-base md:text-lg focus:outline-none focus:border-black dark:focus:border-white transition-colors duration-200 rounded-none"
                />
              </div>

              {/* Message Field */}
              <div className="relative group">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] sm:text-xs font-mono tracking-widest uppercase text-gray-500 dark:text-gray-400 mb-1.5 sm:mb-2"
                >
                  {t('contact.messageLabel')}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder={t('contact.messagePlaceholder')}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400/70 pb-2.5 sm:pb-3 pt-1 text-sm sm:text-base md:text-lg focus:outline-none focus:border-black dark:focus:border-white transition-colors duration-200 resize-none rounded-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2 sm:pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  aria-label="Send Message"
                  className="group relative inline-flex items-center gap-2 bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black font-mono text-xs sm:text-sm uppercase tracking-widest py-3.5 sm:py-4 px-6 sm:px-8 transition-all duration-300 disabled:opacity-80 disabled:cursor-not-allowed cursor-pointer"
                >
                  <AnimatePresence mode="wait">
                    {isSubmitting ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{t('contact.sendingBtn')}</span>
                      </motion.div>
                    ) : isSuccess ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-2 text-white dark:text-black font-bold"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t('contact.sentBtn')}</span>
                      </motion.div>
                    ) : (
                      <span>{t('contact.sendBtn')}</span>
                    )}
                  </AnimatePresence>
                </button>
                {errorMessage && (
                  <p className="mt-3 text-xs sm:text-sm font-mono text-red-600 dark:text-red-400" role="alert">
                    {errorMessage}
                  </p>
                )}
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;