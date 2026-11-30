import React, { useState } from 'react';
import { ChevronDown, Quote, Star } from 'lucide-react';

interface PricingAndFooterProps {
  onOpenExisting: () => void;
  onOpenAdminStudio?: () => void;
}

const TESTIMONIALS = [
  {
    name: 'Rameshbhai & Sunita Patel',
    location: 'Ahmedabad, Gujarat',
    role: 'Parents of Groom',
    quote:
      'We created our son’s Gujarati and English biodata in less than five minutes. The Royal Crimson border and clean A4 print looked like a designer studio card.',
  },
  {
    name: 'Meera Kulkarni',
    location: 'Pune, Maharashtra',
    role: 'Software Engineer',
    quote:
      'Being able to hide fields I did not need and preview everything live before downloading made it effortless. Both my parents loved the Marathi headings.',
  },
  {
    name: 'Mahendra Singh Rathore',
    location: 'Jaipur, Rajasthan',
    role: 'Father of Bride',
    quote:
      'We needed to update job location twice after a transfer—loading the existing biodata with our Pass Code saved us from typing everything from scratch.',
  },
  {
    name: 'Dr. Kavita Shah',
    location: 'Mumbai, Maharashtra',
    role: 'Medical Resident',
    quote:
      'The WhatsApp PNG export stays sharp on every phone without blurred fonts, and the Golden Grace template felt dignified and modern for our family.',
  },
];

const FAQS = [
  {
    q: 'Is the downloaded PDF formatted cleanly for A4 printouts and WhatsApp sharing?',
    a: 'Yes. All templates render to a crisp high-resolution A4 PDF and a ready-to-share PNG image, with balanced margins and clean regional script typography.',
  },
  {
    q: 'Can I preview my complete biodata before downloading?',
    a: 'Yes. You can customize templates, colors, emblems, photo framing, inspect the complete biodata live, and open the full confirmation preview modal before downloading your A4 PDF or PNG.',
  },
  {
    q: 'Can I edit an existing biodata later if my job, income, or photo changes?',
    a: 'Yes. Every downloaded biodata receives a unique Pass Code. You can load an existing biodata anytime via My Biodatas to update details and re-download.',
  },
  {
    q: 'Can I create a biodata in Hindi, Gujarati, Marathi, or English?',
    a: 'Yes. Choose your preferred section heading language in Step 1 of the builder, and enter or paste Unicode text in Hindi, Gujarati, Marathi, or English.',
  },
];

export const PricingAndFooter: React.FC<PricingAndFooterProps> = ({
  onOpenExisting,
  onOpenAdminStudio,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#AA7C11]">
              Simple 4-Step Flow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#0D0D0D]">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                title: 'Choose Template',
                desc: 'Pick from curated royal, traditional, or minimalist Indian matrimonial designs and customize colors & emblems.',
                color: '#800020',
              },
              {
                num: '02',
                title: 'Fill Details',
                desc: 'Enter personal, horoscope, education, career, family, partner expectations, and contact details—or remove unwanted rows.',
                color: '#AA7C11',
              },
              {
                num: '03',
                title: 'Complete Preview',
                desc: 'Inspect your full biodata from top to bottom including photo framing, career, family, and contact sections.',
                color: '#0A1931',
              },
              {
                num: '04',
                title: 'Instant Download',
                desc: 'Download your clean, high-resolution A4 PDF and WhatsApp-ready PNG immediately after reviewing the preview.',
                color: '#0F5132',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-[#FDFBF7] border border-[#D4AF37]/20 space-y-3"
              >
                <span
                  className="font-display text-2xl font-bold tabular-nums"
                  style={{ color: step.color }}
                >
                  {step.num}.
                </span>
                <h3 className="font-display font-bold text-lg text-[#0D0D0D]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#525252] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAMILY TESTIMONIALS (No Prices Shown) */}
      <section id="testimonials" className="py-20 bg-[#FDFBF7] border-t border-[#EBE3D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#AA7C11]">
              Trusted by Indian Families
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#0D0D0D]">
              Stories & Reviews
            </h2>
            <p className="text-sm text-[#525252] mt-2">
              Hear from parents, brides, and grooms across India who prepared their wedding biodata with Vivah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-[#D4AF37]/25 shadow-xs flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#D4AF37]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]"
                        />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#D4AF37]/60" />
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#262626] leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EBE3D5]">
                  <p className="font-display text-sm font-bold text-[#0D0D0D]">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#737373]">
                    {item.role} · {item.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faqs" className="py-20 bg-[#F7F3E9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#AA7C11]">
              Quick Answers
            </p>
            <h2 className="font-display text-3xl font-bold mt-2 text-[#0D0D0D]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#D4AF37]/25 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#0D0D0D]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#AA7C11] shrink-0 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-[#525252] leading-relaxed border-t border-[#EBE3D5] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER (No Pricing Link) */}
      <footer className="bg-[#0D0D0D] text-white py-12 border-t border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-white text-[#0D0D0D] border border-[#D4AF37] flex items-center justify-center text-sm font-semibold">
              ॐ
            </span>
            <div>
              <p className="font-display text-lg font-bold tracking-wider">
                VIVAH<span className="text-[#D4AF37]">.</span>
              </p>
              <p className="text-xs text-[#A3A3A3]">
                Premium Indian Marriage Biodata Builder
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#A3A3A3]">
            <a href="#templates" className="hover:text-[#D4AF37] transition-colors">
              Templates
            </a>
            <a href="#builder" className="hover:text-[#D4AF37] transition-colors">
              Live Builder
            </a>
            <a href="#testimonials" className="hover:text-[#D4AF37] transition-colors">
              Testimonials
            </a>
            <button
              type="button"
              onClick={onOpenExisting}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              My Biodatas
            </button>
            <a href="#faqs" className="hover:text-[#D4AF37] transition-colors">
              FAQs
            </a>
            {onOpenAdminStudio && (
              <button
                type="button"
                onClick={onOpenAdminStudio}
                className="hover:text-[#D4AF37] transition-colors cursor-pointer text-[#737373]"
              >
                Template Studio
              </button>
            )}
          </div>

          <p className="text-xs text-[#A3A3A3] select-none">
            &copy; 2026 Vivah Matrimonial. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};
