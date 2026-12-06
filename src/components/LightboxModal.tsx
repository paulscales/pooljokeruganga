import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { PortfolioItem } from '../data/poolJokerData';
import { MediaImage } from './MediaImage';

interface LightboxModalProps {
  item: PortfolioItem | null;
  items: PortfolioItem[];
  onClose: () => void;
  onSelect: (item: PortfolioItem) => void;
  onRequestQuote: (serviceHint: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  onClose,
  onSelect,
  onRequestQuote,
}) => {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = items.findIndex((i) => i.id === item.id);
        if (idx >= 0 && items.length > 1) {
          onSelect(items[(idx + 1) % items.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = items.findIndex((i) => i.id === item.id);
        if (idx >= 0 && items.length > 1) {
          onSelect(items[(idx - 1 + items.length) % items.length]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [item, items, onClose, onSelect]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);
  const prevItem =
    items.length > 1
      ? items[(currentIndex - 1 + items.length) % items.length]
      : null;
  const nextItem =
    items.length > 1 ? items[(currentIndex + 1) % items.length] : null;

  const mapCategoryToService = (category: PortfolioItem['category']): string => {
    switch (category) {
      case 'Custom Design':
        return 'Custom swimming pool design';
      case 'Construction & Tiling':
        return 'Swimming pool construction';
      case 'Structural & Waterproofing':
        return 'Swimming pool crack repair';
      case 'Cleaning & Maintenance':
        return 'Swimming pool cleaning';
      case 'Pool Chemicals':
        return 'Pool Joker Algicure & Chlorine 90 order';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#072033]/88 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-lg bg-[#072033]/85 hover:bg-[#072033] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FACC15]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Image frame */}
        <div className="lg:col-span-8 bg-[#072033] relative flex items-center justify-center min-h-[260px] sm:min-h-[380px] lg:min-h-[520px]">
          <MediaImage
            src={item.image}
            alt={item.title}
            loading="eager"
            className="w-full h-full max-h-[60vh] lg:max-h-[82vh] object-contain"
          />

          {prevItem && (
            <button
              type="button"
              onClick={() => onSelect(prevItem)}
              aria-label="Previous project photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#072033]/80 hover:bg-[#072033] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          )}

          {nextItem && (
            <button
              type="button"
              onClick={() => onSelect(nextItem)}
              aria-label="Next project photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#072033]/80 hover:bg-[#072033] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Details panel */}
        <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between bg-[#FFFFFF] overflow-y-auto">
          <div>
            <p className="text-xs font-semibold text-[#0095F6] tracking-wide mb-2">
              {item.category}
            </p>
            <h3 className="font-display text-2xl font-bold text-[#111827] leading-snug mb-3">
              {item.title}
            </h3>
            <p className="text-xs text-[#6B7280] mb-4">
              {item.location} <span aria-hidden="true">·</span> {item.scope}
            </p>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-[#6B7280] tabular-nums">
              <span>
                Photo {currentIndex + 1} of {items.length}
              </span>
              <span>ESC to close</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(mapCategoryToService(item.category));
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors cursor-pointer"
            >
              <span>Request Similar Quote</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
