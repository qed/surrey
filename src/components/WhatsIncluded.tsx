import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
export function WhatsIncluded() {
  return (
    <section id="pricing" className="py-20 bg-spring-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

            Simple, Transparent Pricing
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

            Invest in your productivity once, reap the rewards every single day.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Primary Card */}
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white rounded-3xl shadow-xl border-2 border-spring-primary/20 overflow-hidden relative flex flex-col">

            <div className="bg-spring-primary py-3 text-center">
              <span className="text-white font-medium tracking-wide text-sm uppercase">
                Most Popular
              </span>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-bold text-spring-dark font-serif mb-2">
                Half-Day In-Home Session
              </h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold text-spring-primary">
                  $500
                </span>
                <span className="text-spring-earth ml-2">/ one-time</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {[
                'Full AI setup on your computer',
                '3–5 custom workflow files tailored to your work',
                'Hands-on training for independent use',
                'In-person at your home in Surrey',
                'Immediate productivity gains'].
                map((item) =>
                <li key={item} className="flex items-start">
                    <Check className="w-5 h-5 text-spring-fresh mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-spring-dark/80">{item}</span>
                  </li>
                )}
              </ul>

              <a
                href="mailto:laurel.clegg@gmail.com?subject=Booking Inquiry: Half-Day Session"
                className="w-full py-4 bg-spring-primary hover:bg-spring-dark text-white rounded-xl font-semibold text-center transition-colors flex items-center justify-center gap-2 group">

                Book Your Session
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Secondary Card */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: 0.2
            }}
            className="bg-spring-sage/20 rounded-3xl border border-spring-sage overflow-hidden flex flex-col">

            <div className="p-8 flex-1 flex flex-col mt-8">
              <h3 className="text-2xl font-bold text-spring-dark font-serif mb-2">
                Ongoing Support
              </h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold text-spring-dark">
                  $200
                </span>
                <span className="text-spring-earth ml-2">/ month</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {[
                "Help whenever you're stuck or confused",
                'New use cases and workflow updates',
                'Regular newsletter with local Surrey examples',
                'Priority email support',
                'Cancel anytime'].
                map((item) =>
                <li key={item} className="flex items-start">
                    <Check className="w-5 h-5 text-spring-earth mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-spring-dark/80">{item}</span>
                  </li>
                )}
              </ul>

              <a
                href="mailto:laurel.clegg@gmail.com?subject=Inquiry: Ongoing Support"
                className="w-full py-4 bg-white border-2 border-spring-primary text-spring-primary hover:bg-spring-primary hover:text-white rounded-xl font-semibold text-center transition-all flex items-center justify-center gap-2">

                Contact for Support
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}