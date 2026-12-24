import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Sparkles, CheckCircle2, MapPin } from 'lucide-react';
import { experienceData } from '../data/experienceData';
import AnimatedSection from './AnimatedSection';

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#101F33]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            MY JOURNEY
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Training &amp; Professional Growth
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          {experienceData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card glass-card-hover rounded-2xl p-6 sm:p-8 ${
                !item.isConfirmed ? 'border-dashed border-[#22D3EE]/25' : ''
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#07111F]/90 text-[#22D3EE]">
                    {item.isConfirmed ? (
                      <Briefcase className="h-5 w-5" />
                    ) : (
                      <Sparkles className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#07111F]/80 px-3 py-0.5 text-xs font-semibold text-[#22D3EE]">
                      {item.type}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#38BDF8]">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1 text-xs text-[#94A3B8] sm:items-end">
                  <span className="font-medium text-[#F8FAFC]">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
                    {item.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {item.description}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 text-xs text-[#94A3B8] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
