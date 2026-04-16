import "@/styles/globals.css";

export const metadata = {
  title: "Felistus TV — Fearless Zambian Journalism",
  description:
    "News & current affairs from the heart of Zambia. TV broadcasting and YouTube journalism with truth and integrity.",
  openGraph: {
    title: "Felistus TV",
    description: "Fearless Zambian Journalism — Truth • Integrity • Zambia",
    type: "website",
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
