import React, { useEffect, useState } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'What AI Can Do',
    href: '#what-you-can-do'
  },
  {
    name: 'How It Works',
    href: '#how-it-works'
  },
  {
    name: 'Pricing',
    href: '#pricing'
  },
  {
    name: 'About',
    href: '#about'
  },
  {
    name: 'Contact',
    href: '#contact'
  }];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-spring-cream/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div
              className={`p-1.5 rounded-full transition-colors ${isScrolled ? 'bg-spring-sage text-spring-primary' : 'bg-white/20 text-white backdrop-blur-md'}`}>

              <Leaf className="w-5 h-5" />
            </div>
            <span
              className={`font-serif text-xl font-bold tracking-tight transition-colors ${isScrolled ? 'text-spring-dark' : 'text-white'}`}>

              The AI Concierge
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-spring-fresh ${isScrolled ? 'text-spring-dark' : 'text-white/90 hover:text-white'}`}>

                {link.name}
              </a>
            )}
            <a
              href="mailto:laurel.clegg@gmail.com"
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all transform hover:scale-105 ${isScrolled ? 'bg-spring-primary text-white hover:bg-spring-dark' : 'bg-white text-spring-primary hover:bg-spring-sage'}`}>

              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-md transition-colors ${isScrolled ? 'text-spring-dark hover:bg-spring-sage' : 'text-white hover:bg-white/10'}`}
            aria-label="Toggle menu">

            {isMobileMenuOpen ?
            <X className="w-6 h-6" /> :

            <Menu className="w-6 h-6" />
            }
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-spring-cream border-t border-spring-sage overflow-hidden">

            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-3 text-base font-medium text-spring-dark hover:bg-spring-sage hover:text-spring-primary rounded-md">

                  {link.name}
                </a>
            )}
              <div className="pt-4 px-3">
                <a
                href="mailto:laurel.clegg@gmail.com"
                className="block w-full text-center px-5 py-3 rounded-lg bg-spring-primary text-white font-semibold hover:bg-spring-dark transition-colors">

                  Book Your Session
                </a>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}