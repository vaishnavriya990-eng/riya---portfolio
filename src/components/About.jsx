import React from 'react';
import { User, MapPin, GraduationCap, Cpu, Sparkles } from 'lucide-react';
import { personalData } from '../data/personalData';
import AnimatedSection from './AnimatedSection';

const INFO_CARDS = [
  { label: 'Name', value: personalData.name, icon: User },
  { label: 'Location', value: personalData.shortLocation, icon: MapPin },
  { label: 'Degree', value: personalData.degreeShort, icon: GraduationCap },
  { label: 'Specialization', value: personalData.specialization, icon: Cpu },
];

export default function About() {
  return (
    <AnimatedSection id="about" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#101F33]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            ABOUT ME
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Get to Know Me
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Abstract AI-Themed Visual Frame */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center rounded-3xl border border-[#22D3EE]/25 bg-[#0B1728]/90 p-6 shadow-cyan-glow sm:h-80 sm:w-80">
              {/* Decorative Corner Accents */}
              <span className="absolute -left-px -top-px h-6 w-6 rounded-tl-3xl border-l-2 border-t-2 border-[#22D3EE]" />
              <span className="absolute -right-px -top-px h-6 w-6 rounded-tr-3xl border-r-2 border-t-2 border-[#22D3EE]" />
              <span className="absolute -bottom-px -left-px h-6 w-6 rounded-bl-3xl border-b-2 border-l-2 border-[#22D3EE]" />
              <span className="absolute -bottom-px -right-px h-6 w-6 rounded-br-3xl border-b-2 border-r-2 border-[#22D3EE]" />

              {/* Concentric Orbiting Rings */}
              <div className="animate-orbit-slow absolute h-56 w-56 rounded-full border border-dashed border-[#22D3EE]/30" />
              <div className="animate-orbit-reverse absolute h-40 w-40 rounded-full border border-[#38BDF8]/25" />

              {/* Center AI Emblem */}
              <div className="relative flex flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#22D3EE]/40 bg-gradient-to-br from-[#101F33] to-[#07111F] shadow-cyan-glow-lg">
                  <span className="font-display text-2xl font-bold tracking-wider text-gradient-cyan">
                    {personalData.monogram}
                  </span>
                </div>
                <p className="mt-4 font-display text-sm font-semibold tracking-widest text-[#F8FAFC] uppercase">
                  AI / ML Engineer
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Neural Systems &bull; Computer Vision
                </p>
              </div>
            </div>
          </div>

          {/* Right: Bio & Info Cards */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[#22D3EE]" />
              <h3 className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                Passionate About Artificial Intelligence &amp; Innovation
              </h3>
            </div>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#94A3B8]">
              {personalData.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Four Professional Information Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INFO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="glass-card glass-card-hover flex items-center gap-3.5 rounded-2xl p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/25 bg-[#07111F]/80 text-[#22D3EE]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                        {card.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                        {card.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Small Animated Decorative Technology Graphic */}
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#22D3EE]/15 bg-[#0B1728]/70 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" />
                <span className="h-2 w-2 rounded-full bg-[#38BDF8] animate-pulse [animation-delay:250ms]" />
                <span className="h-2 w-2 rounded-full bg-[#22D3EE]/60 animate-pulse [animation-delay:500ms]" />
              </div>
              <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#101F33]">
                <div className="animate-scan-line h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
              </div>
              <span className="font-mono text-[11px] tracking-wider text-[#22D3EE]">
                AI.SYSTEM.ACTIVE
              </span>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
