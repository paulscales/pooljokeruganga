import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { MediaImage } from '../components/MediaImage';
import {
  CLIENT_REVIEWS,
  COMPANY_INFO,
  PageRoute,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from '../data/poolJokerData';

interface HomePageProps {
  onNavigate: (page: PageRoute, preselectedService?: string) => void;
  onInspectPhoto: (item: PortfolioItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onInspectPhoto,
}) => {
  const featuredWork = PORTFOLIO_ITEMS.filter((item) => item.featured).slice(0, 6);
  const highlightedReviews = CLIENT_REVIEWS.slice(0, 4);

  return (
    <div>
      {/* 1. Full-Bleed Architectural Hero */}
      <PageHero
        eyebrow="Salaama Rd, Kampala · Open 24 Hours"
        title="Structural swimming pools built to last across East Africa."
        subtitle="Pool Joker Uganda Limited delivers custom pool design, reinforced concrete & fibreglass construction, leak-free waterproofing, ceramic tiling, chemicals, and 24-hour technical maintenance."
        image="/assets/aistudio/image_f8e52ddd.png"
        imageAlt="Custom architectural swimming pool at twilight with lap lane, raised spa, and fire lounge"
        primaryAction={{
          label: 'Request a Quote',
          onClick: () => onNavigate('quote'),
        }}
        secondaryAction={{
          label: `Call ${COMPANY_INFO.phoneDisplay}`,
          href: COMPANY_INFO.phoneHref,
        }}
      />

      {/* 2. Full-Width Trust & Fact Strip */}
      <section
        aria-label="Company highlights"
        className="bg-[#FFFFFF] border-b border-[#E5E7EB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 text-[#FACC15] fill-[#FACC15]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#111827] tabular-nums leading-tight">
                  {COMPANY_INFO.rating} Rating ({COMPANY_INFO.reviewCount} Reviews)
                </p>
                <p className="text-xs text-[#6B7280]">Verified Google client feedback</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#0095F6]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#111827] leading-tight">
                  {COMPANY_INFO.hours}
                </p>
                <p className="text-xs text-[#6B7280]">Emergency leaks &amp; pump support</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#0095F6]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#111827] leading-tight">
                  {COMPANY_INFO.address}
                </p>
                <p className="text-xs text-[#6B7280]">Uganda &amp; neighboring countries</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F5F7FA] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#0095F6]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#111827] leading-tight">
                  Turnkey Engineering
                </p>
                <p className="text-xs text-[#6B7280]">Design, build, chemicals &amp; repairs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Core Capabilities Bento */}
      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0095F6] mb-2">
                  Core Capabilities
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
                  Complete aquatic construction and care under one roof.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0095F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore all services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Marquee Wide Card */}
            <Reveal className="lg:col-span-7">
              <div className="h-full bg-[#F5F7FA] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 flex flex-col justify-between card-lift">
                <div>
                  <span className="font-display text-sm font-bold text-[#0095F6] tabular-nums">
                    01
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#111827] mt-2 mb-3">
                    Custom Pool Construction &amp; Hydraulic Design
                  </h3>
                  <p className="text-[#4B5563] leading-relaxed max-w-xl mb-6">
                    Reinforced concrete shells, fibreglass installations, and jetted lap pools built with tied steel rebar cages, waterproof screeds, and balanced return piping for zero dead zones.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div className="rounded-xl overflow-hidden border border-[#E5E7EB] aspect-[4/3]">
                    <MediaImage
                      src="/assets/aistudio/image_91ddefe1.png"
                      alt="Steel rebar cage and curved masonry pool shell under construction"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-2.5 text-sm text-[#4B5563]">
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>Custom &amp; jetted lap pool builds</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>Fibreglass &amp; above-ground options</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>Precision ceramic tile &amp; stone coping</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('quote', 'Swimming pool construction')}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#0095F6] transition-colors cursor-pointer"
                    >
                      <span>Quote a new build</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Stacked Right Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal delayMs={80}>
                <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 card-lift">
                  <span className="font-display text-sm font-bold text-[#0095F6] tabular-nums">
                    02
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#111827] mt-1.5 mb-2">
                    Crack Repair, Resurfacing &amp; Renovation
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-4">
                    Permanent structural leak repair, waterproof shell resurfacing, ceramic tile replacement, and water feature restoration for residential and hotel pools.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('quote', 'Swimming pool crack repair')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#0095F6] transition-colors cursor-pointer"
                  >
                    <span>Book leak inspection</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>

              <Reveal delayMs={140}>
                <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 card-lift">
                  <span className="font-display text-sm font-bold text-[#0095F6] tabular-nums">
                    03
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#111827] mt-1.5 mb-2">
                    Water Treatment, Equipment &amp; 24/7 Care
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-4">
                    Scheduled cleaning, water analysis, pump &amp; filter repair, seasonal summerisation, and genuine Pool Joker Chlorine 90 &amp; Algicure supplies.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('quote', 'Water treatment & pool chemicals')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#0095F6] transition-colors cursor-pointer"
                  >
                    <span>Schedule maintenance or chemicals</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Work Gallery */}
      <section className="bg-[#F5F7FA] py-16 md:py-24 border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0095F6] mb-2">
                  Featured Work
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
                  From excavation and rebar to shimmering finished water.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0095F6] text-[#111827] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredWork.map((project, index) => (
              <Reveal
                key={project.id}
                delayMs={index * 60}
                className={index === 0 ? 'md:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => onInspectPhoto(project)}
                  className="group w-full h-full text-left bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-3.5 card-lift flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0095F6]"
                >
                  <div
                    className={`w-full overflow-hidden rounded-xl bg-[#072033] ${
                      index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <MediaImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-4 pb-1 px-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#6B7280] mb-1">
                        {project.category} <span aria-hidden="true">·</span> {project.location}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#111827] group-hover:text-[#0095F6] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-[#6B7280]">{project.scope}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pool Chemicals & Water Treatment Spotlight */}
      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#0095F6] mb-2">
                Water Treatment &amp; Supply
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight mb-4">
                Genuine pool chemicals for crystal-clear water.
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-6">
                Whether you manage a hotel pool, apartment complex, or family residence, our Salaama Rd supply desk stocks tested treatment chemicals alongside professional water analysis and dosing guidance.
              </p>
              <ul className="space-y-2.5 text-sm text-[#4B5563] mb-8">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-[#111827]">Pool Joker Chlorine 90:</strong> High-strength granular sanitizer for continuous viral, bacterial, and algae control.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-[#111827]">Pool Joker Algicure:</strong> Concentrated 5L copper-sulphate algicide formulated to eliminate black and green algae.
                  </span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() =>
                  onNavigate('quote', 'Pool Joker Algicure & Chlorine 90 order')
                }
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors cursor-pointer"
              >
                Order Pool Chemicals
              </button>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Reveal delayMs={60}>
                <div className="bg-[#F5F7FA] border border-[#E5E7EB] rounded-2xl p-5 card-lift">
                  <div className="bg-[#FFFFFF] rounded-xl border border-[#E5E7EB] aspect-square overflow-hidden p-4 flex items-center justify-center mb-4">
                    <MediaImage
                      src="/assets/aistudio/image_9d9acd6c.png"
                      alt="Pool Joker Chlorine 90 bucket"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs font-semibold text-[#0095F6] mb-1">
                    Sanitizer
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    Pool Joker Chlorine 90
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-1">
                    Long-lasting stabilized chlorination for crystal-clear daily water balance.
                  </p>
                </div>
              </Reveal>

              <Reveal delayMs={120}>
                <div className="bg-[#F5F7FA] border border-[#E5E7EB] rounded-2xl p-5 card-lift">
                  <div className="bg-[#FFFFFF] rounded-xl border border-[#E5E7EB] aspect-square overflow-hidden p-4 flex items-center justify-center mb-4">
                    <MediaImage
                      src="/assets/aistudio/image_7432b5ae.png"
                      alt="Pool Joker Algicure 5 litre container"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs font-semibold text-[#0095F6] mb-1">
                    Algicide Treatment
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    Pool Joker Algicure
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-1">
                    Targeted treatment for stubborn green and black algae recovery.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Verified Google Client Reviews */}
      <section className="bg-[#F5F7FA] py-16 md:py-24 border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0095F6] mb-2">
                  Client Proof · <span className="tabular-nums">5.0</span> from{' '}
                  <span className="tabular-nums">9</span> Reviews
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight">
                  Trusted by homeowners, chefs, and property developers across Uganda.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#0095F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read all reviews &amp; story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlightedReviews.map((review, index) => (
              <Reveal key={review.id} delayMs={index * 60}>
                <article className="h-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 text-[#FACC15] fill-[#FACC15]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#6B7280]">{review.timeframe}</span>
                    </div>
                    <p className="text-[#111827] leading-relaxed text-sm sm:text-base mb-5">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <p className="font-display font-bold text-[#111827]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      {review.badge ? `${review.badge} · ` : ''}
                      {review.servicesUsed}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Band */}
      <section className="bg-[#FFFFFF] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#072033] rounded-2xl p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#0095F6] mb-2">
                  Start Your Project
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                  Ready to build, renovate, or balance your pool?
                </h2>
                <p className="text-white/80 leading-relaxed">
                  Send your location and project notes directly to our Kampala team on WhatsApp or call us anytime—we operate 24 hours a day.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request a Quote
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
