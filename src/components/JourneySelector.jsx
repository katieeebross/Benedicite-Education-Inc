import React, { useState } from 'react';
import { VISITOR_JOURNEYS } from '../data/mosaicData';
import { Compass, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function JourneySelector() {
  const [selectedId, setSelectedId] = useState('exploring');
  const activeJourney =
    VISITOR_JOURNEYS.find((j) => j.id === selectedId) || VISITOR_JOURNEYS[0];

  return (
    <section
      id="journey-finder"
      className="py-20 px-4 sm:px-6 lg:px-8 watercolor-wash-gold border-b border-be-sand"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-be-ocean text-be-cream text-xs font-bold uppercase tracking-widest mb-3">
            <Compass className="w-3.5 h-3.5 text-be-goldLight" />
            Personalized Entryway
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-be-oceanDark tracking-tight">
            Where would you like to begin your journey?
          </h2>
          <p className="text-be-muted mt-3 text-base sm:text-lg">
            Choose the path that best describes you to tailor your starting point into the Benedicite story.
          </p>
        </div>

        {/* Persona Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {VISITOR_JOURNEYS.map((journey) => {
            const isSelected = journey.id === selectedId;
            return (
              <button
                key={journey.id}
                onClick={() => setSelectedId(journey.id)}
                className={`px-5 py-3 rounded-full text-sm sm:text-base font-semibold transition-all border ${
                  isSelected
                    ? 'bg-be-ocean text-be-cream border-be-ocean shadow-md -translate-y-0.5'
                    : 'bg-be-cream text-be-ink border-be-sand hover:border-be-ocean/40 hover:bg-white'
                }`}
              >
                {journey.label}
              </button>
            );
          })}
        </div>

        {/* Offset-Border Editorial Card inspired by Garden+Gather */}
        <div className="relative max-w-5xl mx-auto">
          <div className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-be-ocean/30 pointer-events-none" />
          <div className="relative bg-be-cream border border-be-sand rounded-[2rem] p-7 sm:p-11 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-be-sage text-be-teal">
                  {activeJourney.badge}
                </span>
                <h3 className="font-editorial text-2xl sm:text-4xl font-bold text-be-oceanDark leading-tight">
                  {activeJourney.headline}
                </h3>
                <p className="text-be-ink/80 leading-relaxed">
                  {activeJourney.summary}
                </p>

                <div className="pt-3 flex flex-wrap gap-3">
                  <a
                    href={activeJourney.primaryCta.target}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-be-ocean text-be-cream font-semibold text-sm hover:bg-be-oceanDark transition"
                  >
                    {activeJourney.primaryCta.text}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={activeJourney.secondaryCta.target}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-be-parchment border border-be-sand text-be-oceanDark font-semibold text-sm hover:bg-be-sand/50 transition"
                  >
                    {activeJourney.secondaryCta.text}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3.5">
                {activeJourney.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-be-parchment/80 border border-be-sand flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-be-teal shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-be-oceanDark text-sm sm:text-base">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-be-muted mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
