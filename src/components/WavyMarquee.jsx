import React from 'react';

export default function WavyMarquee() {
  const items = [
    'ONE LEARNER · ONE JOURNEY · ONE BEAUTIFUL MOSAIC',
    'BE BETTER. EVERY DAY.',
    'CONNECT ~ TRUST ~ EVOLVE',
    'PLAY-BASED TO MASTERY-BASED LEARNING',
    'WENTZVILLE, MISSOURI'
  ];

  return (
    <div className="relative w-full overflow-hidden bg-be-gold py-3.5 border-y-2 border-be-oceanDark/15 select-none">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((text, idx) => (
          <span
            key={idx}
            className="mx-6 text-xs sm:text-sm font-extrabold tracking-[0.18em] text-be-ink uppercase flex items-center gap-6"
          >
            <span>{text}</span>
            <span className="text-be-oceanDark">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
