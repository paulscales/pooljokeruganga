import React from 'react';
import { MapPin, Phone, Clock, Star, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS, PageRoute } from '../data/poolJokerData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const quickWhatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Pool Joker Uganda Limited, I would like to inquire about your swimming pool services.'
  )}`;

  return (
    <footer className="bg-[#072033] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand summary */}
          <div className="lg:col-span-1">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-bold tracking-tight text-white hover:text-[#FACC15] transition-colors cursor-pointer text-left"
            >
              {COMPANY_INFO.name}
            </button>
            <p className="mt-3 text-sm text-white/75 leading-relaxed max-w-xs">
              {COMPANY_INFO.tagline} Structural swimming pool construction, hydraulic design, repairs, chemicals, and equipment care.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-white/90 tabular-nums">
              <Star className="w-4 h-4 text-[#FACC15] fill-[#FACC15]" aria-hidden="true" />
              <span className="font-semibold">{COMPANY_INFO.rating}</span>
              <span className="text-white/50" aria-hidden="true">·</span>
              <span className="text-white/75">{COMPANY_INFO.reviewCount} Google Reviews</span>
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-wide text-[#0095F6] mb-4">
              Pages
            </h2>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-white/80 hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-wide text-[#0095F6] mb-4">
              Contact &amp; Hours
            </h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FACC15] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums font-medium"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Direct (<span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0095F6] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>

          {/* Location & Service Area */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-wide text-[#0095F6] mb-4">
              Location &amp; Coverage
            </h2>
            <div className="flex items-start gap-2.5 text-sm text-white/80 mb-4">
              <MapPin className="w-4 h-4 text-[#FACC15] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-white">{COMPANY_INFO.address}</p>
                <p className="mt-1 text-white/70 leading-relaxed">
                  Serving {COMPANY_INFO.serviceArea}.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Request a Site Quote
            </button>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            {COMPANY_INFO.category} · {COMPANY_INFO.address} ·{' '}
            <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
