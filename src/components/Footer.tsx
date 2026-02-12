import React from 'react';
export function Footer() {
  return (
    <footer className="bg-spring-dark text-spring-cream/80 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white font-serif mb-1">
              The AI Concierge
            </h3>
            <p className="text-sm">Surrey, British Columbia</p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#what-you-can-do"
              className="text-sm hover:text-white transition-colors">

              Services
            </a>
            <a
              href="#about"
              className="text-sm hover:text-white transition-colors">

              About
            </a>
            <a
              href="mailto:laurel.clegg@gmail.com"
              className="text-sm hover:text-white transition-colors">

              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center md:text-left text-xs text-spring-cream/50 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; 2026 The AI Concierge. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for efficiency.</p>
        </div>
      </div>
    </footer>);

}