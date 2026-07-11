"use client";

import { useState } from "react";

const LINKS = [
  { label: "WhatsApp", value: "+92 333-544-7992", href: "https://wa.me/923335447992" },
  { label: "Email", value: "subhanqureshi191@gmail.com", href: "mailto:subhanqureshi191@gmail.com" },
  { label: "LinkedIn", value: "subhan-qureshi-ai", href: "https://www.linkedin.com/in/subhan-qureshi-ai" },
  { label: "GitHub", value: "SubhanQureshi191", href: "https://github.com/SubhanQureshi191" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi Subhan, I'm ${form.name} (${form.email}).\n\n${form.message}`
    );
    window.open(`https://wa.me/923335447992?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-[#22d3ee] mb-4">
          Contact
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-14 max-w-lg">
          Building something? Let's talk.
        </h2>

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2 space-y-6">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="block group"
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/40 mb-1">
                  {link.label}
                </p>
                <p className="text-white/80 group-hover:text-[#22d3ee] transition-colors">
                  {link.value}
                </p>
              </a>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
            <div>
              <label className="font-mono text-[11px] uppercase tracking-widest text-white/40 block mb-2">
                Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#22d3ee]/50 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="font-mono text-[11px] uppercase tracking-widest text-white/40 block mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#22d3ee]/50 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="font-mono text-[11px] uppercase tracking-widest text-white/40 block mb-2">
                Message
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#22d3ee]/50 transition-colors resize-none"
                placeholder="What are you building?"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#22d3ee] text-[#050816] font-medium px-6 py-3 rounded-full hover:bg-[#5eead4] transition-colors"
            >
              Send via WhatsApp
            </button>
            <p className="text-xs text-white/40">
              Opens WhatsApp with your message pre-filled, ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}