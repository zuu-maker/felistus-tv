"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { SiteInfo } from "@/lib/types";

interface Props {
  siteInfo: SiteInfo | null;
}

const platformIcons: Record<string, string> = {
  YouTube: "📺",
  Facebook: "📘",
  "Twitter / X": "🐦",
  Instagram: "📸",
  TikTok: "🎵",
  WhatsApp: "💬",
  LinkedIn: "💼",
  Telegram: "✈️",
};

const platformColors: Record<string, string> = {
  YouTube: "from-red-500/10 to-red-500/5 hover:border-red-300",
  Facebook: "from-blue-500/10 to-blue-500/5 hover:border-blue-300",
  "Twitter / X": "from-sky-500/10 to-sky-500/5 hover:border-sky-300",
  Instagram: "from-pink-500/10 to-pink-500/5 hover:border-pink-300",
  TikTok: "from-purple-500/10 to-purple-500/5 hover:border-purple-300",
  WhatsApp: "from-green-500/10 to-green-500/5 hover:border-green-300",
  LinkedIn: "from-blue-600/10 to-blue-600/5 hover:border-blue-400",
  Telegram: "from-sky-400/10 to-sky-400/5 hover:border-sky-400",
};

export default function Contact({ siteInfo }: Props) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  const socials = siteInfo?.socialLinks || [];
  const email = siteInfo?.email || "felistustv@email.com";
  const location = siteInfo?.location || "Lusaka, Zambia";

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/20 via-white to-rose-50/30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-200/40 to-transparent" />
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-gradient-to-br from-red-100/15 to-rose-200/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-gradient-to-r from-transparent to-red-400 rounded-full" />
              <span className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase">
                Get in Touch
              </span>
              <div className="w-10 h-0.5 bg-gradient-to-l from-transparent to-red-400 rounded-full" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900">
              Connect with{" "}
              <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
                Felistus TV
              </span>
            </h2>
            <p className="mt-4 text-gray-500 max-w-lg mx-auto">
              Have a story tip, interview request, or just want to say hello?
              Reach out through any of these channels.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Social links */}
          <Reveal direction="left" delay={100}>
            <div>
              <h3 className="text-gray-900 font-bold text-lg mb-6">
                Follow &amp; Connect
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socials.length > 0
                  ? socials.map((s) => (
                      <a
                        key={s._key}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-3 bg-white/60 backdrop-blur-lg border border-white/70 px-5 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:bg-gradient-to-br ${
                          platformColors[s.platform] || ""
                        }`}
                      >
                        <span className="text-2xl">
                          {platformIcons[s.platform] || "🔗"}
                        </span>
                        <span className="text-sm font-bold text-gray-600">
                          {s.platform}
                        </span>
                      </a>
                    ))
                  : /* Placeholder socials if CMS empty */
                    ["YouTube", "Facebook", "Twitter / X", "Instagram", "TikTok", "WhatsApp"].map(
                      (p) => (
                        <div
                          key={p}
                          className="flex items-center gap-3 bg-white/60 backdrop-blur-lg border border-white/70 px-5 py-4 rounded-xl opacity-60"
                        >
                          <span className="text-2xl">
                            {platformIcons[p]}
                          </span>
                          <span className="text-sm font-bold text-gray-400">
                            {p}
                          </span>
                        </div>
                      )
                    )}
              </div>
              <div className="mt-6 bg-white/50 backdrop-blur-xl border border-white/70 p-6 rounded-xl shadow-sm">
                <h4 className="text-gray-900 font-bold text-sm mb-3">
                  For Business &amp; Media Inquiries
                </h4>
                <p className="text-gray-500 text-sm">📧 {email}</p>
                <p className="text-gray-500 text-sm mt-1">📍 {location}</p>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal direction="right" delay={200}>
            <div>
              <h3 className="text-gray-900 font-bold text-lg mb-6">
                Send a Message
              </h3>
              <div className="space-y-4">
                {[
                  { type: "text", placeholder: "Your Name", key: "name" },
                  { type: "email", placeholder: "Your Email", key: "email" },
                ].map((f) => (
                  <input
                    key={f.key}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={formData[f.key as keyof typeof formData]}
                    onChange={(e) =>
                      setFormData({ ...formData, [f.key]: e.target.value })
                    }
                    className="w-full bg-white/60 backdrop-blur-lg border border-gray-200/60 text-gray-900 px-5 py-4 text-sm rounded-xl focus:outline-none focus:border-red-400 focus:ring-4 focus:ring-red-100/50 focus:bg-white/80 transition-all placeholder:text-gray-400"
                  />
                ))}
                <textarea
                  rows={5}
                  placeholder="Your Message or Story Tip..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-white/60 backdrop-blur-lg border border-gray-200/60 text-gray-900 px-5 py-4 text-sm rounded-xl focus:outline-none focus:border-red-400 focus:ring-4 focus:ring-red-100/50 focus:bg-white/80 transition-all resize-none placeholder:text-gray-400"
                />
                <button
                  onClick={handleSubmit}
                  className={`w-full py-4 font-black text-sm tracking-wider uppercase rounded-xl transition-all duration-500 ${
                    sent
                      ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-green-500/20 scale-[0.98]"
                      : "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-xl shadow-red-500/15 hover:shadow-2xl hover:shadow-red-500/25 hover:scale-[1.01]"
                  }`}
                >
                  {sent ? "✓ Message Sent!" : "Send Message →"}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
