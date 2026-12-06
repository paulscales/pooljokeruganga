import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { MediaImage } from '../components/MediaImage';
import {
  PageRoute,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/poolJokerData';

interface PortfolioPageProps {
  onNavigate: (page: PageRoute, preselectedService?: string) => void;
  onInspectPhoto: (item: PortfolioItem, currentList: PortfolioItem[]) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onNavigate,
  onInspectPhoto,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const getCount = (cat: PortfolioCategory) =>
    cat === 'All'
      ? PORTFOLIO_ITEMS.length
      : PORTFOLIO_ITEMS.filter((i) => i.category === cat).length;

  return (
    <div>
      {/* 1. Full-Bleed Hero */}
      <PageHero
        eyebrow="Project Gallery & Chemical Range"
        title="Real work across Kampala compounds, hillsides & courtyards."
        subtitle="Inspect every stage of our craftsmanship—from steel rebar reinforcement and timber shuttering to finished ceramic tilework and water treatment supplies."
        image="/assets/aistudio/image_1a27167c.png"
        imageAlt="Custom resort courtyard pool with circular spa, shallow lounge chairs, and tropical plants"
        primaryAction={{
          label: 'Request Project Quote',
          onClick: () => onNavigate('quote'),
        }}
        compact
      />

      {/* 2. Category Filter Controls & Gallery Grid */}
      <section className="bg-[#F5F7FA] py-14 md:py-20 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#0095F6] mb-1">
                Filter by Discipline
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
                Click any photo to inspect full details
              </h2>
            </div>

            {/* Interactive filter tabs */}
            <div
              role="tablist"
              aria-label="Filter portfolio projects by category"
              className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#072033] text-white'
                        : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    {category}{' '}
                    <span
                      className={`tabular-nums ml-1 ${
                        active ? 'text-[#FACC15]' : 'text-[#6B7280]'
                      }`}
                    >
                      ({getCount(category)})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photo Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <Reveal
                key={item.id}
                delayMs={Math.min(idx * 45, 250)}
                className={
                  item.wide && selectedCategory === 'All' ? 'md:col-span-2' : ''
                }
              >
                <button
                  type="button"
                  onClick={() => onInspectPhoto(item, filteredItems)}
                  className="group w-full h-full text-left bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-3.5 card-lift flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0095F6]"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-xl ${
                      item.category === 'Pool Chemicals'
                        ? 'bg-[#FFFFFF] border border-[#E5E7EB] aspect-[4/3] p-4'
                        : item.wide && selectedCategory === 'All'
                          ? 'bg-[#072033] aspect-[16/9]'
                          : 'bg-[#072033] aspect-[4/3]'
                    }`}
                  >
                    <MediaImage
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        item.category === 'Pool Chemicals'
                          ? 'object-contain'
                          : 'object-cover'
                      }`}
                    />

                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-[#072033]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="pt-4 pb-1 px-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#6B7280] mb-1">
                        <span className="text-[#0095F6] font-semibold">
                          {item.category}
                        </span>{' '}
                        <span aria-hidden="true">·</span> {item.location}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#111827] group-hover:text-[#0095F6] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#4B5563] line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-3 text-xs text-[#6B7280]">{item.scope}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
