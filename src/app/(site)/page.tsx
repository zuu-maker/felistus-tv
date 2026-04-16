import { client } from "@/lib/sanity.client";
import { allContentQuery } from "@/lib/sanity.queries";
import { AllContent } from "@/lib/types";

import Navbar from "@/components/Navbar";
import TickerBar from "@/components/TickerBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Videos from "@/components/Videos";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

async function getData(): Promise<AllContent> {
  return client.fetch(
    allContentQuery,
    {},
    { next: { tags: ["home", "videos", "siteInfo", "headlines"] } }
  );
}

export default async function HomePage() {
  const data = await getData();

  const { videos, siteInfo, headlines } = data;
  const channelUrl =
    siteInfo?.channelUrl || "https://www.youtube.com/@FelistusTV";
  const featuredVideo =
    videos.find((v) => v.featured) || videos[0] || null;

  return (
    <main className="min-h-screen font-display">
      <Navbar channelUrl={channelUrl} />
      <TickerBar headlines={headlines} />
      <Hero
        siteInfo={siteInfo}
        featuredVideo={featuredVideo}
        videoCount={videos.length}
      />
      <About siteInfo={siteInfo} />
      <Videos videos={videos} channelUrl={channelUrl} />
      <Contact siteInfo={siteInfo} />
      <Footer />
    </main>
  );
}
