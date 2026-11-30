import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { DEFAULT_BIODATA, TEMPLATES } from '../data/templates';
import type { BiodataFormData, TemplateCategory, TemplateId } from '../types/biodata';
import { BiodataSheet } from './BiodataSheet';
import portraitMaroon from '../assets/images/portrait_groom_maroon_1796016683008.jpg';
import portraitBlush from '../assets/images/portrait_groom_sherwani_1796016682807.jpg';
import portraitIvory from '../assets/images/portrait_bride_ivory_1796016684032.jpg';
import portraitTeal from '../assets/images/portrait_groom_teal_1796016683777.jpg';

interface TemplateShowcaseProps {
  templates?: typeof TEMPLATES;
  selectedTemplateId: TemplateId;
  onSelectTemplate: (id: TemplateId) => void;
}

function buildShowcaseSample(templateId: TemplateId, tplList: typeof TEMPLATES): BiodataFormData {
  const tpl = tplList.find((t) => t.id === templateId) ?? tplList[0];
  const base: BiodataFormData = {
    ...DEFAULT_BIODATA,
    templateId: tpl.id,
    emblem: tpl.defaultEmblem,
    invocation: tpl.defaultInvocation,
    documentTitle: tpl.defaultTitle,
    photoShape: tpl.defaultPhotoShape ?? 'square',
    showPhoto: true,
    showFamilySection: true,
    showPartnerExpectations: false,
    showContactSection: true,
    removedFields: ['bloodGroup', 'manglik', 'diet', 'hobbies', 'languagesKnown', 'college', 'employer', 'workLocation', 'familyWealth', 'nativePlace', 'parentPhone', 'email'],
  };

  if (templateId === 'blush-floral') {
    return {
      ...base,
      photoDataUrl: portraitBlush,
      fullName: 'Rahul Laxmikant Sharma',
      dob: '14 Apr 2001',
      birthTime: '09:15 AM',
      birthPlace: 'Kalyani, Nadia, WB',
      rashiGothra: 'Dhanu / Bhardwaj',
      height: '5 ft 6 in',
      complexion: 'Fair',
      religionCaste: 'Hindu / Rajput',
      education: 'BBA.LLB (Hons)',
      occupation: 'Corporate Lawyer',
      annualIncome: '₹ 24 LPA',
      fatherName: 'Suresh Sharma (Govt. Officer)',
      motherName: 'Sunita Sharma (Teacher)',
      siblings: '1 Brother, 1 Sister',
      contactPhone: '+91 98765 43210',
      address: 'Gangakhed, Nagpur, MP',
    };
  }

  if (templateId === 'ivory-gold-scroll') {
    return {
      ...base,
      photoDataUrl: portraitIvory,
      fullName: 'Aditi Anil Rao',
      dob: '03 October 1996',
      birthTime: '09:53 AM',
      birthPlace: 'Mumbai, Maharashtra',
      rashiGothra: 'Vrishabh / Kashyap',
      height: '5 ft 3 in',
      complexion: 'Fair',
      religionCaste: 'Hindu / Maratha',
      education: 'B. Pharmacy',
      occupation: 'Astra Pharma, Mumbai',
      annualIncome: '₹ 16 LPA',
      fatherName: 'Anil Keshav Rao (Business)',
      motherName: 'Vidhya Anil Rao (Homemaker)',
      siblings: '1 Sister, 1 Brother (Married)',
      contactPhone: '+91 98765 48521',
      address: 'Sai Colony, Mumbai',
    };
  }

  if (templateId === 'midnight-teal-mandala') {
    return {
      ...base,
      photoDataUrl: portraitTeal,
      fullName: 'Krishna Singhania',
      dob: 'April 3, 1995',
      birthTime: '10:10 AM',
      birthPlace: 'Ahmedabad, Gujarat',
      rashiGothra: 'Patel / Kashyap',
      height: '5 ft 11 in',
      complexion: 'Very Fair',
      religionCaste: 'Hindu / Patel',
      education: 'MBA, IIM Ahmedabad',
      occupation: 'Diamond Merchant',
      annualIncome: '75 Lacs',
      fatherName: 'Devdutt Singhania (Businessman)',
      motherName: 'Devki Singhania (Homemaker)',
      siblings: '1 Younger Sister',
      contactPhone: '+91 98765 00001',
      address: 'Ahmedabad, Gujarat',
    };
  }

  // Royal Maroon Gold + fallback for custom templates
  return {
    ...base,
    photoDataUrl: portraitMaroon,
    fullName: 'Krishna Singhania',
    dob: 'April 3, 1995',
    birthTime: '10:10 AM',
    birthPlace: 'Ahmedabad, Gujarat',
    rashiGothra: 'Patel / Kashyap',
    height: '5 ft 11 in',
    complexion: 'Very Fair',
    religionCaste: 'Hindu / Patel',
    education: 'MBA, IIM Ahmedabad',
    occupation: 'Diamond Merchant',
    annualIncome: '75 Lacs',
    fatherName: 'Devdutt Singhania (Businessman)',
    motherName: 'Devki Singhania (Homemaker)',
    siblings: '1 Younger Sister',
    contactPhone: '+91 98765 00001',
    address: 'Ahmedabad, Gujarat',
  };
}

