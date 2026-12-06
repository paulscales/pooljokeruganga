import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Phone,
  Clock,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ALL_SERVICE_OPTIONS, COMPANY_INFO } from '../data/poolJokerData';

interface QuotePageProps {
  preselectedService?: string;
}

export const QuotePage: React.FC<QuotePageProps> = ({ preselectedService }) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [desiredService, setDesiredService] = useState(
    preselectedService && ALL_SERVICE_OPTIONS.includes(preselectedService)
      ? preselectedService
      : ALL_SERVICE_OPTIONS[0]
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; location?: string }>({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const whatsappLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (preselectedService && ALL_SERVICE_OPTIONS.includes(preselectedService)) {
      setDesiredService(preselectedService);
    }
  }, [preselectedService]);

  const formattedMessage = useMemo(() => {
    const cleanName = name.trim() || '[Your Name]';
    const cleanLocation = location.trim() || '[Location / Area]';
    const cleanNotes =
      notes.trim() || 'Please advise on inspection availability and pricing.';

    return [
      'Hello Pool Joker Uganda Limited,',
      '',
      'I would like to request a quote:',
      `• Name: ${cleanName}`,
      `• Location / Area: ${cleanLocation}`,
      `• Desired Service: ${desiredService}`,
      `• Notes: ${cleanNotes}`,
      '',
      'Sent via pooljokeruganda website.',
    ].join('\n');
  }, [name, location, desiredService, notes]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; location?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!location.trim()) {
      nextErrors.location = 'Please enter your location or neighborhood.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    // Trigger direct anchor navigation to WhatsApp in a new tab safely without window.open
    whatsappLinkRef.current?.click();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = formattedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div>
      {/* 1. Full-Bleed Hero */}
      <PageHero
        eyebrow="Direct Estimate · Open 24 Hours"
        title="Request a WhatsApp quote in under a minute."
        subtitle="Fill in four quick details below. Your inquiry is organized automatically into a clear WhatsApp message ready to send straight to our Salaama Rd team."
        image="/assets/aistudio/image_a46236c0.png"
        imageAlt="Crystal-clear swimming pool with stainless steel ladder and filtration service"
        compact
      />

      {/* 2. 4-Field Form + Live WhatsApp Preview */}
      <section className="bg-[#F5F7FA] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Simple 4-Field Form */}
            <Reveal className="lg:col-span-7">
              <div className="h-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 lg:p-10">
                <p className="text-sm font-semibold text-[#0095F6] mb-1.5">
                  Project Details
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mb-2">
                  Tell us what you need
                </h2>
                <p className="text-sm text-[#6B7280] mb-7">
                  No lengthy forms—just your name, area, service, and any helpful site notes.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Field 1: Your Name */}
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="e.g. Samuel Mukasa"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 text-sm sm:text-base text-[#111827] bg-[#FFFFFF] border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095F6]/30 focus:border-[#0095F6] ${
                        errors.name ? 'border-red-600' : 'border-[#E5E7EB]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Field 2: Location / Area */}
                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Location / Area
                    </label>
                    <input
                      id="quote-location"
                      type="text"
                      value={location}
                      onChange={(e) => {
                        setLocation(e.target.value);
                        if (errors.location)
                          setErrors((p) => ({ ...p, location: undefined }));
                      }}
                      placeholder="e.g. Muyenga, Kololo, Ntinda, Entebbe, Jinja"
                      aria-invalid={Boolean(errors.location)}
                      className={`w-full px-4 py-3 text-sm sm:text-base text-[#111827] bg-[#FFFFFF] border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095F6]/30 focus:border-[#0095F6] ${
                        errors.location ? 'border-red-600' : 'border-[#E5E7EB]'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  {/* Field 3: Desired Service */}
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Desired Service
                    </label>
                    <select
                      id="quote-service"
                      value={desiredService}
                      onChange={(e) => setDesiredService(e.target.value)}
                      className="w-full px-4 py-3 text-sm sm:text-base text-[#111827] bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095F6]/30 focus:border-[#0095F6]"
                    >
                      {ALL_SERVICE_OPTIONS.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Field 4: Notes */}
                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Notes
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Pool size, residential or hotel site, crack/water issues, or chemical quantities needed..."
                      className="w-full px-4 py-3 text-sm sm:text-base text-[#111827] bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095F6]/30 focus:border-[#0095F6] resize-y"
                    />
                  </div>

                  {/* Hidden anchor triggered cleanly on valid submit */}
                  <a
                    ref={whatsappLinkRef}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sr-only"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    Open WhatsApp
                  </a>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#FACC15] hover:bg-[#EAB308] text-[#111827] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#F5F7FA] hover:bg-[#E5E7EB]/70 text-[#111827] border border-[#E5E7EB] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#0095F6]" aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#111827] bg-[#FFFFFF] hover:bg-[#F5F7FA] border border-[#E5E7EB] rounded-lg transition-colors whitespace-nowrap tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#0095F6]" aria-hidden="true" />
                      <span>Call {COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  {submitted && (
                    <div
                      role="status"
                      className="mt-4 p-4 rounded-xl bg-[#F5F7FA] border border-[#0095F6]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="text-sm text-[#111827]">
                        <p className="font-semibold">
                          Your quote message is ready for WhatsApp.
                        </p>
                        <p className="text-xs text-[#4B5563] mt-0.5">
                          If WhatsApp did not open automatically, tap the direct link to send now.
                        </p>
                      </div>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#072033] hover:bg-[#0c314d] text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Open WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </Reveal>

            {/* Right Column: Live Formatted WhatsApp Preview */}
            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="h-full flex flex-col gap-6">
                <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl overflow-hidden flex-1 flex flex-col">
                  <div className="bg-[#072033] text-white px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#0095F6]">
                        Live Message Preview
                      </p>
                      <p className="font-display font-bold text-base">
                        WhatsApp ·{' '}
                        <span className="tabular-nums">
                          {COMPANY_INFO.phoneDisplay}
                        </span>
                      </p>
                    </div>
                    <MessageCircle className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
                  </div>

                  <div className="p-6 flex-1 bg-[#F5F7FA] flex flex-col justify-between gap-5">
                    <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-xs">
                      <pre className="whitespace-pre-wrap font-sans text-sm text-[#111827] leading-relaxed">
                        {formattedMessage}
                      </pre>
                    </div>

                    <div className="text-xs text-[#6B7280] space-y-1.5">
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#0095F6] shrink-0" aria-hidden="true" />
                        <span>{COMPANY_INFO.address} · East Africa service area</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#0095F6] shrink-0" aria-hidden="true" />
                        <span>{COMPANY_INFO.hours} response for urgent repairs &amp; quotes</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
