import React from 'react';
import { PROGRAMS } from '../data/mosaicData';
import { Sprout, Sparkles } from 'lucide-react';

export default function ProgramsGrid() {
  return (
    <section id="programs" className="py-24 px-4 sm:px-6 lg:px-8 bg-be-cream mosaic-bg-pattern border-b border-be-sand">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-be-teal mb-2">
              <Sprout className="w-4 h-4 text-be-gold" />
              Multi-Age Learning Communities
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
              Every learner has a unique path.
            </h2>
          </div>
          <p className="text-be-muted max-w-md text-base leading-relaxed">
            Instead of rigid, isolated grade boxes that reset every year, our programs grow organically from play-based wonder to independent real-world contribution.
          </p>
        </div>

        {/* 2x2 Mosaic Collage Grid with Authentic Learner Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROGRAMS.map((prog) => (
            <div
              key={prog.id}
              className={`${prog.accentBg} border-2 ${prog.accentBorder} rounded-[2rem] overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1 shadow-sm relative`}
            >
              {/* Mosaic Tile Top Ribbon */}
              <div className="grid grid-cols-4 h-2 w-full">
                <div className="bg-be-ocean" />
                <div className="bg-be-teal" />
                <div className="bg-be-watercolor" />
                <div className="bg-be-gold" />
              </div>

              {/* Program Photo Header */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-be-sand/40">
                <img
                  src={prog.image}
                  alt={prog.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-be-oceanDark/50 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm ${prog.tagColor}`}>
                    {prog.ageBadge}
                  </span>
                  <span className="text-xs font-semibold text-be-oceanDark bg-be-cream/95 backdrop-blur-sm px-3 py-1 rounded-full border border-be-sand shadow-sm">
                    Continuum: {prog.continuumPhase}
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-be-oceanDark mb-3">
                    {prog.title}
                  </h3>

                  <p className="text-be-ink/85 text-sm sm:text-base leading-relaxed mb-6">
                    {prog.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-be-oceanDark/10 space-y-2">
                  {prog.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-be-oceanDark">
                      <Sparkles className="w-3.5 h-3.5 text-be-gold shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
