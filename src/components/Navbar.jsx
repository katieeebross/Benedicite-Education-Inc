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
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-be-cream/95 backdrop-blur-md border-b border-be-sand">
      {/* Top editorial announcement strip inspired by Plant Studio */}
      <div className="bg-be-ocean text-be-cream text-xs py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-be-goldLight shrink-0" />
        <span>
          Now welcoming families for Personal Tours &amp; Observation Days in Wentzville, MO ·{' '}
          <a href="#admissions" className="underline decoration-be-goldLight underline-offset-2 font-semibold hover:text-be-goldLight">
            Book a Visit
          </a>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={() => onSelectSection('home')}
          className="flex items-center gap-3 group"
        >
          <div className="w-11 h-11 rounded-2xl bg-be-ocean flex items-center justify-center shadow-sm group-hover:rotate-3 transition-transform">
            <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
              <path
                d="M20 35C20 35 6 25.5 6 14.5C6 9.8 9.8 6 14.5 6C17.2 6 19.6 7.3 20 9.2C20.4 7.3 22.8 6 25.5 6C30.2 6 34 9.8 34 14.5C34 25.5 20 35 20 35Z"
                fill="#4FA3A5"
                stroke="#FAF7F0"
                strokeWidth="2"
              />
              <polygon
                points="20,11 22,17 28,17 23,21 25,27 20,23 15,27 17,21 12,17 18,17"
                fill="#D99B26"
              />
            </svg>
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
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive ? 'text-be-ocean font-semibold' : 'text-be-ink/80 hover:text-be-ocean'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-be-gold rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#journey-finder"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3.5 py-2 rounded-full border border-be-ocean/25 text-be-ocean hover:bg-be-mist transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            Begin Journey
          </a>
          <a
            href="#admissions"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-be-gold text-be-ink font-semibold text-sm shadow-sm hover:brightness-105 transition"
          >
            Visit BE
          </a>
          <button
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
        <div className="lg:hidden bg-be-cream border-t border-be-sand px-6 py-5 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="block w-full text-left py-2 font-editorial text-lg text-be-oceanDark hover:text-be-teal"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
