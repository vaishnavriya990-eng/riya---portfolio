import React, { Suspense, lazy } from 'react';
import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';

// Code-split below-the-fold sections for fast initial page load
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Certifications = lazy(() => import('./components/Certifications'));
const Experience = lazy(() => import('./components/Experience'));
const Contact = lazy(() => import('./components/Contact'));

function SectionFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="h-48 animate-pulse rounded-3xl bg-[#101F33]/50" />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#07111F] text-[#F8FAFC]">
      <Background3D />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Suspense fallback={<SectionFallback />}>
          <Projects />
          <Education />
          <Certifications />
          <Experience />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
