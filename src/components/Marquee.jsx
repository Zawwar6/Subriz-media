const words = [
  "PHOTOGRAPHY",
  "VIDEOGRAPHY",
  "META ADS",
  "GOOGLE ADS",
  "BRANDING",
  "STRATEGY",
];

export default function Marquee() {
  const loop = [...words, ...words];

  return (
    <div className="relative overflow-hidden border-y border-black/10 bg-white py-6">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {loop.map((w, i) => (
          <span
            key={i}
            className="font-display text-3xl font-semibold tracking-tight text-black/10 sm:text-4xl"
          >
            {w} <span className="mx-6 text-[#FFD400]">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
