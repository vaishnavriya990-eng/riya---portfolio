import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, FileText, X, Upload } from 'lucide-react';
import { certificationsData } from '../data/certificationsData';
import AnimatedSection from './AnimatedSection';

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <AnimatedSection id="certifications" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#101F33]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            CERTIFICATIONS &amp; ACHIEVEMENTS
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Credentials &amp; Learning Milestones
          </h2>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/25 bg-[#07111F]/90 text-[#22D3EE]">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#22D3EE]/20 bg-[#07111F]/80 px-2.5 py-1 text-[11px] font-medium text-[#38BDF8]">
                    {cert.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#F8FAFC]">
                  {cert.title}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#22D3EE]">
                  {cert.organization}
                </p>

                <p className="mt-1 text-xs text-[#94A3B8]">
                  Issue Date: {cert.issueDate}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {cert.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4">
                {cert.fileUrl ? (
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#07111F] transition-all hover:shadow-cyan-glow"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View Certificate
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#07111F]/70 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-all hover:border-[#22D3EE] hover:shadow-cyan-glow"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#22D3EE]" />
                    View Certificate
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Placeholder Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setActiveCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-[#22D3EE]/30 bg-[#0B1728] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-5 top-5 rounded-xl border border-white/10 bg-[#101F33] p-2 text-[#94A3B8] hover:border-[#22D3EE] hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-[#22D3EE]/35 bg-[#07111F]/80 p-6 text-center">
                <Upload className="h-8 w-8 text-[#22D3EE]" />
                <p className="mt-3 text-sm font-semibold text-[#F8FAFC]">
                  Certificate File Placeholder
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Add your PDF or image to{' '}
                  <code className="rounded bg-[#101F33] px-1.5 py-0.5 text-[#22D3EE]">
                    public/certificates/
                  </code>{' '}
                  and update <code className="text-[#22D3EE]">fileUrl</code> in{' '}
                  <code className="text-[#22D3EE]">certificationsData.js</code>.
                </p>
              </div>

              <h3
                id="cert-modal-title"
                className="mt-5 font-display text-xl font-bold text-[#F8FAFC]"
              >
                {activeCert.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#22D3EE]">
                {activeCert.organization}
              </p>
              <p className="mt-2 text-sm text-[#94A3B8]">
                {activeCert.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
}
