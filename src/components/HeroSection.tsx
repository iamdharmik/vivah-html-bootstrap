import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onOpenExisting: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenExisting }) => {
  return (
    <section className="relative overflow-hidden py-14 lg:py-20 bg-[#FDFBF7]">
      {/* Subtle Ambient Glows from Vivah Theme */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#800020]/10 blur-[120px]" />
        <div className="absolute top-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-[#D4AF37]/15 blur-[130px]" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[#0A1931]/10 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wider text-[#800020] uppercase">
              Auspicious Indian Matrimonial Profiles · A4 Print Ready
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D0D0D] leading-[1.12] [text-wrap:balance]">
              Create Beautiful{' '}
              <span className="gold-text-gradient font-normal italic">Marriage Biodata</span>{' '}
              in Minutes
            </h1>

            <p className="text-[#262626]/80 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Choose a royal template, customize colors, emblems, and photo framing, enter personal, career, family, and partner expectation details, review your complete live preview, and export an A4 print-ready PDF or WhatsApp image.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <a
                href="#builder"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider text-[#0D0D0D] bg-gradient-to-r from-[#D4AF37] via-[#F9F1C7] to-[#AA7C11] border border-[#D4AF37]/60 shadow-md hover:brightness-95 transition-all text-center whitespace-nowrap"
              >
                Create Biodata Now
              </a>
              <a
                href="#templates"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider text-[#AA7C11] border border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all text-center flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>View Templates</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenExisting}
                className="w-full sm:w-auto px-5 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#0A1931] border border-[#0A1931]/20 hover:bg-[#0A1931]/5 transition-all whitespace-nowrap cursor-pointer"
              >
                Edit Existing Biodata
              </button>
            </div>

            {/* Clean Metadata Row (No Pricing Displayed) */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#D4AF37]/20 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0D0D0D] tabular-nums">
                  25,000+
                </div>
                <div className="text-xs text-[#737373] font-medium">Biodatas Created</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0D0D0D] tabular-nums">
                  4 Themes
                </div>
                <div className="text-xs text-[#737373] font-medium">Custom Color & Photo</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0D0D0D] tabular-nums">
                  4 Languages
                </div>
                <div className="text-xs text-[#737373] font-medium">A4 PDF & WhatsApp PNG</div>
              </div>
            </div>
          </div>

          {/* Right: Miniature Royal Biodata Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-[290px] sm:w-[330px] aspect-[1/1.4] bg-white rounded-2xl shadow-2xl border-4 border-[#e9d288] p-5 z-10 overflow-hidden">
              <div className="text-center border-b border-[#D4AF37] pb-3 mb-4">
                <div className="text-[10px] text-[#AA7C11] font-display tracking-widest font-semibold uppercase mb-0.5">
                  || Shree Ganeshaya Namah ||
                </div>
                <h3 className="font-display text-base font-bold text-[#0D0D0D] tracking-wider">
                  BIODATA
                </h3>
              </div>

              <div className="space-y-3 text-[10px]">
                <div className="float-right w-20 h-24 border border-[#AA7C11] rounded p-1 bg-[#FDFBF7] flex flex-col items-center justify-center text-[#AA7C11] ml-2">
                  <Sparkles className="w-4 h-4 mb-1 opacity-60" />
                  <span className="text-[8px] uppercase tracking-tight">Photo Slot</span>
                </div>

                <div>
                  <h4 className="text-[9px] font-bold text-[#AA7C11] tracking-wider uppercase border-b border-[#EBE3D5] pb-0.5 mb-1.5">
                    Personal Details
                  </h4>
                  <div className="grid grid-cols-12 gap-y-1">
                    <span className="col-span-4 text-[#737373]">Full Name</span>
                    <span className="col-span-8 font-semibold text-[#0D0D0D]">
                      : Devendra R. Patel
                    </span>
                    <span className="col-span-4 text-[#737373]">Birth Date</span>
                    <span className="col-span-8">: Oct 14, 1996</span>
                    <span className="col-span-4 text-[#737373]">Birth Time</span>
                    <span className="col-span-8">: 08:35 AM</span>
                    <span className="col-span-4 text-[#737373]">Rashi / Nak.</span>
                    <span className="col-span-8">: Tula / Chitra</span>
                  </div>
                </div>

                <div className="pt-1 clear-both">
                  <h4 className="text-[9px] font-bold text-[#AA7C11] tracking-wider uppercase border-b border-[#EBE3D5] pb-0.5 mb-1.5">
                    Education & Career
                  </h4>
                  <div className="grid grid-cols-12 gap-y-1">
                    <span className="col-span-4 text-[#737373]">Education</span>
                    <span className="col-span-8 font-semibold text-[#0D0D0D]">
                      : B.Tech Computer Science
                    </span>
                    <span className="col-span-4 text-[#737373]">Occupation</span>
                    <span className="col-span-8">: Senior Software Engineer</span>
                    <span className="col-span-4 text-[#737373]">Company</span>
                    <span className="col-span-8">: Tech Corp, Pune</span>
                  </div>
                </div>

                <div className="pt-1">
                  <h4 className="text-[9px] font-bold text-[#AA7C11] tracking-wider uppercase border-b border-[#EBE3D5] pb-0.5 mb-1.5">
                    Family Information
                  </h4>
                  <div className="grid grid-cols-12 gap-y-1">
                    <span className="col-span-4 text-[#737373]">Father</span>
                    <span className="col-span-8">: Rajesh Patel (Industrialist)</span>
                    <span className="col-span-4 text-[#737373]">Mother</span>
                    <span className="col-span-8">: Sunita Patel (Homemaker)</span>
                  </div>
                </div>
              </div>

              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#AA7C11]" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#AA7C11]" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#AA7C11]" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#AA7C11]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
