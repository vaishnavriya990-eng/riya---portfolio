import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  AlertCircle,
  X,
} from 'lucide-react';
import { personalData } from '../data/personalData';
import Hero3DVisual from './Hero3DVisual';

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [resumeNotice, setResumeNotice] = useState(false);
  const [checkingResume, setCheckingResume] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % personalData.heroTaglines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadResume = async () => {
    setCheckingResume(true);
    try {
      const response = await fetch(personalData.resume.filePath, {
        method: 'HEAD',
      });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = personalData.resume.filePath;
        link.download = personalData.resume.fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        setResumeNotice(true);
      }
    } catch {
      setResumeNotice(true);
    } finally {
      setCheckingResume(false);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column: Introduction & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/25 bg-[#101F33]/80 px-3.5 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" />
            HELLO, I&apos;M
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            {personalData.name.toUpperCase()}
          </h1>

          <p className="mt-2 font-display text-xl font-semibold tracking-wide text-gradient-cyan sm:text-2xl lg:text-3xl">
            {personalData.title.toUpperCase()}
          </p>

          {/* Animated Rotating Tagline */}
          <div className="mt-4 flex h-9 items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={taglineIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="text-base font-medium text-[#38BDF8] sm:text-lg"
              >
                {personalData.heroTaglines[taglineIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {personalData.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#07111F] transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-glow-lg"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={handleDownloadResume}
              disabled={checkingResume}
              className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#101F33]/60 px-6 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-300 hover:border-[#22D3EE] hover:bg-[#101F33] hover:shadow-cyan-glow disabled:opacity-60"
            >
              <Download className="h-4 w-4 text-[#22D3EE]" />
              {checkingResume ? 'Checking...' : 'Download Resume'}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm font-medium text-[#94A3B8] transition-all duration-300 hover:border-[#22D3EE]/35 hover:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4 text-[#22D3EE]" />
              Contact Me
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
              Connect
            </span>
            <span className="h-px w-8 bg-[#22D3EE]/30" />
            <a
              href={personalData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Riya Vaishnav GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/20 bg-[#101F33]/70 text-[#94A3B8] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:text-[#22D3EE] hover:shadow-cyan-glow"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={personalData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Riya Vaishnav LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/20 bg-[#101F33]/70 text-[#94A3B8] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:text-[#22D3EE] hover:shadow-cyan-glow"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D AI Neural Network Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <Hero3DVisual />
        </motion.div>
      </div>

      {/* Honest Resume Placeholder Notice Modal/Banner */}
      <AnimatePresence>
        {resumeNotice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="alert"
            className="fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl border border-[#22D3EE]/35 bg-[#0B1728]/95 p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]" />
              <div className="text-sm">
                <p className="font-semibold text-[#F8FAFC]">
                  Resume PDF Placeholder
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  The resume file has not been uploaded yet. Add your PDF at{' '}
                  <code className="rounded bg-[#101F33] px-1.5 py-0.5 text-[#22D3EE]">
                    public/resume/Riya_Vaishnav_Resume.pdf
                  </code>{' '}
                  to enable direct download.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeNotice(false)}
                aria-label="Dismiss resume notice"
                className="rounded-lg p-1 text-[#94A3B8] hover:bg-[#101F33] hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
