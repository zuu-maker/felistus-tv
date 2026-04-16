import { Headline } from "@/lib/types";

interface Props {
  headlines: Headline[];
}

export default function TickerBar({ headlines }: Props) {
  // Fallback headlines if CMS is empty
  const items =
    headlines.length > 0
      ? headlines
      : [
          { _id: "f1", text: "Welcome to Felistus TV — Zambia's fearless journalism", order: 0 },
          { _id: "f2", text: "Subscribe on YouTube for the latest news and updates", order: 1 },
        ];

  const display = items.map((h) => h.text);

  return (
    <div className="relative overflow-hidden whitespace-nowrap py-2.5 bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white">
      <div className="absolute left-0 top-0 bottom-0 z-10 bg-gradient-to-r from-red-900 to-red-800 text-yellow-300 font-black px-5 flex items-center text-[11px] tracking-[0.25em] uppercase shadow-lg shadow-red-900/40">
        ● LIVE
      </div>
      <div className="animate-marquee pl-24 inline-block">
        {[...display, ...display].map((text, i) => (
          <span key={i} className="mx-12 text-sm font-medium tracking-wide">
            {text}{" "}
            <span className="text-yellow-300 mx-3 text-[8px]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
