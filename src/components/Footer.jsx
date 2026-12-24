import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data/personalData';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#22D3EE]/15 bg-[#07111F]/95 pt-12 pb-8">
      {/* Subtle cyan gradient accent line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#22D3EE]/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold tracking-wider text-[#F8FAFC]">
              RIYA <span className="text-[#22D3EE]">VAISHNAV</span>
            </p>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              {personalData.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-[#94A3B8] transition-colors hover:text-[#22D3EE]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#22D3EE]/20 bg-[#101F33] text-[#94A3B8] transition-all hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#22D3EE]/20 bg-[#101F33] text-[#94A3B8] transition-all hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Email Riya Vaishnav"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#22D3EE]/20 bg-[#101F33] text-[#94A3B8] transition-all hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/30 bg-[#101F33] px-3 py-2 text-xs font-medium text-[#22D3EE] transition-all hover:border-[#22D3EE] hover:shadow-cyan-glow"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/5 pt-6 text-center text-xs text-[#94A3B8]">
          © 2026 Riya Vaishnav. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
