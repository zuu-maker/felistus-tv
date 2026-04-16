"use client";

import { useState, useEffect } from "react";

const navItems = ["Home", "About", "Videos", "Contact"];

interface Props {
  channelUrl: string;
}

export default function Navbar({ channelUrl }: Props) {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (item: string) => {
    setActive(item);
    setMobileOpen(false);
    if (item === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document
        .getElementById(item.toLowerCase())
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-white/70 backdrop-blur-2xl shadow-lg shadow-black/[0.04] border-b border-white/50"
          : "bg-white/40 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => handleNav("Home")}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/25 group-hover:shadow-red-500/40 group-hover:scale-105 transition-all duration-300">
                <span className="text-white font-black text-xl">F</span>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full animate-pulse shadow-sm shadow-yellow-400/50" />
            </div>
            <div>
              <h1 className="text-gray-900 font-black text-xl tracking-tight leading-none">
                FELISTUS
                <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                  TV
                </span>
              </h1>
              <p className="text-[10px] text-gray-400 tracking-[0.3em] uppercase">
                Truth • Integrity • Zambia
              </p>
            </div>
          </div>

          {/* Desktop pills */}
          <div className="hidden md:flex items-center gap-1 bg-gray-100/60 backdrop-blur-sm rounded-full px-2 py-1.5">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNav(item)}
                className={`relative px-5 py-2 text-[13px] font-bold tracking-wider uppercase rounded-full transition-all duration-400 ${
                  active === item
                    ? "bg-white text-red-600 shadow-md shadow-black/[0.06]"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Subscribe CTA */}
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-6 py-2.5 text-xs font-black tracking-wider uppercase rounded-full transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-red-500/35 hover:scale-[1.02]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
              <path
                d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"
                fill="white"
              />
            </svg>
            Subscribe
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-gray-700 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <div className="space-y-1.5">
              <div
                className={`w-6 h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <div
                className={`w-6 h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <div
                className={`w-6 h-0.5 bg-gray-800 rounded-full transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white/80 backdrop-blur-2xl border-t border-gray-200/50 animate-slideDown">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNav(item)}
              className={`block w-full text-left px-6 py-4 text-sm font-bold tracking-wider uppercase border-b border-gray-100/50 transition-colors ${
                active === item
                  ? "text-red-600 bg-red-50/50"
                  : "text-gray-600 hover:bg-gray-50/50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