export const TemplateShowcase: React.FC<TemplateShowcaseProps> = ({
  templates = TEMPLATES,
  selectedTemplateId,
  onSelectTemplate,
}) => {
  const [filter, setFilter] = useState<TemplateCategory>('all');

  const visibleTemplates =
    filter === 'all' ? templates : templates.filter((t) => t.category === filter);

  const filterButtons: Array<{ id: TemplateCategory; label: string }> = [
    { id: 'all', label: 'All Themes' },
    { id: 'traditional', label: 'Traditional' },
    { id: 'royal', label: 'Royal' },
    { id: 'modern', label: 'Elegant Ivory' },
  ];

  return (
    <section id="templates" className="py-20 bg-white relative">
      <div className="absolute inset-0 traditional-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#AA7C11]">
            Step 1 · Signature Collection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-[#0D0D0D]">
            Choose Your Biodata Design
          </h2>
          <p className="text-[#262626]/75 mt-3 text-sm sm:text-base">
            Select any of our 4 curated designs below — the live preview and A4 export adapt instantly to match your chosen theme.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0D0D0D] text-[#D4AF37] border border-[#D4AF37]'
                    : 'bg-[#F7F3E9] text-[#262626] border border-[#D4AF37]/25 hover:border-[#D4AF37]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* 4-Template Grid with Full Sample Biodata + Portrait Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {visibleTemplates.map((tpl) => {
            const isSelected = selectedTemplateId === tpl.id;
            const isDark = Boolean(tpl.isDarkTheme);
            const sampleData = buildShowcaseSample(tpl.id, templates);

            return (
              <div
                key={tpl.id}
                className={`group bg-[#FDFBF7] rounded-2xl border transition-all duration-200 flex flex-col overflow-hidden ${
                  isSelected
                    ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40 shadow-lg'
                    : 'border-[#D4AF37]/25 hover:border-[#D4AF37] shadow-sm hover:shadow-md'
                }`}
              >
                {/* Full Scaled Live Biodata Example with Portrait Photo */}
                <div
                  className="p-4 flex items-center justify-center relative"
                  style={{
                    backgroundColor: isDark ? `${tpl.surfaceTint}18` : `${tpl.primaryColor}0D`,
                  }}
                >
                  <div className="relative w-[235px] h-[346px] rounded-xl overflow-hidden shadow-md transition-transform duration-200 group-hover:scale-[1.02] bg-white">
                    <div
                      className="pointer-events-none select-none origin-top-left w-[560px]"
                      style={{ transform: 'scale(0.42)' }}
                    >
                      <BiodataSheet data={sampleData} templates={templates} />
                    </div>
                  </div>
                </div>

                {/* Card Details & Action */}
                <div className="p-4 bg-white border-t border-[#D4AF37]/15 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-[#0D0D0D]">
                        {tpl.name}
                      </h3>
                      <span
                        className="text-[11px] font-semibold"
                        style={{ color: isDark ? '#AA7C11' : tpl.primaryColor }}
                      >
                        {tpl.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#737373] mt-1 leading-relaxed">
                      {tpl.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectTemplate(tpl.id);
                      const el = document.getElementById('builder');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0D0D0D] text-[#D4AF37]'
                        : 'bg-[#F7F3E9] text-[#0D0D0D] border border-[#D4AF37]/40 hover:bg-[#D4AF37] hover:text-[#0D0D0D]'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                    <span>{isSelected ? 'Selected in Builder' : 'Use This Template'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
