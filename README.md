# Riya Vaishnav — AI/ML Engineer Portfolio

A modern, responsive personal portfolio website for **Riya Vaishnav**, AI/ML Engineer, built with **React**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **EmailJS**.

## Features

- **Dark Navy + Cyan Design System** (`#07111F`, `#0B1728`, `#101F33`, `#22D3EE`, `#38BDF8`) with subtle glassmorphism and technology grid background.
- **Interactive 3D Neural Network Hero** built with Three.js, React Three Fiber, and Drei.
- **Complete Portfolio Sections**: Hero, About Me, Technical Skills, Featured Projects (with interactive Project Details Modal), Education & Learning Timeline, Certifications (with placeholder preview), Professional Journey, Contact Form, and Footer.
- **Responsive & Accessible**: Mobile hamburger drawer, keyboard focus states, semantic HTML, `prefers-reduced-motion` support, and touch-friendly layouts.

## Setup & Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Customization Guide

### 1. Resume PDF
Place your resume PDF at:
`public/resume/Riya_Vaishnav_Resume.pdf`

### 2. Contact Form (EmailJS)
1. Copy `.env.example` to `.env`.
2. Create an account at [EmailJS](https://www.emailjs.com/) and create an Email Service & Template using variables:
   `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`, `{{to_name}}`.
3. Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env`.

### 3. Projects, Certifications & Experience
- Update project links (`githubUrl`, `liveDemoUrl`) in `src/data/projectsData.js`.
- Add certificate files in `public/certificates/` and update `src/data/certificationsData.js`.
- Add new roles or internships in `src/data/experienceData.js`.
