import React from 'react';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { MediaImage } from '../components/MediaImage';
import {
  ALL_SERVICE_OPTIONS,
  COMPANY_INFO,
  PageRoute,
  SERVICE_PILLARS,
} from '../data/poolJokerData';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, preselectedService?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* 1. Full-Bleed Hero */}
      <PageHero
        eyebrow="Complete Aquatic Services"
        title="Engineering, construction, waterproofing, chemicals & 24-hour care."
        subtitle="Every discipline required to design, build, repair, equip, and maintain residential and commercial swimming pools across Kampala and East Africa."
        image="/assets/aistudio/image_b47a9ca5.png"
        imageAlt="Pool Joker Uganda tiling team laying ceramic tiles and natural stone coping"
        primaryAction={{
          label: 'Request Service Quote',
          onClick: () => onNavigate('quote'),
        }}
        secondaryAction={{
          label: 'View Completed & Active Sites',
          onClick: () => onNavigate('portfolio'),
        }}
        compact
      />

      {/* 2. Alternating Editorial Service Pillars */}
      <div>
        {SERVICE_PILLARS.map((pillar, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={pillar.id}
              className={`py-16 md:py-20 border-b border-[#E5E7EB] ${
                isEven ? 'bg-[#FFFFFF]' : 'bg-[#F5F7FA]'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                    {/* Image Column */}
                    <div
                      className={`lg:col-span-6 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#072033]">
                        <MediaImage
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Text & Scope Column */}
                    <div
                      className={`lg:col-span-6 flex flex-col justify-center ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#0095F6] mb-2 tabular-nums">
                        {pillar.number}. {pillar.subtitle}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight mb-4">
                        {pillar.title}
                      </h2>
                      <p className="text-[#4B5563] leading-relaxed mb-6">
                        {pillar.description}
                      </p>

                      <div className="mb-7">
                        <p className="text-xs font-semibold text-[#6B7280] tracking-wide mb-3">
                          Included Capabilities
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                          {pillar.includedServices.map((srv) => (
                            <li
                              key={srv}
                              className="flex items-start gap-2 text-sm text-[#111827]"
                            >
                              <Check
                                className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{srv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate('quote', pillar.primaryServiceOption)
                          }
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Quote This Service</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. Full Directory of All Offered Services */}
      <section className="bg-[#FFFFFF] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-[#0095F6] mb-2">
                Full Service Index
              </p>
              <h2 className="font-display text-3xl font-bold text-[#111827] tracking-tight mb-3">
                Select any service to start an instant quote.
              </h2>
              <p className="text-[#4B5563] leading-relaxed">
                Click any item below to jump straight to our WhatsApp quote builder with that service pre-selected.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {ALL_SERVICE_OPTIONS.map((service) => (
                <button
                  key={service}
                  type="button"
                  onClick={() => onNavigate('quote', service)}
                  className="group text-left bg-[#F5F7FA] hover:bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0095F6] rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer"
                >
                  <span className="text-sm font-medium text-[#111827] group-hover:text-[#0095F6] transition-colors">
                    {service}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#6B7280] group-hover:text-[#0095F6] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div className="mt-12 bg-[#072033] text-white rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl font-bold mb-1">
                  Need urgent leak, pump, or green-pool recovery?
                </h3>
                <p className="text-white/80 text-sm sm:text-base">
                  Our Kampala technical team is available 24 hours a day on{' '}
                  <span className="tabular-nums font-semibold text-white">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                  .
                </p>
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
