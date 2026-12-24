import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Eye,
  X,
  CheckCircle2,
  Layers,
  Target,
  AlertCircle,
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import AnimatedSection from './AnimatedSection';

function ProjectThumbnail({ type }) {
  if (type === 'architect') {
    return (
      <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#07111F] via-[#0B1728] to-[#101F33] p-6 transition-transform duration-500 group-hover:scale-105">
        <div className="tech-grid-bg absolute inset-0 opacity-90" />
        {/* Architectural Wireframe Blueprint SVG */}
        <svg
          viewBox="0 0 320 180"
          className="relative z-10 h-full w-full max-w-[280px]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="24"
            y="24"
            width="272"
            height="132"
            rx="8"
            stroke="#22D3EE"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M24 88H160V156M160 24V88H296M216 24V112H296"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <rect
            x="44"
            y="40"
            width="92"
            height="34"
            rx="4"
            fill="#22D3EE"
            fillOpacity="0.1"
            stroke="#22D3EE"
            strokeOpacity="0.6"
          />
          <rect
            x="176"
            y="102"
            width="102"
            height="40"
            rx="4"
            fill="#38BDF8"
            fillOpacity="0.12"
            stroke="#38BDF8"
            strokeOpacity="0.6"
          />
          <circle cx="160" cy="88" r="5" fill="#22D3EE" />
          <circle cx="216" cy="112" r="4" fill="#38BDF8" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#07111F] via-[#0B1728] to-[#101F33] p-6 transition-transform duration-500 group-hover:scale-105">
      <div className="tech-grid-bg absolute inset-0 opacity-90" />
      {/* Computer Vision X-Ray Scan SVG */}
      <svg
        viewBox="0 0 320 180"
        className="relative z-10 h-full w-full max-w-[280px]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="50"
          y="18"
          width="220"
          height="144"
          rx="10"
          fill="#07111F"
          fillOpacity="0.85"
          stroke="#22D3EE"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Stylized rib/scan symmetry lines */}
        <path
          d="M160 34V146"
          stroke="#38BDF8"
          strokeOpacity="0.6"
          strokeWidth="2"
        />
        <path
          d="M160 48C130 48 112 62 112 78M160 48C190 48 208 62 208 78"
          stroke="#22D3EE"
          strokeOpacity="0.6"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M160 70C124 70 104 86 104 104M160 70C196 70 216 86 216 104"
          stroke="#22D3EE"
          strokeOpacity="0.5"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M160 94C132 94 114 108 114 124M160 94C188 94 206 108 206 124"
          stroke="#38BDF8"
          strokeOpacity="0.45"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Detection bounding box */}
        <rect
          x="118"
          y="58"
          width="84"
          height="64"
          rx="4"
          stroke="#22D3EE"
          strokeWidth="1.5"
          strokeDasharray="5 3"
        />
        <circle cx="118" cy="58" r="3" fill="#22D3EE" />
        <circle cx="202" cy="122" r="3" fill="#22D3EE" />
      </svg>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [linkNotice, setLinkNotice] = useState('');

  const handleUnavailableLink = (label) => {
    setLinkNotice(
      `${label} link is not yet configured. Update src/data/projectsData.js with the real URL when available.`
    );
    setTimeout(() => setLinkNotice(''), 4000);
  };

  return (
    <AnimatedSection id="projects" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#101F33]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            FEATURED PROJECTS
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Some of the Projects I Have Developed
          </h2>
        </div>

        {/* Link Placeholder Toast */}
        <AnimatePresence>
          {linkNotice && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto mb-8 flex max-w-xl items-center gap-3 rounded-xl border border-[#22D3EE]/35 bg-[#0B1728]/95 px-4 py-3 text-xs text-[#94A3B8] shadow-lg"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-[#22D3EE]" />
              <span>{linkNotice}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden border-b border-[#22D3EE]/15">
                <ProjectThumbnail type={project.visualType} />
                <div className="absolute left-5 top-5 rounded-full border border-[#22D3EE]/35 bg-[#07111F]/85 px-3 py-1 font-mono text-xs font-semibold text-[#22D3EE] backdrop-blur-md">
                  PROJECT {project.number}
                </div>
                <div className="absolute right-5 top-5 rounded-full border border-white/10 bg-[#07111F]/85 px-3 py-1 text-xs font-medium text-[#94A3B8] backdrop-blur-md">
                  {project.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-[#F8FAFC] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#94A3B8] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#22D3EE]/20 bg-[#07111F]/80 px-3 py-1 text-xs font-medium text-[#38BDF8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/5 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#38BDF8] px-5 py-2.5 text-xs font-semibold text-[#07111F] transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-glow sm:text-sm"
                  >
                    <Eye className="h-4 w-4" />
                    View Details
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#07111F]/70 px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE] sm:text-sm"
                    >
                      <Github className="h-4 w-4 text-[#22D3EE]" />
                      GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handleUnavailableLink(`${project.shortTitle} GitHub`)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#07111F]/50 px-4 py-2.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#22D3EE]/30 hover:text-[#F8FAFC] sm:text-sm"
                    >
                      <Github className="h-4 w-4" />
                      GitHub (Pending)
                    </button>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#07111F]/70 px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE] sm:text-sm"
                    >
                      <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#22D3EE]/30 bg-[#0B1728] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 rounded-xl border border-white/10 bg-[#101F33] p-2 text-[#94A3B8] transition-colors hover:border-[#22D3EE] hover:text-[#F8FAFC]"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-block rounded-full border border-[#22D3EE]/30 bg-[#101F33] px-3 py-1 font-mono text-xs font-semibold text-[#22D3EE]">
                PROJECT {selectedProject.number} &bull; {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 pr-8 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[#22D3EE]/15">
                <ProjectThumbnail type={selectedProject.visualType} />
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="flex items-center gap-2 font-display text-sm font-semibold tracking-wider text-[#22D3EE] uppercase">
                    <Layers className="h-4 w-4" />
                    Project Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-display text-sm font-semibold tracking-wider text-[#22D3EE] uppercase">
                    <AlertCircle className="h-4 w-4" />
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-display text-sm font-semibold tracking-wider text-[#22D3EE] uppercase">
                    <Target className="h-4 w-4" />
                    Project Objectives
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selectedProject.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold tracking-wider text-[#22D3EE] uppercase">
                    Key Features &amp; Technologies
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-lg border border-white/10 bg-[#101F33] px-3 py-1.5 text-xs text-[#F8FAFC]"
                      >
                        {h}
                      </span>
                    ))}
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#22D3EE]/25 bg-[#07111F] px-3 py-1.5 text-xs font-medium text-[#38BDF8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#07111F]"
                    >
                      <Github className="h-4 w-4" />
                      View Repository
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101F33] px-4 py-2 text-xs text-[#94A3B8]">
                      <Github className="h-4 w-4 text-[#22D3EE]" />
                      Repository link placeholder — add URL in projectsData.js
                    </span>
                  )}

                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 px-5 py-2.5 text-sm font-medium text-[#F8FAFC]"
                    >
                      <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
}
