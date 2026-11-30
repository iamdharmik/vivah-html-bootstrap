import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenExisting: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenExisting }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 w-full z-40 border-b border-[#D4AF37]/20 glass-premium">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="font-display text-2xl font-bold tracking-wider text-[#0D0D0D] whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-full bg-[#0D0D0D] border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center text-sm font-semibold">
            ॐ
          </span>
          <span>
            VIVAH<span className="text-[#D4AF37]">.</span>
          </span>
        </a>

        {/* Zone 2: 4 Single-line Nav Links (No Pricing link) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#262626]">
          <a
            href="#templates"
            className="hover:text-[#AA7C11] transition-colors whitespace-nowrap shrink-0"
          >
            Templates
          </a>
          <a
            href="#builder"
            className="hover:text-[#AA7C11] transition-colors whitespace-nowrap shrink-0"
          >
            Builder
          </a>
          <button
            type="button"
            onClick={onOpenExisting}
            className="hover:text-[#AA7C11] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            My Biodatas
          </button>
          <a
            href="#faqs"
            className="hover:text-[#AA7C11] transition-colors whitespace-nowrap shrink-0"
          >
            FAQs
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#builder"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] bg-gradient-to-r from-[#D4AF37] via-[#F9F1C7] to-[#AA7C11] border border-[#D4AF37]/60 shadow-sm hover:brightness-95 transition-all whitespace-nowrap shrink-0"
          >
            Create Biodata
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#0D0D0D] hover:bg-[#EBE3D5]/50 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D4AF37]/20 bg-[#FDFBF7] px-4 py-4 space-y-2">
          <a
            href="#templates"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#0D0D0D] hover:bg-[#F7F3E9]"
          >
            Templates
          </a>
          <a
            href="#builder"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#0D0D0D] hover:bg-[#F7F3E9]"
          >
            Builder
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenExisting();
            }}
            className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium text-[#0D0D0D] hover:bg-[#F7F3E9] cursor-pointer"
          >
            My Biodatas
          </button>
          <a
            href="#faqs"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#0D0D0D] hover:bg-[#F7F3E9]"
          >
            FAQs
          </a>
          <a
            href="#builder"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-3 mt-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#0D0D0D] bg-gradient-to-r from-[#D4AF37] to-[#AA7C11]"
          >
            Create Biodata
          </a>
        </div>
      )}
    </header>
  );
};
