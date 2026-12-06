import React from 'react';
import { Clock, MapPin, Phone, Star, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { MediaImage } from '../components/MediaImage';
import {
  CLIENT_REVIEWS,
  COMPANY_INFO,
  CONSTRUCTION_STEPS,
  PageRoute,
} from '../data/poolJokerData';

interface AboutPageProps {
  onNavigate: (page: PageRoute, preselectedService?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* 1. Full-Bleed Hero */}
      <PageHero
        eyebrow="About Pool Joker Uganda Limited"
        title="Structural integrity first. Zero shortcuts, transparent pricing."
        subtitle="Based on Salaama Rd in Kampala, we serve residential homeowners, hotels, apartments, and commercial developments across Uganda and neighboring East African countries."
        image="/assets/aistudio/image_91ddefe1.png"
        imageAlt="Pool Joker Uganda engineering crew tying steel rebar reinforcement inside an excavated basin"
        primaryAction={{
          label: 'Request a Site Consultation',
          onClick: () => onNavigate('quote', 'Pool consultation & site inspection'),
        }}
        compact
      />

      {/* 2. Engineering Ethos & Company Story */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-semibold text-[#0095F6] mb-2">
                  Our Standard
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight mb-5">
                  Built for East African ground conditions and long-term clarity.
                </h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  A swimming pool only stays joyful when its hidden engineering works properly. Before laying a single ceramic tile, Pool Joker Uganda Limited prioritizes soil-appropriate excavation, tied steel reinforcement, pressure-tested hydraulic piping, and multi-coat waterproofing screeds.
                </p>
                <p className="text-[#4B5563] leading-relaxed mb-6">
                  Clients come to us for new custom builds, fibreglass installations, and rescuing problem pools that leaked or lost clarity under previous contractors. We arrive on schedule, keep job sites tidy, communicate daily, and stay available 24 hours a day after handover.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#111827]">
                  <div className="flex items-start gap-2.5 bg-[#F5F7FA] border border-[#E5E7EB] rounded-xl p-3.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Leak-free waterproofing &amp; screed testing</span>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#F5F7FA] border border-[#E5E7EB] rounded-xl p-3.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Efficient hydraulic &amp; pump sizing</span>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#F5F7FA] border border-[#E5E7EB] rounded-xl p-3.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Honest, zero-pressure pricing</span>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#F5F7FA] border border-[#E5E7EB] rounded-xl p-3.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Direct chemical &amp; equipment supply</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#072033]">
                  <MediaImage
                    src="/assets/aistudio/image_8922c24a.png"
                    alt="Completed courtyard ceramic tiling underway inside a contemporary multi-storey residence"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. 4-Stage Construction Process */}
      <section className="bg-[#F5F7FA] py-16 md:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#0095F6] mb-2">
                How We Build
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
                Four disciplined stages from raw earth to crystal water.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONSTRUCTION_STEPS.map((stage, index) => (
              <Reveal key={stage.step} delayMs={index * 60}>
                <div className="h-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-4 sm:p-5 flex flex-col">
                  <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#072033] mb-5">
                    <MediaImage
                      src={stage.image}
                      alt={stage.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-1.5 pb-1">
                    <span className="font-display text-sm font-bold text-[#0095F6] tabular-nums">
                      Step {stage.step}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#111827] mt-1 mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. All 9 Authentic Client Reviews */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-sm font-semibold text-[#0095F6] mb-2">
                  Client Testimonials
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
                  <span className="tabular-nums">5.0</span> Average across{' '}
                  <span className="tabular-nums">9</span> Verified Google Reviews
                </h2>
              </div>
              <div className="flex items-center gap-1.5" aria-label="5.0 star rating">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#FACC15] fill-[#FACC15]"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 font-display font-bold text-lg text-[#111827] tabular-nums">
                  5.0
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review, index) => (
              <Reveal key={review.id} delayMs={Math.min(index * 45, 240)}>
                <article className="h-full bg-[#F5F7FA] border border-[#E5E7EB] rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5" aria-label="5 stars">
                        {[...Array(5)].map((_, s) => (
                          <Star
                            key={s}
                            className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#6B7280]">
                        {review.timeframe}
                        {review.priceNote ? ` · ${review.priceNote}` : ''}
                      </span>
                    </div>
                    <p className="text-sm text-[#111827] leading-relaxed mb-4">
                      “{review.quote}”
                    </p>
                    {review.ownerReply && (
                      <div className="mb-4 bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-3 text-xs text-[#4B5563]">
                        <span className="font-semibold text-[#111827]">
                          Owner response:{' '}
                        </span>
                        {review.ownerReply}
                      </div>
                    )}
                  </div>

                  <div className="pt-3.5 border-t border-[#E5E7EB]">
                    <p className="font-display font-bold text-sm text-[#111827]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      {review.badge ? `${review.badge} · ` : ''}
                      {review.servicesUsed}
                      {review.tileType ? ` · Tile: ${review.tileType}` : ''}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Location & Coverage Summary */}
      <section className="bg-[#F5F7FA] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <p className="text-sm font-semibold text-[#0095F6] mb-2">
                  Office &amp; Dispatch
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mb-3">
                  {COMPANY_INFO.address} — Serving Uganda &amp; East Africa
                </h2>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#4B5563] mt-4">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0095F6]" aria-hidden="true" />
                    {COMPANY_INFO.serviceArea}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#0095F6]" aria-hidden="true" />
                    {COMPANY_INFO.hours}
                  </span>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 font-semibold text-[#111827] hover:text-[#0095F6] tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#0095F6]" aria-hidden="true" />
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request a Site Visit
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
