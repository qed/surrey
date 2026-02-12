import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-hero-pattern bg-cover bg-center bg-no-repeat"
        aria-hidden="true">

        {/* Overlay Gradient - Darker at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-spring-dark/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}
          className="max-w-4xl mx-auto">

          <span className="inline-block py-1 px-3 rounded-full bg-spring-fresh/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6 tracking-wide">
            Serving Surrey, BC
          </span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Everyone’s talking about AI. <br className="hidden md:block" />
            <span className="text-spring-sage italic">
              I help you actually use it.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-spring-cream/90 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            The AI Concierge comes to your home in Surrey and sets up AI-powered
            tools that handle your tedious daily tasks — automatically.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              href="mailto:laurel.clegg@gmail.com"
              className="w-full sm:w-auto px-8 py-4 bg-spring-primary hover:bg-spring-fresh text-white text-lg font-semibold rounded-full shadow-lg transition-colors flex items-center justify-center gap-2 group">

              Book Your Session — $500
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <a
              href="#how-it-works"
              className="text-white/90 hover:text-white font-medium text-sm sm:text-base border-b border-transparent hover:border-white transition-all">

              See how it works
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative bottom curve */}
      <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-t from-spring-cream to-transparent z-10" />
    </section>);

}