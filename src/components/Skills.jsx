import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  BrainCircuit,
  Database,
  Server,
  GitBranch,
  CheckCircle2,
} from 'lucide-react';
import { skillCategories } from '../data/skillsData';
import AnimatedSection from './AnimatedSection';

const ICON_MAP = {
  Code2,
  BrainCircuit,
  Database,
  Server,
  GitBranch,
};

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#101F33]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            MY TECHNICAL SKILLS
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Technologies and Tools I Work With
          </h2>
        </div>

        {/* Categorized Skill Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, catIdx) => {
            const Icon = ICON_MAP[category.iconName] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#22D3EE]/25 bg-[#07111F]/90 text-[#22D3EE] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="mt-6 space-y-3.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-xl border border-white/5 bg-[#07111F]/60 px-4 py-3 transition-colors duration-200 hover:border-[#22D3EE]/30"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
                            <span className="text-sm font-semibold text-[#F8FAFC]">
                              {skill.name}
                            </span>
                          </div>
                          <span className="rounded-full border border-[#22D3EE]/20 bg-[#101F33] px-2.5 py-0.5 text-[11px] font-medium text-[#38BDF8]">
                            {skill.badge}
                          </span>
                        </div>
                        {/* Decorative animated cyan bar (no fabricated percentages) */}
                        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#101F33]">
                          <div
                            className={`h-full w-full rounded-full bg-gradient-to-r ${category.accent} opacity-65 transition-opacity duration-300 group-hover:opacity-100`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
