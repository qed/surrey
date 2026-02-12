import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User } from 'lucide-react';
export function AboutLaurel() {
  return (
    <section id="about" className="py-20 bg-spring-sage/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          {/* Image Placeholder */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            className="w-full md:w-1/3 flex justify-center">

            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-spring-primary/10 rounded-full transform translate-x-4 translate-y-4" />
              <div className="absolute inset-0 bg-white rounded-full shadow-lg overflow-hidden border-4 border-white flex items-center justify-center bg-spring-cream">
                <User className="w-32 h-32 text-spring-primary/40" />
              </div>
              <div className="absolute bottom-4 right-4 bg-white py-2 px-4 rounded-full shadow-md flex items-center gap-2 text-spring-dark font-medium text-sm">
                <MapPin className="w-4 h-4 text-spring-primary" />
                Surrey, BC
              </div>
            </div>
          </motion.div>

          {/* Content */}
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
            className="w-full md:w-2/3 text-center md:text-left">

            <h2 className="text-3xl md:text-4xl font-bold text-spring-dark mb-6 font-serif">
              Meet Laurel
            </h2>
            <div className="space-y-6 text-lg text-spring-earth/90 leading-relaxed">
              <p>Hi, I'm Laurel Clegg — your neighbour in Surrey, BC.</p>
              <p>
                I started The AI Concierge because I kept seeing smart, busy
                people who knew AI could help them but didn't know where to
                start. It can feel overwhelming to jump in alone, and online
                tutorials often miss the mark for real-world needs.
              </p>
              <p>
                My approach is personal. I come to your home, sit down with you,
                and set everything up so it actually works for your life. No
                jargon, no confusion — just real results by the next morning.
              </p>
              <p className="font-medium text-spring-primary">
                I'm not just a tech consultant; I'm a partner in helping you
                reclaim your time.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}