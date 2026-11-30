import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Eye,
  FolderOpen,
  Palette,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  ACCENT_COLOR_SWATCHES,
  BIODATA_PLACEHOLDERS,
  DEFAULT_BIODATA,
  INVOCATION_PRESETS,
  LANGUAGE_LABELS,
  SAMPLE_BIODATA,
  TEMPLATES,
} from '../data/templates';
import type {
  BiodataFormData,
  CustomField,
  EmblemType,
  FontStyle,
  LanguageCode,
  PhotoShape,
  SavedBiodataRecord,
  TemplateConfig,
} from '../types/biodata';
import { BiodataSheet } from './BiodataSheet';

interface BiodataBuilderProps {
  templates?: TemplateConfig[];
  biodata: BiodataFormData;
  onChange: (next: BiodataFormData) => void;
  activeRecord: SavedBiodataRecord | null;
  onUpdateRecord: (record: SavedBiodataRecord | null) => void;
  onOpenPreviewConfirm: () => void;
  onOpenExisting: () => void;
}

type EditorTab = 'design' | 'personal' | 'career' | 'family';

type TextFieldKey =
  | 'dob'
  | 'birthTime'
  | 'birthPlace'
  | 'rashiGothra'
  | 'height'
  | 'complexion'
  | 'bloodGroup'
  | 'manglik'
  | 'diet'
  | 'religionCaste'
  | 'hobbies'
  | 'languagesKnown'
  | 'education'
  | 'college'
  | 'occupation'
  | 'employer'
  | 'workLocation'
  | 'annualIncome'
  | 'fatherName'
  | 'motherName'
  | 'siblings'
  | 'familyWealth'
  | 'nativePlace'
  | 'contactPhone'
  | 'parentPhone'
  | 'address'
  | 'email';

