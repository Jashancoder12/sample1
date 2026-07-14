'use client';

export default function MarqueeBanner() {
  const text =
    'LUXURY BEAUTY • PREMIUM COSMETICS • CRUELTY FREE • NATURAL INGREDIENTS • FREE SHIPPING OVER $75 • EXCLUSIVE COLLECTIONS • ';

  return (
    <section
      className="gradient-primary py-3 overflow-hidden select-none"
      aria-label="Brand highlights"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Repeat text twice for seamless loop */}
        {[0, 1].map((i) => (
          <span
            key={i}
            className="text-white text-sm font-accent uppercase tracking-[0.2em] mx-0"
          >
            {text.repeat(4)}
          </span>
        ))}
      </div>
    </section>
  );
}
