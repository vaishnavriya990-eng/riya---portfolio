import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { personalData } from '../data/personalData';
import AnimatedSection from './AnimatedSection';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!validate()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const hasEmailJs =
      serviceId &&
      templateId &&
      publicKey &&
      !serviceId.includes('your_') &&
      !templateId.includes('your_') &&
      !publicKey.includes('your_');

    setSubmitting(true);
    try {
      // 1. Try the FastAPI backend first
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (apiRes.ok) {
        const data = await apiRes.json();
        setStatus({
          type: 'success',
          message:
            data.message ||
            'Thank you! Your message has been received. I will get back to you soon.',
        });
        setForm(INITIAL_FORM);
        return;
      }

      // 2. Fall back to EmailJS if backend is unavailable and EmailJS is configured
      if (hasEmailJs) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.fullName.trim(),
            from_email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
            to_name: personalData.name,
          },
          { publicKey }
        );

        setStatus({
          type: 'success',
          message:
            'Thank you! Your message has been sent successfully. I will get back to you soon.',
        });
        setForm(INITIAL_FORM);
        return;
      }

      setStatus({
        type: 'config',
        message:
          'Backend API is not running and EmailJS is not configured yet. Start the FastAPI backend (uvicorn backend.main:app) or configure .env for EmailJS.',
      });
    } catch {
      if (hasEmailJs) {
        try {
          await emailjs.send(
            serviceId,
            templateId,
            {
              from_name: form.fullName.trim(),
              from_email: form.email.trim(),
              subject: form.subject.trim(),
              message: form.message.trim(),
              to_name: personalData.name,
            },
            { publicKey }
          );
          setStatus({
            type: 'success',
            message:
              'Thank you! Your message has been sent successfully. I will get back to you soon.',
          });
          setForm(INITIAL_FORM);
          return;
        } catch {
          // handled below
        }
      }

      setStatus({
        type: 'error',
        message:
          'Unable to reach the backend or email service right now. Please email directly at vaishnavriya990@gmail.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatedSection id="contact" className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#22D3EE]/25 bg-[#101F33]/70 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[#22D3EE] uppercase">
            LET&apos;S CONNECT
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            Have an interesting idea or opportunity? Let&apos;s connect and
            discuss.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Side: Direct Contact Information */}
          <div className="space-y-5 lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                Contact Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                Feel free to reach out for AI/ML projects, collaborations,
                internships, or engineering opportunities.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-white/5 bg-[#07111F]/70 p-4 transition-all hover:border-[#22D3EE]/35"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/25 bg-[#101F33] text-[#22D3EE]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[#F8FAFC]">
                      {personalData.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-[#07111F]/70 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/25 bg-[#101F33] text-[#22D3EE]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {personalData.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/5 pt-6">
                <p className="text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                  Social Profiles
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <a
                    href={personalData.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/25 bg-[#07111F]/80 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE] hover:text-[#22D3EE] hover:shadow-cyan-glow"
                  >
                    <Github className="h-4 w-4 text-[#22D3EE]" />
                    GitHub
                  </a>
                  <a
                    href={personalData.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/25 bg-[#07111F]/80 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE] hover:text-[#22D3EE] hover:shadow-cyan-glow"
                  >
                    <Linkedin className="h-4 w-4 text-[#22D3EE]" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Validated EmailJS Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#07111F]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#07111F]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, internship, or inquiry"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#07111F]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#07111F]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.message && (
                <div
                  role="alert"
                  className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                      : status.type === 'config'
                      ? 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#F8FAFC]'
                      : 'border-rose-400/30 bg-rose-500/10 text-rose-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                  )}
                  <div>
                    <p>{status.message}</p>
                    {status.type === 'config' && (
                      <a
                        href={`mailto:${personalData.email}?subject=${encodeURIComponent(
                          form.subject || 'Portfolio Inquiry'
                        )}&body=${encodeURIComponent(form.message || '')}`}
                        className="mt-2 inline-block font-semibold text-[#22D3EE] underline"
                      >
                        Or send via your default email client &rarr;
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#38BDF8] px-6 py-3.5 text-sm font-semibold text-[#07111F] transition-all duration-300 hover:scale-[1.01] hover:shadow-cyan-glow-lg disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
