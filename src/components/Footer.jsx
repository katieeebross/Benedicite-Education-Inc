import React from 'react';
import { SCHOOL_INFO } from '../data/mosaicData';
import { MapPin, Mail, Calendar } from 'lucide-react';

export default function Footer() {
  const handleHeartImgError = (e) => {
    if (!e.currentTarget.dataset.fallbackTried) {
      e.currentTarget.dataset.fallbackTried = 'true';
      e.currentTarget.src = '/BE-Mark-transparent.png';
    }
  };

  return (
    <footer id="contact" className="bg-be-parchment mosaic-bg-pattern pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-t border-be-sand">
      <div className="max-w-6xl mx-auto">
        {/* Hand-crafted wordmark header with BE-Mark-transparent.png */}
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-white border border-be-sand p-2 shadow-sm mb-4">
            <img
              src="/images/BE-Mark-transparent.png"
              onError={handleHeartImgError}
              alt="Benedicite Education Heart Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-be-teal mb-2">
            One Learner · One Journey · One Beautiful Mosaic
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-be-oceanDark">
            Benedicite Education
          </h2>
        </div>

        {/* Offset-Border Contact Card */}
        <div className="relative max-w-5xl mx-auto mb-14">
          <div className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-be-ocean pointer-events-none" />
          <div className="relative bg-be-ocean text-be-cream rounded-3xl overflow-hidden shadow-md">
            <div className="grid grid-cols-6 h-2 w-full">
              <div className="bg-be-oceanDark" />
              <div className="bg-be-teal" />
              <div className="bg-be-watercolor" />
              <div className="bg-be-gold" />
              <div className="bg-be-teal" />
              <div className="bg-be-oceanDark" />
            </div>
            <div className="p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-be-cream/20">
              <div className="flex flex-col items-center text-center px-4">
                <MapPin className="w-6 h-6 text-be-goldLight mb-3" />
                <span className="text-xs font-bold uppercase tracking-widest text-be-goldLight">
                  Visit Campus
                </span>
                <p className="mt-2 text-sm sm:text-base font-medium">
                  {SCHOOL_INFO.address}
                </p>
              </div>

              <div className="flex flex-col items-center text-center pt-6 md:pt-0 px-4">
                <Mail className="w-6 h-6 text-be-goldLight mb-3" />
                <span className="text-xs font-bold uppercase tracking-widest text-be-goldLight">
                  Get In Touch
                </span>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="mt-2 text-sm sm:text-base font-medium underline decoration-be-goldLight underline-offset-4 hover:text-be-goldLight"
                >
                  {SCHOOL_INFO.email}
                </a>
              </div>

              <div className="flex flex-col items-center text-center pt-6 md:pt-0 px-4">
                <Calendar className="w-6 h-6 text-be-goldLight mb-3" />
                <span className="text-xs font-bold uppercase tracking-widest text-be-goldLight">
                  Tours & Observation
                </span>
                <p className="mt-2 text-xs sm:text-sm text-be-cream/90 leading-relaxed">
                  Mon by appointment & T/W/Th after school · Observation Days T/W/Th
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-be-muted pt-6 border-t border-be-sand">
          <p>© {new Date().getFullYear()} Benedicite Education Inc. All Rights Reserved.</p>
          <p className="flex items-center gap-2 font-medium text-be-oceanDark">
            <img
              src="/images/BE-Mark-transparent.png"
              onError={handleHeartImgError}
              alt="BE Heart"
              className="w-4 h-4 object-contain"
            />
            BE Better. Every Day.
          </p>
        </div>
      </div>
    </footer>
  );
}
