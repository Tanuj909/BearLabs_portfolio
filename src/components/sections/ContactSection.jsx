import { useState } from 'react';
import contactData from '../../data/contact.json';
import { Mail, Phone, Copy, Check } from 'lucide-react';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-zinc-900 relative overflow-hidden border-t border-zinc-900">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50rem] h-[30rem] bg-violet-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-400">Get in Touch</span>
          <h2 className="text-3xl md:text-5xl font-black mt-3 mb-6 tracking-tight text-white">
            {contactData.title}
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-500 to-indigo-500 mx-auto rounded-full mb-6" />
          <p className="text-zinc-400 md:text-lg">
            {contactData.subtitle}
          </p>
        </div>

        {/* Contact Links Container (Dual Dashboard Widget Layout) */}
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 max-w-4xl mx-auto">
          {/* Email Widget Card */}
          <div className="group relative p-8 rounded-[2rem] bg-zinc-900/40 border border-zinc-800/80 hover:border-violet-500/30 transition-all duration-500 flex flex-col justify-between shadow-2xl shadow-black/40 backdrop-blur-xl w-full md:w-[400px] overflow-hidden">
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-3xl group-hover:bg-violet-500/10 transition-all duration-500 pointer-events-none" />

            <div>
              {/* Header section with Icon & Label */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-500/20 to-indigo-500/10 text-violet-400 flex items-center justify-center border border-violet-500/20 group-hover:scale-105 transition-all duration-300">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white tracking-wider uppercase">Email Us</h3>
                    <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">Direct Channel</span>
                  </div>
                </div>
                {/* Pulse Status */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Active</span>
                </div>
              </div>

              {/* Horizontal Info Row (High-contrast Monospace Capsule) */}
              <div className="relative w-full rounded-2xl bg-black/40 border border-zinc-800/80 p-4 mb-8 hover:border-zinc-700/50 transition-colors duration-300">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest shrink-0">Address</span>
                  <a
                    href={`mailto:${contactData.email}`}
                    className="text-xs font-semibold text-zinc-300 hover:text-violet-400 transition-colors break-all select-all font-mono text-right"
                  >
                    {contactData.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="flex items-center gap-3 mt-auto">
              <a
                href={`mailto:${contactData.email}`}
                className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 shadow-lg shadow-violet-900/10 text-center hover:-translate-y-0.5 active:translate-y-0"
              >
                Send Email
              </a>
              <button
                onClick={() => copyToClipboard(contactData.email, 'email')}
                className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all duration-300 flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 relative group/btn"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-zinc-950 text-[10px] text-zinc-400 border border-zinc-800 opacity-0 pointer-events-none group-hover/btn:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  {copiedEmail ? 'Copied!' : 'Copy Email'}
                </span>
              </button>
            </div>
          </div>

          {/* Phone Widget Card */}
          <div className="group relative p-8 rounded-[2rem] bg-zinc-900/40 border border-zinc-800/80 hover:border-cyan-500/30 transition-all duration-500 flex flex-col justify-between shadow-2xl shadow-black/40 backdrop-blur-xl w-full md:w-[400px] overflow-hidden">
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all duration-500 pointer-events-none" />

            <div>
              {/* Header section with Icon & Label */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 group-hover:scale-105 transition-all duration-300">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white tracking-wider uppercase">Call Us</h3>
                    <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">Voice / SMS</span>
                  </div>
                </div>
                {/* Pulse Status */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Online</span>
                </div>
              </div>

              {/* Horizontal Info Row (High-contrast Monospace Capsule) */}
              <div className="relative w-full rounded-2xl bg-black/40 border border-zinc-800/80 p-4 mb-8 hover:border-zinc-700/50 transition-colors duration-300">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest shrink-0">Phone</span>
                  <a
                    href={`tel:${contactData.phone.replace(/[^+\d]/g, '')}`}
                    className="text-xs font-semibold text-zinc-300 hover:text-cyan-400 transition-colors select-all font-mono text-right"
                  >
                    {contactData.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="flex items-center gap-3 mt-auto">
              <a
                href={`tel:${contactData.phone.replace(/[^+\d]/g, '')}`}
                className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 shadow-lg shadow-cyan-900/10 text-center hover:-translate-y-0.5 active:translate-y-0"
              >
                Call Now
              </a>
              <button
                onClick={() => copyToClipboard(contactData.phone, 'phone')}
                className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all duration-300 flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 relative group/btn"
                aria-label="Copy phone number"
              >
                {copiedPhone ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-zinc-950 text-[10px] text-zinc-400 border border-zinc-800 opacity-0 pointer-events-none group-hover/btn:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  {copiedPhone ? 'Copied!' : 'Copy Phone'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-20 text-center border-t border-zinc-900 pt-8">
          <p className="text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} BearLabs. All rights reserved. Made with design excellence.
          </p>
        </div>
      </div>
    </section>
  );
}
