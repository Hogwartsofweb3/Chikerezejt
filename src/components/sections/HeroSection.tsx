import React from 'react';
import { FileText, MapPin, Briefcase } from 'lucide-react';
import headshotUrl from '../../assets/headshot.jpg';

interface HeroSectionProps {
  onViewProjects: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onViewProjects }) => {
  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative flex items-center"
      style={{ backgroundColor: '#F7F8F5' }}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#142B4A 1px, transparent 1px), linear-gradient(90deg, #142B4A 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:pt-28 sm:pb-12 w-full">
        <div className="flex flex-row items-center justify-between gap-4 sm:gap-8 lg:gap-12">

          {/* Left — Text */}
          <div className="flex-1 min-w-0 flex flex-col gap-4 sm:gap-5">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 self-start">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: '#22c55e' }}
                aria-hidden="true"
              />
              <span
                className="text-xs font-medium px-3 py-1 rounded-full border"
                style={{
                  color: '#147D86',
                  borderColor: '#147D86',
                  backgroundColor: 'rgba(20,125,134,0.07)',
                }}
              >
                Open to opportunities
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight"
              style={{ color: '#142B4A' }}
            >
              Turning Data into Insights for Better Business Decisions.
            </h1>

            {/* Supporting text */}
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed" style={{ color: '#465466' }}>
              I'm a Computer Science graduate with over three years of experience across data
              analysis, administrative operations, project coordination, and digital initiatives.
              I use analysis and visualisation tools to uncover insights, communicate findings,
              and support better business decisions.
            </p>

            {/* Location */}
            <div className="flex items-center gap-1.5" style={{ color: '#465466' }}>
              <MapPin size={15} className="shrink-0" style={{ color: '#147D86' }} aria-hidden="true" />
              <span className="text-xs sm:text-sm">
                Based in Nigeria&nbsp;·&nbsp;Open to remote and hybrid opportunities
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1">
              <button
                onClick={onViewProjects}
                className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundColor: '#147D86', color: '#fff' }}
              >
                <Briefcase size={15} aria-hidden="true" />
                View My Projects
              </button>

              <a
                href="/Timothy_John_Chikereze_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm border-2 transition-all hover:bg-[#142B4A] hover:text-white"
                style={{ borderColor: '#142B4A', color: '#142B4A' }}
              >
                <FileText size={15} aria-hidden="true" />
                View CV
              </a>

              <button
                onClick={scrollToContact}
                className="px-3 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium transition-colors hover:underline"
                style={{ color: '#147D86' }}
              >
                Contact Me <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Right — Headshot (beside text on both mobile and desktop) */}
          <div className="shrink-0 flex justify-end">
            <div className="relative">
              {/* Teal decorative ring */}
              <div
                className="absolute -inset-2 sm:-inset-3 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, #147D86 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              {/* Navy border circle */}
              <div
                className="relative w-24 h-24 sm:w-44 sm:h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full border-2 sm:border-4 overflow-hidden shadow-xl"
                style={{ borderColor: '#142B4A' }}
              >
                <img
                  src={headshotUrl}
                  alt="Timothy Chikereze John — Data Analyst"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
