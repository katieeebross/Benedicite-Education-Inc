import React, { useState } from 'react';
import { LEARNING_MAP_PIECES } from '../data/mosaicData';
import { Layers, Sparkles, Compass } from 'lucide-react';

export default function LearningMaps() {
  const [activePieceId, setActivePieceId] = useState('continuum');
  const activePiece =
    LEARNING_MAP_PIECES.find((p) => p.id === activePieceId) || LEARNING_MAP_PIECES[0];

  return (
    <section
      id="learning-maps"
      className="py-24 px-4 sm:px-6 lg:px-8 watercolor-wash-teal border-b border-be-sand"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-be-ocean mb-2">
            <Layers className="w-4 h-4 text-be-gold" />
            The BE Learning Mosaic Guide
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
            Learning isn&apos;t linear. It&apos;s a mosaic.
          </h2>
          <p className="text-be-ink/80 text-lg mt-4 leading-relaxed">
            Each experience, skill, question, mistake, relationship, and moment of wonder becomes a piece of the learner&apos;s story. Explore the six interconnected pieces of the BE Mosaic below.
          </p>
        </div>

        {/* 6 Mosaic Piece Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {LEARNING_MAP_PIECES.map((piece) => {
            const isSelected = piece.id === activePieceId;
            return (
              <button
                key={piece.id}
                onClick={() => setActivePieceId(piece.id)}
                className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between min-h-[115px] ${
                  isSelected
                    ? 'bg-be-ocean text-be-cream border-be-ocean shadow-md -translate-y-0.5'
                    : 'bg-be-cream/90 text-be-ink border-be-sand hover:border-be-teal hover:bg-white'
                }`}
              >
                <span
                  className={`text-xs font-extrabold tracking-widest ${
                    isSelected ? 'text-be-goldLight' : 'text-be-teal'
                  }`}
                >
                  PIECE {piece.number}
                </span>
                <span className="font-editorial font-bold text-sm sm:text-base leading-snug mt-2">
                  {piece.title.replace('The BE ', '').replace('Three ', '')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Learning Map Detail Panel */}
        <div className="bg-be-cream border border-be-sand rounded-[2.25rem] p-7 sm:p-11 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-be-goldLight/60 text-be-oceanDark text-xs font-bold">
                <Compass className="w-3.5 h-3.5 text-be-ocean" />
                {activePiece.question}
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-be-oceanDark">
                {activePiece.title}
              </h3>
              <p className="font-editorial italic text-lg text-be-teal">
                {activePiece.tagline}
              </p>
              <p className="text-be-ink/85 leading-relaxed text-sm sm:text-base">
                {activePiece.summary}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {activePiece.pillars.map((pillar, index) => (
                <div
                  key={index}
                  className="p-5 sm:p-6 rounded-2xl bg-be-parchment border border-be-sand flex items-start gap-4"
                >
                  <div className="w-9 h-9 rounded-xl bg-be-ocean text-be-goldLight font-editorial font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-editorial text-lg font-bold text-be-oceanDark">
                      {pillar.name}
                    </h4>
                    <p className="text-sm text-be-ink/80 mt-1 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-world Example Banner */}
          <div className="mt-8 pt-6 border-t border-be-sand flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-be-muted">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-be-gold shrink-0" />
              <span>
                <strong>In Practice:</strong> Synced to Missouri DESE Core Priority Competencies through project-based learning, portfolios, and Public Exhibitions.
              </span>
            </div>
            <a href="#admissions" className="font-bold text-be-ocean hover:underline shrink-0">
              See Learning Maps in Action →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
