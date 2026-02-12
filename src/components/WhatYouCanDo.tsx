import React from 'react';
import { motion } from 'framer-motion';
import {
  Coffee,
  Mail,
  CheckSquare,
  PenTool,
  Search,
  FileBarChart } from
'lucide-react';
const features = [
{
  icon: Coffee,
  title: 'Morning News Briefing',
  description:
  'Get personalized industry news delivered to your inbox before you finish your morning coffee.'
},
{
  icon: Mail,
  title: 'Email Drafting',
  description:
  'AI writes your routine emails so you just review and send, saving hours every week.'
},
{
  icon: CheckSquare,
  title: 'To-Do Management',
  description:
  'Your daily tasks organized, prioritized, and tracked automatically without the manual upkeep.'
},
{
  icon: PenTool,
  title: 'Content Creation',
  description:
  'Blog posts, social media captions, and newsletters drafted for you in your unique voice.'
},
{
  icon: Search,
  title: 'Research Tracking',
  description:
  'Stay on top of market trends and competitors effortlessly with automated research summaries.'
},
{
  icon: FileBarChart,
  title: 'Report Generation',
  description:
  'Weekly summaries and progress reports built automatically from your data sources.'
}];

export function WhatYouCanDo() {
  return (
    <section id="what-you-can-do" className="py-20 bg-spring-cream">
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

            What AI Can Do For You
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

            Forget the hype. Here are the practical, everyday tasks we can
            automate to give you your time back.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) =>
          <motion.div
            key={feature.title}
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
              delay: index * 0.1
            }}
            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-spring-sage/50 group">

              <div className="w-12 h-12 bg-spring-sage rounded-xl flex items-center justify-center mb-6 group-hover:bg-spring-primary transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-spring-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-spring-dark mb-3 font-serif">
                {feature.title}
              </h3>
              <p className="text-spring-earth/90 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}