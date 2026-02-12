import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
export function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-spring-cream relative overflow-hidden">

      {/* Background accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-gradient-to-b from-spring-sage/20 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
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
          }}>

          <h2 className="text-4xl md:text-5xl font-bold text-spring-dark mb-6 font-serif">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-spring-earth mb-10 max-w-2xl mx-auto">
            Send me an email and let's find a time that works for you. No forms,
            no friction.
          </p>

          <motion.a
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            href="mailto:laurel.clegg@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-5 bg-spring-primary text-white text-xl font-semibold rounded-2xl shadow-lg hover:bg-spring-dark transition-all group">

            <Mail className="w-6 h-6" />
            laurel.clegg@gmail.com
            <ArrowRight className="w-5 h-5 opacity-70 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <p className="mt-8 text-sm text-spring-earth/70">
            Or just reply to whoever sent you this link — they can connect us.
          </p>
        </motion.div>
      </div>
    </section>);

}