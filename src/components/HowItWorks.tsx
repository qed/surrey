import React from 'react';
import { motion } from 'framer-motion';
import { Home, Settings, Zap } from 'lucide-react';
const steps = [
{
  icon: Home,
  title: 'I Come to Your Home',
  description:
  'We spend a half day together at your place in Surrey. I learn about your work, your routines, and what eats up your time.'
},
{
  icon: Settings,
  title: 'We Build Your AI Toolkit',
  description:
  'Together, we set up your Daily AI Task List and 3–5 custom workflow files tailored to exactly how you work.'
},
{
  icon: Zap,
  title: 'Wake Up to AI Working For You',
  description:
  "The very next morning, you'll have a personalized news briefing in your inbox before you finish your coffee. That's just the beginning."
}];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 bg-spring-sage/30 relative overflow-hidden">

      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-spring-fresh/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-spring-sky/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="text-3xl md:text-4xl font-bold text-spring-dark mb-4">

            How It Works
          </motion.h2>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.1
            }}
            className="text-lg text-spring-earth max-w-2xl mx-auto">

            Simple, personal, and effective. No complicated onboarding, just a
            friendly neighbor helping you get set up.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-spring-primary/30 to-transparent z-0" />

          {steps.map((step, index) =>
          <motion.div
            key={step.title}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.2
            }}
            className="relative z-10 flex flex-col items-center text-center">

              <div className="w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center mb-6 border-4 border-spring-sage relative group">
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-spring-primary text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
                  {index + 1}
                </span>
                <step.icon className="w-10 h-10 text-spring-primary group-hover:scale-110 transition-transform duration-300" />
              </div>

              <h3 className="text-xl font-bold text-spring-dark mb-3 font-serif">
                {step.title}
              </h3>
              <p className="text-spring-earth/90 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}