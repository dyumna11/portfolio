'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { Github, Linkedin } from '@/components/SocialIcons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please provide a valid email.';
    }
    if (!form.message.trim()) newErrors.message = 'Message cannot be empty.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Simulate sending network request
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Soft glowing lighting */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/3 blur-[120px] -z-10" />
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-primary/3 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold text-primary uppercase tracking-widest mb-3"
          >
            Contact
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Get In Touch
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Detail Columns */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-primary/20 card-glow transition-all"
            >
              <h3 className="text-base font-bold text-white tracking-tight mb-4">Let&apos;s build something great</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-normal">
                If you are looking for an engineer with deep expertise in algorithmic design, custom model building, or robust backend pipelines, drop me a message.
              </p>

              <div className="space-y-4 font-mono text-xs">
                <a
                  href="mailto:dyumna.negi1@gmail.com"
                  className="flex items-center gap-3.5 text-zinc-400 hover:text-white transition-colors py-1 group/link"
                >
                  <Mail className="h-4.5 w-4.5 text-primary group-hover/link:scale-110 transition-transform" />
                  <span>dyumna.negi1@gmail.com</span>
                </a>
                <div
                  className="flex items-center gap-3.5 text-zinc-400 py-1"
                >
                  <Phone className="h-4.5 w-4.5 text-primary" />
                  <span>+91 9068656899</span>
                </div>
                <a
                  href="https://linkedin.com/in/dyumna-negi"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 text-zinc-400 hover:text-white transition-colors py-1 group/link"
                >
                  <Linkedin className="h-4.5 w-4.5 text-primary group-hover/link:scale-110 transition-transform" />
                  <span>linkedin.com/in/dyumna-negi</span>
                </a>
                <a
                  href="https://github.com/dyumna11"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 text-zinc-400 hover:text-white transition-colors py-1 group/link"
                >
                  <Github className="h-4.5 w-4.5 text-primary group-hover/link:scale-110 transition-transform" />
                  <span>github.com/dyumna11</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-panel p-6 md:p-8 rounded-2xl relative overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="space-y-5 relative">
                {/* Inputs */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    disabled={status === 'sending'}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-black/40 text-sm text-white focus:outline-none transition-all ${
                      errors.name
                        ? 'border-red-500/50 focus:border-red-500'
                        : 'border-white/5 focus:border-[#6D5EF8]/50 focus:bg-[#0F0F12]'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-red-400 flex items-center gap-1 mt-1.5">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    disabled={status === 'sending'}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-black/40 text-sm text-white focus:outline-none transition-all ${
                      errors.email
                        ? 'border-red-500/50 focus:border-red-500'
                        : 'border-white/5 focus:border-[#6D5EF8]/50 focus:bg-[#0F0F12]'
                    }`}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-red-400 flex items-center gap-1 mt-1.5">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    disabled={status === 'sending'}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border bg-black/40 text-sm text-white focus:outline-none transition-all resize-none ${
                      errors.message
                        ? 'border-red-500/50 focus:border-red-500'
                        : 'border-white/5 focus:border-[#6D5EF8]/50 focus:bg-[#0F0F12]'
                    }`}
                    placeholder="Describe your project or inquiry..."
                  />
                  {errors.message && (
                    <span className="text-[10px] text-red-400 flex items-center gap-1 mt-1.5">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#6D5EF8] hover:bg-[#5C4EE0] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-primary/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>

                {/* Success Animation overlay */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#0F0F12] rounded-xl flex flex-col items-center justify-center text-center p-6"
                    >
                      <motion.div
                        initial={{ scale: 0.3 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="p-3 rounded-full bg-emerald-500/10 text-emerald-400 mb-4"
                      >
                        <CheckCircle2 className="h-8 w-8" />
                      </motion.div>
                      <h4 className="text-white font-bold text-base mb-2">Message Sent!</h4>
                      <p className="text-zinc-400 text-xs leading-relaxed max-w-[280px] font-normal">
                        Thank you for reaching out. Dyumna will review your message and reply as soon as possible.
                      </p>
                      <button
                        onClick={() => setStatus('idle')}
                        className="mt-6 text-xs text-primary font-semibold hover:text-white transition-colors"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
