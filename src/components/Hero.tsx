"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Video, SiteInfo } from "@/lib/types";
import { urlFor } from "@/lib/sanity.client";

interface Props {
  siteInfo: SiteInfo | null;
  featuredVideo: Video | null;
  videoCount: number;
}

export default function Hero({ siteInfo, featuredVideo, videoCount }: Props) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setTimeout(() => setLoaded(true), 200);
  }, []);

  const channelUrl = siteInfo?.channelUrl || "https://www.youtube.com/@FelistusTV";
  const tagline = siteInfo?.tagline || "Truth • Integrity • Zambia";

  // Thumbnail: custom upload → YouTube auto-thumb → fallback
  const thumbUrl = featuredVideo?.thumbnail
    ? urlFor(featuredVideo.thumbnail).width(800).height(450).url()
    : featuredVideo?.youtubeId
    ? `https://img.youtube.com/vi/${featuredVideo.youtubeId}/hqdefault.jpg`
    : null;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-rose-50/40 to-amber-50/30" />
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-red-200/30 to-rose-300/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-gradient-to-br from-amber-200/25 to-yellow-300/15 rounded-full blur-3xl animate-floatSlow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-sky-100/20 to-indigo-100/10 rounded-full blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: headline */}
          <div>
            <div className={`transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-lg border border-red-200/60 px-5 py-2 rounded-full mb-8 shadow-sm">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-red-600 text-xs font-bold tracking-[0.15em] uppercase">
                  Live from Zambia
                </span>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <h1>
                <span className="block text-6xl sm:text-7xl lg:text-[5.5rem] font-black text-gray-900 leading-[0.9] tracking-tighter">
                  FELISTUS
                </span>
                <span className="block text-6xl sm:text-7xl lg:text-[5.5rem] font-black leading-[0.9] tracking-tighter bg-gradient-to-r from-red-600 via-red-500 to-rose-500 bg-clip-text text-transparent">
                  TV
                </span>
              </h1>
            </div>

            <p className={`mt-8 text-lg text-gray-500 max-w-md leading-relaxed transition-all duration-1000 delay-[400ms] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              Fearless journalism delivering the stories that matter. Covering
              Zambia&apos;s politics, economy, and society with
              <span className="text-gray-800 font-semibold">
                {" "}truth and integrity
              </span>
              .
            </p>

            <div className={`mt-10 flex flex-wrap gap-4 transition-all duration-1000 delay-[600ms] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 font-black text-sm tracking-wider uppercase rounded-xl transition-all duration-300 shadow-xl shadow-red-500/20 hover:shadow-2xl hover:shadow-red-500/30 hover:scale-[1.02] flex items-center gap-3"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Now
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <button
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-white/60 backdrop-blur-lg border border-gray-200/60 text-gray-700 hover:text-red-600 hover:border-red-200 px-8 py-4 font-bold text-sm tracking-wider uppercase rounded-xl transition-all duration-300 hover:shadow-lg hover:bg-white/80"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right: featured card */}
          <div className={`transition-all duration-1000 delay-[800ms] ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-red-400/15 to-amber-400/10 rounded-3xl blur-2xl" />
              <div className="relative bg-white/70 backdrop-blur-2xl border border-white/80 shadow-2xl shadow-black/[0.06] p-8 rounded-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-red-600 text-xs font-bold tracking-[0.15em] uppercase">
                    Featured Story
                  </span>
                </div>

                {/* Thumbnail */}
                <div className="w-full aspect-[16/9] bg-gradient-to-br from-rose-100/80 to-amber-50/60 rounded-xl overflow-hidden mb-5 relative">
                  {thumbUrl ? (
                    <Image
                      src={thumbUrl}
                      alt={featuredVideo?.title || "Featured"}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-7xl">🏛️</span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-black text-gray-900 mb-2">
                  {featuredVideo?.title || "Latest from Felistus TV"}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {featuredVideo?.description || "Watch the latest news and current affairs coverage from Zambia."}
                </p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  {featuredVideo?.publishedAt && (
                    <>
                      <span>{new Date(featuredVideo.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                      <span className="text-red-300">●</span>
                    </>
                  )}
                  {featuredVideo?.duration && (
                    <>
                      <span>{featuredVideo.duration}</span>
                      <span className="text-red-300">●</span>
                    </>
                  )}
                  {featuredVideo?.category && (
                    <span className="text-red-500 font-bold bg-red-50 px-2 py-0.5 rounded-full">
                      {featuredVideo.category}
                    </span>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 mt-3 gap-3">
                {[
                  { num: `${videoCount || "100"}+`, label: "Episodes" },
                  { num: "50K+", label: "Viewers" },
                  { num: "24/7", label: "Coverage" },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="text-center py-4 bg-white/60 backdrop-blur-xl border border-white/70 rounded-xl shadow-sm hover:shadow-md hover:scale-[1.03] transition-all duration-300"
                  >
                    <div className="text-lg font-black bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
                      {s.num}
                    </div>
                    <div className="text-[10px] text-gray-400 tracking-[0.15em] uppercase mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-300/60 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2.5 bg-gray-400/60 rounded-full animate-scrollDot" />
        </div>
      </div>
    </section>
  );
}
