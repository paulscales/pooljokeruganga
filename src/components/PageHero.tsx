import React from 'react';
import { MediaImage } from './MediaImage';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick?: () => void;
    href?: string;
  };
  compact?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  primaryAction,
  secondaryAction,
  compact = false,
}) => {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[#072033] ${
        compact
          ? 'min-h-[380px] md:min-h-[430px] pt-28 pb-16 md:pt-32 md:pb-20'
          : 'min-h-[540px] md:min-h-[620px] pt-32 pb-20 md:pt-40 md:pb-24'
      } flex items-center`}
    >
      {/* Full-bleed background project photo */}
      <MediaImage
        src={image}
        alt={imageAlt}
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Balanced oceanic navy-slate gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hero-oceanic-overlay"
      />

      {/* Foreground editorial content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-[#0095F6] mb-3">
            {eyebrow}
          </p>
          <h1 className="font-display text-white font-bold tracking-tight leading-[1.08] text-[clamp(2.25rem,4.4vw,3.85rem)] mb-5">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-8">
            {subtitle}
          </p>

          {(primaryAction || secondaryAction) && (
            <div className="flex flex-wrap items-center gap-3.5">
              {primaryAction && (
                <button
                  type="button"
                  onClick={primaryAction.onClick}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  {primaryAction.label}
                </button>
              )}

              {secondaryAction &&
                (secondaryAction.href ? (
                  <a
                    href={secondaryAction.href}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-all whitespace-nowrap shrink-0 backdrop-blur-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {secondaryAction.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-all whitespace-nowrap shrink-0 backdrop-blur-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {secondaryAction.label}
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
