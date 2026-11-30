import React from 'react';
import type { BiodataFormData, EmblemType, TemplateConfig } from '../types/biodata';
import { BIODATA_PLACEHOLDERS, getTemplateById, LANGUAGE_LABELS } from '../data/templates';

interface BiodataSheetProps {
  data: BiodataFormData;
  templates?: TemplateConfig[];
  isProtected?: boolean;
}

function getEmblemSymbol(emblem: EmblemType): string {
  switch (emblem) {
    case 'om':
      return 'ॐ';
    case 'ganesha':
      return 'श्री';
    case 'swastik':
      return '卐';
    case 'floral':
      return '✿';
    default:
      return '';
  }
}

function stripExamplePrefix(text: string): string {
  return text.replace(/^e\.g\.\s*/i, '');
}

interface SheetItem {
  key: string;
  label: string;
  text: string;
  isDemo: boolean;
  bold?: boolean;
}

const ScallopedGoldBand: React.FC<{ color: string; flip?: boolean }> = ({ color, flip }) => (
  <svg
    viewBox="0 0 600 28"
    preserveAspectRatio="none"
    className={`w-full h-5 sm:h-6 pointer-events-none select-none ${flip ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    <defs>
      <pattern
        id={flip ? 'scallop-bot' : 'scallop-top'}
        width="30"
        height="28"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M0,0 L30,0 L30,7 Q15,27 0,7 Z"
          fill="none"
          stroke={color}
          strokeWidth="1.4"
        />
        <path
          d="M4,0 Q15,21 26,0"
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity="0.85"
        />
        <path
          d="M15,4 L19,12 L15,17 L11,12 Z"
          fill={color}
          opacity="0.75"
        />
        <circle cx="15" cy="21" r="1.4" fill={color} />
        <circle cx="0" cy="10" r="1.2" fill={color} />
        <circle cx="30" cy="10" r="1.2" fill={color} />
      </pattern>
    </defs>
    <rect
      x="0"
      y="0"
      width="600"
      height="28"
      fill={`url(#${flip ? 'scallop-bot' : 'scallop-top'})`}
    />
  </svg>
);

const FloralCornerSvg: React.FC<{ color: string; position: 'tl' | 'tr' | 'bl' | 'br' }> = ({
  color,
  position,
}) => {
  const rotate =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';
  const posClass =
    position === 'tl'
      ? 'top-2.5 left-2.5'
      : position === 'tr'
        ? 'top-2.5 right-2.5'
        : position === 'bl'
          ? 'bottom-2.5 left-2.5'
          : 'bottom-2.5 right-2.5';

  return (
    <svg
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute ${posClass} w-12 h-12 ${rotate}`}
      aria-hidden="true"
    >
      <path
        d="M6,56 C6,34 18,16 56,6"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
        opacity="0.75"
      />
      <path
        d="M12,48 C18,32 28,20 48,14"
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        opacity="0.65"
      />
      <circle cx="16" cy="16" r="4" fill="none" stroke={color} strokeWidth="1.3" />
      <circle cx="16" cy="16" r="1.6" fill={color} />
      <path d="M24,10 Q28,6 32,11 Q27,15 24,10 Z" fill={color} opacity="0.7" />
      <path d="M10,24 Q6,28 11,32 Q15,27 10,24 Z" fill={color} opacity="0.7" />
      <path d="M22,22 Q29,19 27,27 Q20,28 22,22 Z" fill={color} opacity="0.6" />
      <circle cx="38" cy="10" r="1.5" fill={color} opacity="0.75" />
      <circle cx="10" cy="38" r="1.5" fill={color} opacity="0.75" />
    </svg>
  );
};

const ScrollCornerSvg: React.FC<{ color: string; position: 'tl' | 'tr' | 'bl' | 'br' }> = ({
  color,
  position,
}) => {
  const rotate =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';
  const posClass =
    position === 'tl'
      ? 'top-3 left-3'
      : position === 'tr'
        ? 'top-3 right-3'
        : position === 'bl'
          ? 'bottom-3 left-3'
          : 'bottom-3 right-3';

  return (
    <svg
      viewBox="0 0 72 72"
      className={`pointer-events-none absolute ${posClass} w-14 h-14 ${rotate}`}
      aria-hidden="true"
    >
      <path
        d="M4,66 L4,14 C4,7 10,4 18,4 L66,4"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
      />
      <path
        d="M12,50 C12,26 24,12 52,12 C59,12 62,18 56,22 C51,25 46,20 49,15"
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        opacity="0.85"
      />
      <path
        d="M22,36 C28,26 36,22 44,24 C47,25 46,30 41,30 C37,30 35,26 38,24"
        fill="none"
        stroke={color}
        strokeWidth="1.1"
        opacity="0.75"
      />
      <path d="M12,32 Q18,28 16,37 Q10,36 12,32 Z" fill={color} opacity="0.55" />
      <path d="M32,12 Q28,18 37,16 Q36,10 32,12 Z" fill={color} opacity="0.55" />
    </svg>
  );
};

const MandalaCornerSvg: React.FC<{ color: string; position: 'tl' | 'tr' | 'bl' | 'br' }> = ({
  color,
  position,
}) => {
  const rotate =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';
  const posClass =
    position === 'tl'
      ? 'top-2.5 left-2.5'
      : position === 'tr'
        ? 'top-2.5 right-2.5'
        : position === 'bl'
          ? 'bottom-2.5 left-2.5'
          : 'bottom-2.5 right-2.5';

  return (
    <svg
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute ${posClass} w-14 h-14 ${rotate}`}
      aria-hidden="true"
    >
      <path d="M4,4 L36,4 A32,32 0 0,1 4,36 Z" fill="none" stroke={color} strokeWidth="1.1" opacity="0.8" />
      <path d="M4,4 L24,4 A20,20 0 0,1 4,24 Z" fill="none" stroke={color} strokeWidth="1" opacity="0.75" />
      <path d="M4,4 Q20,8 26,26 Q8,20 4,4 Z" fill={color} opacity="0.35" />
      <path d="M4,4 Q34,2 40,12 Q24,18 4,4 Z" fill="none" stroke={color} strokeWidth="1" opacity="0.8" />
      <path d="M4,4 Q2,34 12,40 Q18,24 4,4 Z" fill="none" stroke={color} strokeWidth="1" opacity="0.8" />
      <circle cx="14" cy="14" r="2.2" fill={color} />
      <circle cx="28" cy="10" r="1.5" fill={color} />
      <circle cx="10" cy="28" r="1.5" fill={color} />
    </svg>
  );
};

const EdgeMandalaMedallion: React.FC<{ color: string; position: 'top' | 'bottom' }> = ({
  color,
  position,
}) => (
  <svg
    viewBox="0 0 120 42"
    className={`pointer-events-none absolute left-1/2 -translate-x-1/2 w-24 h-8 ${
      position === 'top' ? 'top-1' : 'bottom-1 rotate-180'
    }`}
    aria-hidden="true"
  >
    <path
      d="M10,0 A50,38 0 0,0 110,0 Z"
      fill="#05333C"
      stroke={color}
      strokeWidth="1.4"
    />
    <path
      d="M26,0 A34,26 0 0,0 94,0"
      fill="none"
      stroke={color}
      strokeWidth="1"
      opacity="0.8"
    />
    <path d="M60,2 L66,18 L60,28 L54,18 Z" fill={color} opacity="0.8" />
    <path d="M42,2 L52,15 L44,21 L38,11 Z" fill={color} opacity="0.55" />
    <path d="M78,2 L68,15 L76,21 L82,11 Z" fill={color} opacity="0.55" />
    <circle cx="60" cy="31" r="2" fill={color} />
  </svg>
);

export const BiodataSheet: React.FC<BiodataSheetProps> = ({ data, templates }) => {
  const template = getTemplateById(data.templateId, templates);
  const variant = template.layoutVariant;
  const isDark = Boolean(template.isDarkTheme);
  const removed = new Set(data.removedFields ?? []);
  const primaryColor = data.accentColorOverride || template.primaryColor;
  const borderColor = data.accentColorOverride || template.borderColor;
  const textColor = template.textColor || (isDark ? '#FAF3E0' : '#0D0D0D');
  const labelColor = template.labelColor || (isDark ? '#E5C158' : '#525252');
  const headingCentered = template.headingAlign === 'center';
  const photoCenteredTop = template.photoPosition === 'top-center';
  const labels = LANGUAGE_LABELS[data.language] ?? LANGUAGE_LABELS.en;
  const emblemGlyph = getEmblemSymbol(data.emblem);

  const hasAnyUserInput = Boolean(
    data.fullName.trim() ||
      data.dob.trim() ||
      data.birthTime.trim() ||
      data.birthPlace.trim() ||
      data.rashiGothra.trim() ||
      data.height.trim() ||
      data.education.trim() ||
      data.occupation.trim() ||
      data.fatherName.trim() ||
      data.motherName.trim() ||
      data.contactPhone.trim() ||
      data.address.trim() ||
      data.email.trim() ||
      data.partnerExpectations.trim() ||
      data.customFields.length > 0
  );

  const valOrDemo = (val: string, placeholderText: string) => {
    if (val.trim()) return { text: val, isDemo: false };
    if (!hasAnyUserInput) return { text: stripExamplePrefix(placeholderText), isDemo: true };
    return { text: '', isDemo: false };
  };

  const personalItems: SheetItem[] = [
    { key: 'fullName', label: labels.fullName, ...valOrDemo(data.fullName, BIODATA_PLACEHOLDERS.fullName), bold: true },
    { key: 'dob', label: labels.dob, ...valOrDemo(data.dob, BIODATA_PLACEHOLDERS.dob) },
    { key: 'birthTime', label: labels.birthTime, ...valOrDemo(data.birthTime, BIODATA_PLACEHOLDERS.birthTime) },
    { key: 'birthPlace', label: labels.birthPlace, ...valOrDemo(data.birthPlace, BIODATA_PLACEHOLDERS.birthPlace) },
    { key: 'rashiGothra', label: labels.rashiGothra, ...valOrDemo(data.rashiGothra, BIODATA_PLACEHOLDERS.rashiGothra) },
    { key: 'height', label: labels.height, ...valOrDemo(data.height, BIODATA_PLACEHOLDERS.height) },
    { key: 'complexion', label: labels.complexion, ...valOrDemo(data.complexion, BIODATA_PLACEHOLDERS.complexion) },
    { key: 'bloodGroup', label: labels.bloodGroup, ...valOrDemo(data.bloodGroup, BIODATA_PLACEHOLDERS.bloodGroup) },
    { key: 'manglik', label: labels.manglik, ...valOrDemo(data.manglik, BIODATA_PLACEHOLDERS.manglik) },
    { key: 'diet', label: labels.diet, ...valOrDemo(data.diet, BIODATA_PLACEHOLDERS.diet) },
    { key: 'religionCaste', label: labels.religionCaste, ...valOrDemo(data.religionCaste, BIODATA_PLACEHOLDERS.religionCaste) },
    { key: 'hobbies', label: labels.hobbies, ...valOrDemo(data.hobbies, BIODATA_PLACEHOLDERS.hobbies) },
    { key: 'languagesKnown', label: labels.languagesKnown, ...valOrDemo(data.languagesKnown, BIODATA_PLACEHOLDERS.languagesKnown) },
    ...data.customFields
      .filter((f) => f.section === 'personal')
      .map((f) => ({ key: f.id, label: f.label, text: f.value, isDemo: false })),
  ].filter((item) => !removed.has(item.key) && item.text.trim());

  const careerItems: SheetItem[] = [
    { key: 'education', label: labels.education, ...valOrDemo(data.education, BIODATA_PLACEHOLDERS.education), bold: true },
    { key: 'college', label: labels.college, ...valOrDemo(data.college, BIODATA_PLACEHOLDERS.college) },
    { key: 'occupation', label: labels.occupation, ...valOrDemo(data.occupation, BIODATA_PLACEHOLDERS.occupation) },
    { key: 'employer', label: labels.employer, ...valOrDemo(data.employer, BIODATA_PLACEHOLDERS.employer) },
    { key: 'workLocation', label: labels.workLocation, ...valOrDemo(data.workLocation, BIODATA_PLACEHOLDERS.workLocation) },
    { key: 'annualIncome', label: labels.annualIncome, ...valOrDemo(data.annualIncome, BIODATA_PLACEHOLDERS.annualIncome) },
    ...data.customFields
      .filter((f) => f.section === 'career')
      .map((f) => ({ key: f.id, label: f.label, text: f.value, isDemo: false })),
  ].filter((item) => !removed.has(item.key) && item.text.trim());

  const familyItems: SheetItem[] = data.showFamilySection
    ? [
        { key: 'fatherName', label: labels.fatherName, ...valOrDemo(data.fatherName, BIODATA_PLACEHOLDERS.fatherName) },
        { key: 'motherName', label: labels.motherName, ...valOrDemo(data.motherName, BIODATA_PLACEHOLDERS.motherName) },
        { key: 'siblings', label: labels.siblings, ...valOrDemo(data.siblings, BIODATA_PLACEHOLDERS.siblings) },
        { key: 'familyWealth', label: labels.familyWealth, ...valOrDemo(data.familyWealth, BIODATA_PLACEHOLDERS.familyWealth) },
        { key: 'nativePlace', label: labels.nativePlace, ...valOrDemo(data.nativePlace, BIODATA_PLACEHOLDERS.nativePlace) },
        ...data.customFields
          .filter((f) => f.section === 'family')
          .map((f) => ({ key: f.id, label: f.label, text: f.value, isDemo: false })),
      ].filter((item) => !removed.has(item.key) && item.text.trim())
    : [];

  const contactItems: SheetItem[] = data.showContactSection
    ? [
        { key: 'contactPhone', label: labels.contactPhone, ...valOrDemo(data.contactPhone, BIODATA_PLACEHOLDERS.contactPhone) },
        { key: 'parentPhone', label: labels.parentPhone, ...valOrDemo(data.parentPhone, BIODATA_PLACEHOLDERS.parentPhone) },
        { key: 'address', label: labels.address, ...valOrDemo(data.address, BIODATA_PLACEHOLDERS.address) },
        { key: 'email', label: labels.email, ...valOrDemo(data.email, BIODATA_PLACEHOLDERS.email) },
        ...data.customFields
          .filter((f) => f.section === 'contact')
          .map((f) => ({ key: f.id, label: f.label, text: f.value, isDemo: false })),
      ].filter((item) => !removed.has(item.key) && item.text.trim())
    : [];

  const expectationsDisplay = data.partnerExpectations.trim()
    ? { text: data.partnerExpectations, isDemo: false }
    : !hasAnyUserInput
      ? { text: stripExamplePrefix(BIODATA_PLACEHOLDERS.partnerExpectations), isDemo: true }
      : { text: '', isDemo: false };

  const photoFrameClasses =
    data.photoShape === 'circle'
      ? 'w-24 h-24 rounded-full'
      : data.photoShape === 'square'
        ? 'w-20 h-24 sm:w-24 sm:h-28 rounded-none'
        : 'w-20 h-24 sm:w-24 sm:h-28 rounded-lg';

  const sheetBackgroundStyle: React.CSSProperties =
    variant === 'royal-maroon-gold'
      ? { background: 'radial-gradient(circle at 50% 42%, #5C0A10 0%, #48050A 65%, #370206 100%)' }
      : variant === 'midnight-teal-mandala'
        ? { background: 'radial-gradient(circle at 50% 42%, #084854 0%, #05333C 65%, #032229 100%)' }
        : { backgroundColor: template.surfaceTint };

  const renderSectionHeading = (title: string) => {
    if (variant === 'royal-maroon-gold') {
      return (
        <h4
          className={`text-[12px] sm:text-[13px] font-bold tracking-wide mb-1.5 ${
            data.fontStyle === 'serif' ? 'font-display' : 'font-sans'
          }`}
          style={{ color: primaryColor }}
        >
          {title}
        </h4>
      );
    }

    if (variant === 'midnight-teal-mandala') {
      return (
        <h4
          className={`text-[12px] sm:text-[13px] font-bold tracking-wide text-center mb-1.5 ${
            data.fontStyle === 'serif' ? 'font-display' : 'font-sans'
          }`}
          style={{ color: primaryColor }}
        >
          {title}
        </h4>
      );
    }

    if (variant === 'ivory-gold-scroll') {
      return (
        <h4
          className={`text-[11px] font-bold uppercase tracking-wider text-center mb-1.5 ${
            data.fontStyle === 'serif' ? 'font-display' : 'font-sans'
          }`}
          style={{ color: primaryColor }}
        >
          {title}
        </h4>
      );
    }

    return (
      <div className="mb-1.5">
        <h4
          className={`text-[11px] font-bold tracking-wide pb-0.5 inline-block border-b ${
            data.fontStyle === 'serif' ? 'font-display' : 'font-sans'
          }`}
          style={{
            color: primaryColor,
            borderColor: `${primaryColor}55`,
          }}
        >
          {title}
        </h4>
      </div>
    );
  };

  const renderPhotoBox = (centered: boolean) => (
    <div
      className={`${
        centered ? 'mx-auto mb-3.5' : 'float-right ml-3 mb-2'
      } border-2 overflow-hidden flex items-center justify-center shrink-0 ${photoFrameClasses}`}
      style={{
        borderColor:
          variant === 'royal-maroon-gold' ? 'rgba(255,255,255,0.75)' : template.secondaryColor,
        backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#FDFBF7',
      }}
    >
      {data.photoDataUrl ? (
        <img
          src={data.photoDataUrl}
          alt="Applicant portrait"
          draggable={false}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="text-center px-1"
          style={{ color: isDark ? 'rgba(255,255,255,0.65)' : '#737373' }}
        >
          <div
            className="w-6 h-6 mx-auto mb-1 rounded-full"
            style={{
              backgroundColor: isDark ? 'rgba(255,255,255,0.18)' : '#EBE3D5',
            }}
          />
          <span className="text-[8px] uppercase tracking-wide font-medium block">Photo</span>
        </div>
      )}
    </div>
  );

  const renderRows = (rows: SheetItem[], narrow = false) => (
    <div className={`space-y-0.5 ${photoCenteredTop ? 'max-w-[400px] mx-auto' : ''}`}>
      {rows.map((item) => (
        <div key={item.key} className="grid grid-cols-12 gap-x-1.5 items-baseline">
          <span
            className={`${narrow ? 'col-span-5' : 'col-span-4'} truncate ${
              isDark ? 'font-semibold' : 'font-medium'
            }`}
            style={{ color: labelColor }}
          >
            {item.label}
          </span>
          <span
            className={`${narrow ? 'col-span-7' : 'col-span-8'} break-words ${
              item.isDemo
                ? 'italic font-normal opacity-75'
                : item.bold
                  ? 'font-bold'
                  : 'font-normal'
            }`}
            style={{ color: textColor }}
          >
            {variant === 'ivory-gold-scroll' ? `: ${item.text}` : item.text}
          </span>
        </div>
      ))}
    </div>
  );

  const hasHeaderContent = Boolean(emblemGlyph || data.invocation.trim() || data.documentTitle.trim());

  return (
    <div
      className="relative w-full max-w-[560px] min-h-[760px] rounded-xl shadow-xl overflow-hidden transition-all duration-200 flex flex-col"
      style={{
        ...sheetBackgroundStyle,
        borderWidth:
          variant === 'royal-maroon-gold' || variant === 'midnight-teal-mandala'
            ? '2px'
            : variant === 'ivory-gold-scroll'
              ? '4px'
              : template.borderStyle === 'none'
                ? '1px'
                : '3px',
        borderStyle: 'solid',
        borderColor:
          variant === 'royal-maroon-gold'
            ? '#340205'
            : variant === 'midnight-teal-mandala'
              ? '#032229'
              : template.borderStyle === 'none'
                ? '#EBE3D5'
                : borderColor,
      }}
    >
      {/* Top Scalloped Gold Band for Royal Maroon Gold */}
      {variant === 'royal-maroon-gold' && <ScallopedGoldBand color={primaryColor} />}

      <div
        className={`relative flex-1 w-full flex flex-col justify-between ${
          variant === 'royal-maroon-gold'
            ? 'px-6 sm:px-8 py-3'
            : variant === 'midnight-teal-mandala'
              ? 'px-7 sm:px-9 pt-10 pb-8'
              : 'p-6 sm:p-8'
        }`}
      >
        {/* Uploaded Ready-Made Background Support */}
        {template.backgroundImageUrl && (
          <>
            <img
              src={template.backgroundImageUrl}
              alt=""
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 w-full h-full object-cover ${
                template.isReadyMade ? 'opacity-100' : 'opacity-20'
              }`}
            />
            {template.isReadyMade && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 rounded-lg bg-white/75 backdrop-blur-[1px]"
              />
            )}
          </>
        )}

        {/* Template-Specific Decorative Borders & Corner Artwork */}
        {variant === 'blush-floral' && (
          <>
            <div
              className="pointer-events-none absolute inset-2.5 border-[1.5px]"
              style={{ borderColor: primaryColor }}
            />
            <div
              className="pointer-events-none absolute inset-3.5 border"
              style={{ borderColor: `${primaryColor}65` }}
            />
            <FloralCornerSvg color={primaryColor} position="tl" />
            <FloralCornerSvg color={primaryColor} position="tr" />
            <FloralCornerSvg color={primaryColor} position="bl" />
            <FloralCornerSvg color={primaryColor} position="br" />
          </>
        )}

        {variant === 'ivory-gold-scroll' && (
          <>
            <div
              className="pointer-events-none absolute inset-3 border"
              style={{ borderColor: `${primaryColor}55` }}
            />
            <ScrollCornerSvg color={primaryColor} position="tl" />
            <ScrollCornerSvg color={primaryColor} position="tr" />
            <ScrollCornerSvg color={primaryColor} position="bl" />
            <ScrollCornerSvg color={primaryColor} position="br" />
            {/* Side Diamond Motifs */}
            <div
              className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45"
              style={{ backgroundColor: primaryColor }}
            />
            <div
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45"
              style={{ backgroundColor: primaryColor }}
            />
          </>
        )}

        {variant === 'midnight-teal-mandala' && (
          <>
            <div
              className="pointer-events-none absolute inset-3 border border-dashed"
              style={{ borderColor: `${primaryColor}85` }}
            />
            <MandalaCornerSvg color={primaryColor} position="tl" />
            <MandalaCornerSvg color={primaryColor} position="tr" />
            <MandalaCornerSvg color={primaryColor} position="bl" />
            <MandalaCornerSvg color={primaryColor} position="br" />
            <EdgeMandalaMedallion color={primaryColor} position="top" />
            <EdgeMandalaMedallion color={primaryColor} position="bottom" />
            {/* Subtle Center Mandala Watermark */}
            <svg
              viewBox="0 0 200 200"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 opacity-[0.07]"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="88" fill="none" stroke={primaryColor} strokeWidth="2" />
              <circle cx="100" cy="100" r="64" fill="none" stroke={primaryColor} strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="38" fill="none" stroke={primaryColor} strokeWidth="1.5" />
              {Array.from({ length: 12 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx="100"
                  cy="52"
                  rx="10"
                  ry="28"
                  fill="none"
                  stroke={primaryColor}
                  strokeWidth="1.2"
                  transform={`rotate(${i * 30} 100 100)`}
                />
              ))}
            </svg>
          </>
        )}

        {/* Generic Border for Admin-uploaded custom templates */}
        {!variant && template.borderStyle !== 'none' && (
          <div
            className="pointer-events-none absolute inset-2.5 border"
            style={{ borderColor: template.secondaryColor }}
          />
        )}

        {/* Sheet Content (Full Unclipped Biodata) */}
        <div
          className={`relative z-10 flex-1 text-[10.5px] sm:text-[11px] leading-snug ${
            variant === 'blush-floral' ? 'px-2 pt-1' : ''
          } ${variant === 'ivory-gold-scroll' ? 'px-2 pt-2' : ''}`}
        >
          {/* Header Block */}
          {hasHeaderContent && (
            <div
              className={`text-center ${
                variant === 'royal-maroon-gold' ? 'pb-3 mb-2' : 'pb-2 mb-3'
              }`}
            >
              {emblemGlyph && (
                <div
                  className="w-7 h-7 mx-auto mb-1 rounded-full border flex items-center justify-center text-xs font-bold"
                  style={{
                    backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF',
                    borderColor: template.secondaryColor,
                    color: primaryColor,
                  }}
                >
                  {emblemGlyph}
                </div>
              )}
              {data.invocation.trim() && (
                <div
                  className={`font-semibold tracking-wider ${
                    variant === 'royal-maroon-gold'
                      ? 'text-lg sm:text-xl font-display'
                      : 'text-[10.5px] mb-0.5'
                  }`}
                  style={{ color: primaryColor }}
                >
                  {data.invocation}
                </div>
              )}
              {data.documentTitle.trim() && (
                <>
                  <h3
                    className={`text-base sm:text-lg font-bold tracking-widest uppercase ${
                      data.fontStyle === 'serif' ? 'font-display' : 'font-sans'
                    }`}
                    style={{
                      color:
                        variant === 'ivory-gold-scroll' || variant === 'blush-floral' || isDark
                          ? primaryColor
                          : '#0D0D0D',
                    }}
                  >
                    {data.documentTitle}
                  </h3>
                  {variant === 'blush-floral' && (
                    <div
                      className="w-24 h-[1.5px] mx-auto mt-1"
                      style={{ backgroundColor: `${primaryColor}65` }}
                    />
                  )}
                </>
              )}
            </div>
          )}

          {/* Centered Photo (Midnight Teal Mandala) */}
          {photoCenteredTop && data.showPhoto && renderPhotoBox(true)}

          {/* Personal Details */}
          <div className="mb-3">
            {!photoCenteredTop && data.showPhoto && renderPhotoBox(false)}
            {renderSectionHeading(labels.personalSection)}
            {renderRows(personalItems, !photoCenteredTop && data.showPhoto)}
          </div>

          {/* Education & Profession */}
          {careerItems.length > 0 && (
            <div className="mb-3 clear-both pt-0.5">
              {renderSectionHeading(labels.careerSection)}
              {renderRows(careerItems)}
            </div>
          )}

          {/* Family Background */}
          {familyItems.length > 0 && (
            <div className="mb-3 pt-0.5">
              {renderSectionHeading(labels.familySection)}
              {renderRows(familyItems)}
            </div>
          )}

          {/* Partner Expectations */}
          {data.showPartnerExpectations && expectationsDisplay.text.trim() && (
            <div className="mb-3 pt-0.5">
              {renderSectionHeading(labels.expectationsSection)}
              <p
                className={`leading-snug ${headingCentered ? 'text-center max-w-[420px] mx-auto' : ''} ${
                  expectationsDisplay.isDemo ? 'italic font-normal opacity-75' : 'font-normal'
                }`}
                style={{ color: textColor }}
              >
                {expectationsDisplay.text}
              </p>
            </div>
          )}

          {/* Contact Details */}
          {contactItems.length > 0 && (
            <div className="pt-0.5">
              {renderSectionHeading(labels.contactSection)}
              {renderRows(contactItems)}
            </div>
          )}

          {/* Royal Maroon Bottom Divider Accent */}
          {variant === 'royal-maroon-gold' && (
            <div className="flex items-center justify-center gap-2 pt-5 pb-1 opacity-80">
              <span className="h-[1px] w-20" style={{ backgroundColor: primaryColor }} />
              <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: primaryColor }} />
              <span className="h-[1px] w-20" style={{ backgroundColor: primaryColor }} />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Scalloped Gold Band for Royal Maroon Gold */}
      {variant === 'royal-maroon-gold' && <ScallopedGoldBand color={primaryColor} flip />}
    </div>
  );
};
