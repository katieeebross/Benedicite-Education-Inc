import React, { useState } from 'react';
import { Menu, X, Compass, Sparkles } from 'lucide-react';

export default function Navbar({ activeSection, onSelectSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'our-story', label: 'Our Story' },
    { id: 'programs', label: 'Programs' },
    { id: 'learning-maps', label: 'Learning Maps' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'student-life', label: 'Student Life' },
    { id: 'resources', label: 'Resources' }
  ];

  const handleNav = (id) => {
    onSelectSection(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeartImgError = (e) => {
    if (!e.currentTarget.dataset.fallbackTried) {
      e.currentTarget.dataset.fallbackTried = 'true';
      e.currentTarget.src = '/BE-Mark-transparent.png';
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-be-cream/95 backdrop-blur-md border-b border-be-sand">
      <div className="bg-be-ocean text-be-cream text-xs py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-be-goldLight shrink-0" />
        <span>
          Now welcoming families for Personal Tours & Observation Days in Wentzville, MO ·{' '}
          <button
            type="button"
            onClick={() => handleNav('admissions')}
            className="underline decoration-be-goldLight underline-offset-2 font-semibold hover:text-be-goldLight"
          >
            Book a Visit
          </button>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Wordmark with BE-Mark-transparent.png */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 group text-left"
        >
          <div className="w-12 h-12 rounded-2xl bg-white border border-be-sand flex items-center justify-center p-1.5 shadow-sm group-hover:rotate-3 transition-transform">
            <img
              src="/images/BE-Mark-transparent.png"
              onError={handleHeartImgError}
              alt="Benedicite Education BE Heart Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-be-oceanDark">
                Benedicite
              </span>
              <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-be-sage text-be-teal">
                BE
              </span>
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-be-muted font-medium">
              Better. Every Day.
            </p>
          </div>
        </button>

        {/* Desktop Quick Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium transition-all relative py-1.5 px-2 rounded-lg ${
                  isActive
                    ? 'text-be-ocean font-bold bg-be-mist/60'
                    : 'text-be-ink/80 hover:text-be-ocean hover:bg-be-sand/30'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-be-gold rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              handleNav('home');
              setTimeout(() => {
                document.getElementById('journey-finder')?.scrollIntoView({ behavior: 'smooth' });
              }, 80);
            }}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3.5 py-2 rounded-full border border-be-ocean/25 text-be-ocean hover:bg-be-mist transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            Begin Journey
          </button>
          <button
            type="button"
            onClick={() => handleNav('admissions')}
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-be-gold text-be-ink font-semibold text-sm shadow-sm hover:brightness-105 transition"
          >
            Visit BE
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-be-ocean hover:bg-be-sand/50"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-be-cream border-t border-be-sand px-6 py-5 space-y-2">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`block w-full text-left py-2 px-3 rounded-xl font-editorial text-lg ${
              activeSection === 'home'
                ? 'bg-be-mist text-be-ocean font-bold'
                : 'text-be-oceanDark hover:text-be-teal'
            }`}
          >
            Home
          </button>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left py-2 px-3 rounded-xl font-editorial text-lg ${
                  isActive
                    ? 'bg-be-mist text-be-ocean font-bold border-l-4 border-be-gold'
                    : 'text-be-oceanDark hover:text-be-teal'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