export const BiodataBuilder: React.FC<BiodataBuilderProps> = ({
  templates = TEMPLATES,
  biodata,
  onChange,
  activeRecord,
  onUpdateRecord,
  onOpenPreviewConfirm,
  onOpenExisting,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('design');
  const [validationNotice, setValidationNotice] = useState('');
  const [newFieldLabel, setNewFieldLabel] = useState('');
  const [newFieldValue, setNewFieldValue] = useState('');

  const removedSet = new Set(biodata.removedFields ?? []);
  const labels = LANGUAGE_LABELS[biodata.language] ?? LANGUAGE_LABELS.en;

  const updateField = <K extends keyof BiodataFormData>(
    key: K,
    value: BiodataFormData[K]
  ) => {
    onChange({ ...biodata, [key]: value });
  };

  const removeDetailField = (key: TextFieldKey) => {
    const current = biodata.removedFields ?? [];
    if (!current.includes(key)) {
      updateField('removedFields', [...current, key]);
    }
  };

  const restoreDetailField = (key: TextFieldKey) => {
    const current = biodata.removedFields ?? [];
    updateField(
      'removedFields',
      current.filter((k) => k !== key)
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 640;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL('image/jpeg', 0.85);
          onChange({ ...biodata, photoDataUrl: compressed, showPhoto: true });
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustomField = (section: CustomField['section']) => {
    if (!newFieldLabel.trim() || !newFieldValue.trim()) return;
    const next: CustomField = {
      id: `${Date.now()}`,
      section,
      label: newFieldLabel.trim(),
      value: newFieldValue.trim(),
    };
    updateField('customFields', [...biodata.customFields, next]);
    setNewFieldLabel('');
    setNewFieldValue('');
  };

  const handleRemoveCustomField = (id: string) => {
    updateField(
      'customFields',
      biodata.customFields.filter((f) => f.id !== id)
    );
  };

  const tabs: Array<{ id: EditorTab; label: string; icon: React.ReactNode }> = [
    { id: 'design', label: '1. Style & Photo', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'personal', label: '2. Personal', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'career', label: '3. Career', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { id: 'family', label: '4. Family & More', icon: <Users className="w-3.5 h-3.5" /> },
  ];

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-[#EBE3D5] bg-[#FDFBF7]/50 text-sm text-[#0D0D0D] focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#525252]';

  const renderRemovableInput = (
    key: TextFieldKey,
    label: string,
    options?: { spanTwo?: boolean; type?: string }
  ) => {
    if (removedSet.has(key)) return null;
    return (
      <div key={key} className={options?.spanTwo ? 'sm:col-span-2' : ''}>
        <div className="flex items-center justify-between gap-2 mb-1">
          <label className={labelClass}>{label}</label>
          <button
            type="button"
            onClick={() => removeDetailField(key)}
            title={`Remove ${label} from biodata`}
            className="text-[11px] text-[#800020]/75 hover:text-[#800020] inline-flex items-center gap-0.5 cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span>Remove</span>
          </button>
        </div>
        <input
          type={options?.type ?? 'text'}
          value={biodata[key]}
          onChange={(e) => updateField(key, e.target.value)}
          placeholder={BIODATA_PLACEHOLDERS[key]}
          className={inputClass}
        />
      </div>
    );
  };

  const renderRestoreBar = (items: Array<{ key: TextFieldKey; label: string }>) => {
    const hidden = items.filter((i) => removedSet.has(i.key));
    if (hidden.length === 0) return null;
    return (
      <div className="pt-3 border-t border-[#EBE3D5] space-y-2">
        <p className="text-[11px] font-semibold text-[#737373]">
          Removed Details (click to restore):
        </p>
        <div className="flex flex-wrap gap-1.5">
          {hidden.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => restoreDetailField(item.key)}
              className="px-2.5 py-1 rounded-lg bg-[#FDFBF7] border border-[#D4AF37]/40 text-[11px] font-medium text-[#0D0D0D] hover:bg-[#D4AF37]/20 inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3 text-[#AA7C11]" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const personalFieldDefs: Array<{ key: TextFieldKey; label: string; spanTwo?: boolean }> = [
    { key: 'dob', label: labels.dob },
    { key: 'birthTime', label: labels.birthTime },
    { key: 'birthPlace', label: labels.birthPlace },
    { key: 'rashiGothra', label: labels.rashiGothra },
    { key: 'height', label: labels.height },
    { key: 'complexion', label: labels.complexion },
    { key: 'bloodGroup', label: labels.bloodGroup },
    { key: 'manglik', label: labels.manglik },
    { key: 'diet', label: labels.diet },
    { key: 'religionCaste', label: labels.religionCaste },
    { key: 'hobbies', label: labels.hobbies },
    { key: 'languagesKnown', label: labels.languagesKnown },
  ];

  const careerFieldDefs: Array<{ key: TextFieldKey; label: string; spanTwo?: boolean }> = [
    { key: 'education', label: labels.education },
    { key: 'college', label: labels.college },
    { key: 'occupation', label: labels.occupation, spanTwo: true },
    { key: 'employer', label: labels.employer },
    { key: 'workLocation', label: labels.workLocation },
    { key: 'annualIncome', label: labels.annualIncome, spanTwo: true },
  ];

  const familyFieldDefs: Array<{ key: TextFieldKey; label: string; spanTwo?: boolean }> = [
    { key: 'fatherName', label: labels.fatherName, spanTwo: true },
    { key: 'motherName', label: labels.motherName, spanTwo: true },
    { key: 'siblings', label: labels.siblings },
    { key: 'nativePlace', label: labels.nativePlace },
    { key: 'familyWealth', label: labels.familyWealth, spanTwo: true },
  ];

  const contactFieldDefs: Array<{
    key: TextFieldKey;
    label: string;
    spanTwo?: boolean;
    type?: string;
  }> = [
    { key: 'contactPhone', label: labels.contactPhone },
    { key: 'parentPhone', label: labels.parentPhone },
    { key: 'address', label: labels.address, spanTwo: true },
    { key: 'email', label: labels.email, spanTwo: true, type: 'email' },
  ];

  return (
    <section id="builder" className="py-20 bg-[#F7F3E9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#AA7C11]">
              Automatic Biodata Studio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D0D0D] mt-1">
              Build & Preview Your Biodata
            </h2>
            <p className="text-sm text-[#525252] mt-2 max-w-2xl">
              Step 1: Choose Template · Step 2: Fill or Remove Details · Step 3: Complete Live Preview · Step 4: Preview & Download
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenExisting}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/40 text-xs font-semibold text-[#0D0D0D] hover:border-[#D4AF37] flex items-center gap-2 shadow-xs cursor-pointer whitespace-nowrap"
            >
              <FolderOpen className="w-4 h-4 text-[#AA7C11]" />
              <span>Load Existing Biodata</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateRecord(null);
                onChange({ ...SAMPLE_BIODATA, templateId: biodata.templateId });
                setValidationNotice('');
              }}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#EBE3D5] text-xs font-medium text-[#262626] hover:border-[#D4AF37] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#AA7C11]" />
              <span>Fill Sample</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateRecord(null);
                onChange({ ...DEFAULT_BIODATA, templateId: biodata.templateId });
                setValidationNotice('');
              }}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#EBE3D5] text-xs font-medium text-[#525252] hover:text-[#0D0D0D] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Form</span>
            </button>
          </div>
        </div>

        {/* Saved Profile Indicator */}
        {activeRecord && (
          <div className="mb-8 p-4 rounded-2xl bg-[#0D0D0D] text-white border border-[#D4AF37]/50 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-[#F4E0A5]">
                Saved Biodata · Pass {activeRecord.passCode}
              </span>{' '}
              — Edit any details below and click Preview Complete Biodata & Download to save & export.
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Form Editor */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#D4AF37]/25 shadow-md overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#EBE3D5] bg-[#FDFBF7]">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3.5 px-2 text-xs font-semibold flex items-center justify-center gap-1.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-[#D4AF37] text-[#0D0D0D] bg-white'
                        : 'border-transparent text-[#737373] hover:text-[#0D0D0D]'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              {/* TAB 1: STYLE & PHOTO */}
              {activeTab === 'design' && (
                <div className="space-y-5">
                  {/* Accent Color & Font Style */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`${labelClass} mb-1`}>Accent Color</label>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {ACCENT_COLOR_SWATCHES.map((sw) => {
                          const active = biodata.accentColorOverride === sw.value;
                          return (
                            <button
                              key={sw.label}
                              type="button"
                              title={sw.label}
                              onClick={() => updateField('accentColorOverride', sw.value)}
                              className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                                active
                                  ? 'border-[#0D0D0D] scale-110'
                                  : 'border-[#EBE3D5] hover:scale-105'
                              }`}
                              style={{
                                background: sw.value
                                  ? sw.value
                                  : 'linear-gradient(135deg, #D4AF37, #800020)',
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className={`${labelClass} mb-1`}>Typography Style</label>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'serif', label: 'Royal Serif' },
                            { id: 'sans', label: 'Modern Sans' },
                          ] as Array<{ id: FontStyle; label: string }>
                        ).map((fs) => (
                          <button
                            key={fs.id}
                            type="button"
                            onClick={() => updateField('fontStyle', fs.id)}
                            className={`py-2 px-3 rounded-xl border text-xs font-medium cursor-pointer ${
                              biodata.fontStyle === fs.id
                                ? 'bg-[#0D0D0D] text-[#D4AF37] border-[#D4AF37]'
                                : 'bg-white text-[#262626] border-[#EBE3D5]'
                            }`}
                          >
                            {fs.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Language & Title */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="lang-select" className={`${labelClass} mb-1`}>
                        Section Headings Language
                      </label>
                      <select
                        id="lang-select"
                        value={biodata.language}
                        onChange={(e) => updateField('language', e.target.value as LanguageCode)}
                        className={inputClass}
                      >
                        <option value="en">English</option>
                        <option value="hi">हिन्दी (Hindi)</option>
                        <option value="gu">ગુજરાતી (Gujarati)</option>
                        <option value="mr">मराठी (Marathi)</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="doc-title" className={`${labelClass} mb-1`}>
                        Document Heading
                      </label>
                      <input
                        id="doc-title"
                        type="text"
                        value={biodata.documentTitle}
                        onChange={(e) => updateField('documentTitle', e.target.value)}
                        placeholder="BIODATA"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Emblem & Invocation Header */}
                  <div className="space-y-3">
                    <div>
                      <label className={`${labelClass} mb-1`}>Header Emblem</label>
                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            { id: 'ganesha', label: 'श्री (Shree)' },
                            { id: 'om', label: 'ॐ (Om)' },
                            { id: 'swastik', label: '卐 (Swastik)' },
                            { id: 'floral', label: '✿ (Floral)' },
                            { id: 'none', label: 'None' },
                          ] as Array<{ id: EmblemType; label: string }>
                        ).map((em) => (
                          <button
                            key={em.id}
                            type="button"
                            onClick={() => updateField('emblem', em.id)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                              biodata.emblem === em.id
                                ? 'bg-[#0D0D0D] text-[#D4AF37] border-[#D4AF37]'
                                : 'bg-[#FDFBF7] text-[#262626] border-[#EBE3D5]'
                            }`}
                          >
                            {em.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="invocation-input" className={`${labelClass} mb-1`}>
                        Auspicious Top Invocation (Optional)
                      </label>
                      <input
                        id="invocation-input"
                        type="text"
                        value={biodata.invocation}
                        onChange={(e) => updateField('invocation', e.target.value)}
                        placeholder="e.g. ॥ श्री गणेशाय नमः ॥"
                        className={inputClass}
                      />
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {INVOCATION_PRESETS.map((preset, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => updateField('invocation', preset)}
                            className="px-2.5 py-1 rounded-md border border-[#EBE3D5] text-[11px] text-[#525252] hover:border-[#D4AF37] hover:text-[#0D0D0D] bg-[#FDFBF7] cursor-pointer"
                          >
                            {preset || 'None'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Photo Upload & Shape */}
                  <div className="p-4 rounded-xl bg-[#FDFBF7] border border-[#EBE3D5] space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#0D0D0D]">
                          Profile Photograph
                        </p>
                        <p className="text-[11px] text-[#737373]">
                          Upload portrait & choose frame shape
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-[#262626] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={biodata.showPhoto}
                          onChange={(e) => updateField('showPhoto', e.target.checked)}
                          className="accent-[#AA7C11]"
                        />
                        <span>Show Photo</span>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <label className="px-4 py-2 rounded-lg bg-[#0D0D0D] text-[#D4AF37] text-xs font-semibold cursor-pointer inline-flex items-center gap-2 hover:bg-[#262626]">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{biodata.photoDataUrl ? 'Change Photo' : 'Upload Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>
                        {biodata.photoDataUrl && (
                          <button
                            type="button"
                            onClick={() => updateField('photoDataUrl', '')}
                            className="px-3 py-2 rounded-lg border border-[#800020]/30 text-xs font-medium text-[#800020] hover:bg-[#800020]/5 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {(
                          [
                            { id: 'rounded', label: 'Rounded' },
                            { id: 'circle', label: 'Circle' },
                            { id: 'square', label: 'Square' },
                          ] as Array<{ id: PhotoShape; label: string }>
                        ).map((sh) => (
                          <button
                            key={sh.id}
                            type="button"
                            onClick={() => updateField('photoShape', sh.id)}
                            className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium cursor-pointer ${
                              biodata.photoShape === sh.id
                                ? 'bg-[#0D0D0D] text-[#D4AF37] border-[#D4AF37]'
                                : 'bg-white text-[#525252] border-[#EBE3D5]'
                            }`}
                          >
                            {sh.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PERSONAL & HOROSCOPE */}
              {activeTab === 'personal' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className={`${labelClass} mb-1`}>{labels.fullName} *</label>
                      <input
                        type="text"
                        value={biodata.fullName}
                        onChange={(e) => {
                          updateField('fullName', e.target.value);
                          if (validationNotice) setValidationNotice('');
                        }}
                        placeholder={BIODATA_PLACEHOLDERS.fullName}
                        className={inputClass}
                      />
                    </div>
                    {personalFieldDefs.map((f) =>
                      renderRemovableInput(f.key, f.label, { spanTwo: f.spanTwo })
                    )}
                  </div>
                  {renderRestoreBar(personalFieldDefs)}
                </div>
              )}

              {/* TAB 3: EDUCATION & CAREER */}
              {activeTab === 'career' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {careerFieldDefs.map((f) =>
                      renderRemovableInput(f.key, f.label, { spanTwo: f.spanTwo })
                    )}
                  </div>
                  {renderRestoreBar(careerFieldDefs)}
                </div>
              )}

              {/* TAB 4: FAMILY, PARTNER EXPECTATIONS & CONTACT */}
              {activeTab === 'family' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[#EBE3D5] pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                      {labels.familySection}
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-xs text-[#525252] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={biodata.showFamilySection}
                        onChange={(e) => updateField('showFamilySection', e.target.checked)}
                        className="accent-[#AA7C11]"
                      />
                      <span>Include Section</span>
                    </label>
                  </div>

                  {biodata.showFamilySection && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {familyFieldDefs.map((f) =>
                          renderRemovableInput(f.key, f.label, { spanTwo: f.spanTwo })
                        )}
                      </div>
                      {renderRestoreBar(familyFieldDefs)}
                    </div>
                  )}

                  {/* Partner Expectations Section */}
                  <div className="pt-2 space-y-2.5">
                    <div className="flex items-center justify-between border-b border-[#EBE3D5] pb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                        {labels.expectationsSection}
                      </span>
                      <label className="inline-flex items-center gap-1.5 text-xs text-[#525252] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={biodata.showPartnerExpectations}
                          onChange={(e) =>
                            updateField('showPartnerExpectations', e.target.checked)
                          }
                          className="accent-[#AA7C11]"
                        />
                        <span>Include Section</span>
                      </label>
                    </div>
                    {biodata.showPartnerExpectations && (
                      <textarea
                        rows={2}
                        value={biodata.partnerExpectations}
                        onChange={(e) => updateField('partnerExpectations', e.target.value)}
                        placeholder={BIODATA_PLACEHOLDERS.partnerExpectations}
                        className={inputClass}
                      />
                    )}
                  </div>

                  {/* Contact Details */}
                  <div className="pt-2 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#EBE3D5] pb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                        {labels.contactSection}
                      </span>
                      <label className="inline-flex items-center gap-1.5 text-xs text-[#525252] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={biodata.showContactSection}
                          onChange={(e) => updateField('showContactSection', e.target.checked)}
                          className="accent-[#AA7C11]"
                        />
                        <span>Include Section</span>
                      </label>
                    </div>

                    {biodata.showContactSection && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {contactFieldDefs.map((f) =>
                            renderRemovableInput(f.key, f.label, {
                              spanTwo: f.spanTwo,
                              type: f.type,
                            })
                          )}
                        </div>
                        {renderRestoreBar(contactFieldDefs)}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Custom Field Adder for Personal / Career / Family */}
              {activeTab !== 'design' && (
                <div className="pt-4 border-t border-[#EBE3D5] space-y-3">
                  <p className="text-xs font-semibold text-[#525252]">
                    Add Custom Field to{' '}
                    {activeTab === 'personal'
                      ? 'Personal'
                      : activeTab === 'career'
                        ? 'Career'
                        : 'Family'}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={newFieldLabel}
                      onChange={(e) => setNewFieldLabel(e.target.value)}
                      placeholder="Label (e.g. Maternal Uncle)"
                      className="sm:w-44 px-3 py-2 rounded-lg border border-[#EBE3D5] text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                    <input
                      type="text"
                      value={newFieldValue}
                      onChange={(e) => setNewFieldValue(e.target.value)}
                      placeholder="Value (e.g. Shri Rameshbhai Desai)"
                      className="flex-1 px-3 py-2 rounded-lg border border-[#EBE3D5] text-xs focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleAddCustomField(activeTab === 'family' ? 'family' : activeTab)
                      }
                      className="px-3.5 py-2 rounded-lg bg-[#F7F3E9] border border-[#D4AF37]/40 text-xs font-semibold text-[#0D0D0D] hover:bg-[#D4AF37] inline-flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>

                  {biodata.customFields.length > 0 && (
                    <div className="space-y-1.5">
                      {biodata.customFields.map((cf) => (
                        <div
                          key={cf.id}
                          className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-[#FDFBF7] border border-[#EBE3D5] text-xs"
                        >
                          <span className="truncate">
                            <strong>{cf.label}:</strong> {cf.value}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomField(cf.id)}
                            className="text-[#800020] hover:opacity-75 cursor-pointer"
                            aria-label="Remove custom field"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Bottom CTA: Opens Complete Biodata Preview & Direct Download */}
              <div className="pt-5 border-t border-[#EBE3D5] space-y-3">
                {validationNotice && (
                  <p className="text-xs text-[#800020] font-medium text-center">
                    {validationNotice}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (!biodata.fullName.trim()) {
                      setActiveTab('personal');
                      setValidationNotice(
                        'Please enter your Full Name in Personal details to preview and download.'
                      );
                      return;
                    }
                    setValidationNotice('');
                    onOpenPreviewConfirm();
                  }}
                  className="w-full py-3.5 px-5 rounded-xl font-semibold text-xs sm:text-sm uppercase tracking-wider text-[#0D0D0D] bg-gradient-to-r from-[#D4AF37] via-[#F9F1C7] to-[#AA7C11] border border-[#D4AF37] shadow-sm hover:brightness-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview Complete Biodata & Download</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Complete Live Preview */}
          <div className="lg:col-span-6 flex flex-col items-center space-y-4">
            <BiodataSheet data={biodata} templates={templates} />
          </div>
        </div>
      </div>
    </section>
  );
};
