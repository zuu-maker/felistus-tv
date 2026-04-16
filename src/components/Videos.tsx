"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import { Video } from "@/lib/types";
import { urlFor } from "@/lib/sanity.client";

interface Props {
  videos: Video[];
  channelUrl: string;
}

export default function Videos({ videos, channelUrl }: Props) {
  const allCategories = ["All", ...Array.from(new Set(videos.map((v) => v.category)))];
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? videos : videos.filter((v) => v.category === filter);

  const getThumbUrl = (video: Video) => {
    if (video.thumbnail) {
      return urlFor(video.thumbnail).width(640).height(360).url();
    }
    if (video.youtubeId) {
      return `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
    }
    return null;
  };

  return (
    <section id="videos" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/30 via-slate-50/60 to-amber-50/20" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-200/40 to-transparent" />
      <div className="absolute left-[-100px] bottom-20 w-[400px] h-[400px] bg-gradient-to-br from-sky-100/15 to-indigo-100/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-0.5 bg-gradient-to-r from-red-500 to-rose-400 rounded-full" />
                <span className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase">
                  Latest
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900">
                Video{" "}
                <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
                  Gallery
                </span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2.5 text-xs font-bold tracking-wider uppercase rounded-full transition-all duration-400 ${
                    filter === cat
                      ? "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/20"
                      : "bg-white/60 backdrop-blur-sm text-gray-500 hover:text-gray-800 border border-gray-200/60 hover:border-red-200 hover:bg-white/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <Reveal>
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No videos yet. Add some from the{" "}
                <a
                  href="/studio"
                  className="text-red-600 underline hover:text-red-500"
                >
                  Content Studio
                </a>
                !
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((video, i) => {
              const thumb = getThumbUrl(video);
              return (
                <Reveal key={video._id} delay={i * 100}>
                  <a
                    href={video.youtubeUrl || channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-white/60 backdrop-blur-xl border border-white/70 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-100/40 hover:bg-white/80"
                  >
                    <div className="aspect-video bg-gradient-to-br from-rose-100/60 to-amber-50/40 relative overflow-hidden">
                      {thumb ? (
                        <Image
                          src={thumb}
                          alt={video.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-6xl">📺</span>
                        </div>
                      )}
                      {/* Play overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/0 via-transparent to-transparent group-hover:from-black/20 transition-all duration-500 flex items-center justify-center">
                        <div className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 shadow-xl">
                          <svg
                            className="w-6 h-6 text-red-600 ml-0.5"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                      {/* Duration badge */}
                      {video.duration && (
                        <div className="absolute bottom-2 right-2 bg-gray-900/70 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                          {video.duration}
                        </div>
                      )}
                      {/* Category badge */}
                      <div className="absolute top-2 left-2 bg-gradient-to-r from-red-600 to-red-700 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-sm">
                        {video.category}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-gray-900 font-bold text-sm leading-snug group-hover:text-red-600 transition-colors duration-300 mb-3">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-3 text-[11px] text-gray-400">
                        {video.publishedAt && (
                          <span>
                            {new Date(video.publishedAt).toLocaleDateString(
                              "en-US",
                              { month: "short", day: "numeric", year: "numeric" }
                            )}
                          </span>
                        )}
                        <span className="text-red-300">●</span>
                        <span>Felistus TV</span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        )}

        <Reveal delay={400}>
          <div className="text-center mt-14">
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 font-black text-sm tracking-wider uppercase rounded-xl transition-all duration-300 shadow-xl shadow-red-500/15 hover:shadow-2xl hover:shadow-red-500/25 hover:scale-[1.02]"
            >
              View All on YouTube
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
                <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="white" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
