import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhatYouCanDo } from './components/WhatYouCanDo';
import { HowItWorks } from './components/HowItWorks';
import { WhatsIncluded } from './components/WhatsIncluded';
import { AboutLaurel } from './components/AboutLaurel';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
export function App() {
  return <div className="min-h-screen bg-spring-cream font-sans selection:bg-spring-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <WhatYouCanDo />
        <HowItWorks />
        <WhatsIncluded />
        <AboutLaurel />
        <Contact />
      </main>
      <Footer />
    </div>;
}