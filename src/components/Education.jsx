import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { personalData } from '../data/personalData';
import AnimatedSection from './AnimatedSection';

const TIMELINE_ITEMS = [
  {
    id: 'bca',
    badge: `Graduation Year: ${personalData.graduationYear}`,
    title: personalData.degree,
    subtitle: 'Undergraduate Degree',
    description:
      'Completed undergraduate studies in Computer Applications with an interest in software development and emerging technologies.',
    icon: GraduationCap,
  },
  {
    id: 'tark-ai',
    badge: 'Specialized Training',
    title: personalData.training.title,
    subtitle: personalData.training.institute,
    description: personalData.training.description,
    icon: BookOpen,
  },
];

export default function Education() {
  return (
    <AnimatedSection id="education" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#101F33]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            EDUCATION &amp; LEARNING
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Academic Foundation &amp; AI Training
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-8 sm:pl-12">
          {/* Glowing Vertical Connector Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3.5 top-2 w-[2px] bg-gradient-to-b from-[#22D3EE] via-[#38BDF8]/50 to-transparent sm:left-5"
          />

          <div className="space-y-8">
            {TIMELINE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative"
                >
                  {/* Timeline Node Indicator */}
                  <div className="absolute -left-8 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#22D3EE] bg-[#07111F] text-[#22D3EE] shadow-cyan-glow sm:-left-12 sm:h-10 sm:w-10">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  {/* Card */}
                  <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                    <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#07111F]/80 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                      {item.badge}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#38BDF8]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
