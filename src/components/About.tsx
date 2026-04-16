import Image from "next/image";
import Reveal from "./Reveal";
import { SiteInfo } from "@/lib/types";
import { urlFor } from "@/lib/sanity.client";

interface Props {
  siteInfo: SiteInfo | null;
}

export default function About({ siteInfo }: Props) {
  const name = siteInfo?.journalistName || "Felistus";
  const bio = siteInfo?.bio || null;
  const photoUrl = siteInfo?.photo
    ? urlFor(siteInfo.photo).width(600).height(800).url()
    : null;

  // Split bio into paragraphs
  const paragraphs = bio
    ? bio.split("\n").filter((p) => p.trim())
    : [
        "Felistus is a passionate Zambian journalist and broadcaster dedicated to delivering news that impacts lives. With years of experience in television journalism, she brings stories from the heart of Zambia to screens across the nation and beyond.",
        "From parliament corridors to rural communities, Felistus TV covers the full spectrum of Zambian life — politics, economy, health, education, and the resilience of everyday people building a better future.",
        "Through her YouTube channel and TV broadcasts, she's committed to fearless, fair, and factual reporting that holds power accountable and amplifies the voices of ordinary Zambians.",
      ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/20 via-white to-rose-50/20" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-200/50 to-transparent" />
      <div className="absolute right-[-100px] top-40 w-[500px] h-[500px] bg-gradient-to-br from-red-100/20 to-rose-200/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Photo */}
          <Reveal direction="left">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-red-300/15 to-amber-300/10 rounded-3xl blur-2xl" />
              <div className="relative aspect-[3/4] bg-gradient-to-br from-rose-100/50 to-amber-50/40 backdrop-blur-sm border border-white/70 rounded-2xl overflow-hidden shadow-2xl shadow-black/[0.05]">
                {photoUrl ? (
                  <Image
                    src={photoUrl}
                    alt={name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-[8rem] mb-2">👩🏾‍💼</div>
                      <p className="text-gray-500 text-xs tracking-[0.2em] uppercase font-bold">
                        {name}
                      </p>
                      <p className="text-gray-400 text-[10px] tracking-widest uppercase mt-1">
                        Journalist &amp; Broadcaster
                      </p>
                    </div>
                  </div>
                )}
                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-red-400/40 rounded-tl-lg" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-red-400/40 rounded-br-lg" />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 font-black text-xs tracking-[0.15em] uppercase rounded-xl shadow-xl shadow-red-500/20">
                🇿🇲 Zambian Journalist
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <div>
            <Reveal delay={100}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-0.5 bg-gradient-to-r from-red-500 to-rose-400 rounded-full" />
                <span className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase">
                  About
                </span>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight mb-8">
                Telling Zambia&apos;s
                <br />
                <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
                  Stories
                </span>{" "}
                That Matter
              </h2>
            </Reveal>
            <Reveal delay={300}>
              <div className="space-y-5 text-gray-500 leading-relaxed">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={450}>
              <div className="mt-10 grid grid-cols-2 gap-3">
                {[
                  { icon: "📺", label: "TV Broadcasting" },
                  { icon: "🎙️", label: "Interviews" },
                  { icon: "📰", label: "News Coverage" },
                  { icon: "🇿🇲", label: "Proudly Zambian" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-white/60 backdrop-blur-lg border border-white/70 px-4 py-3.5 rounded-xl shadow-sm hover:shadow-md hover:scale-[1.02] hover:bg-white/80 transition-all duration-300 cursor-default"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm font-bold text-gray-700">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
