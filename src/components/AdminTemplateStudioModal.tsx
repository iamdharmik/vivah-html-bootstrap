import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, FileImage, Lock, Trash2, Upload, X } from 'lucide-react';
import { TEMPLATES } from '../data/templates';
import type { TemplateConfig } from '../types/biodata';

interface AdminTemplateStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTemplatesUpdated: () => void;
  onUseTemplateInBuilder: (tpl: TemplateConfig) => void;
}

export const AdminTemplateStudioModal: React.FC<AdminTemplateStudioModalProps> = ({
  isOpen,
  onClose,
  onTemplatesUpdated,
  onUseTemplateInBuilder,
}) => {
  const [pin, setPin] = useState('');
  const [verifiedPin, setVerifiedPin] = useState('');
  const [authError, setAuthError] = useState('');
  const [verifying, setVerifying] = useState(false);

  const [templates, setTemplates] = useState<TemplateConfig[]>([]);
  const [hiddenBuiltInIds, setHiddenBuiltInIds] = useState<string[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  // Ready-made template direct upload state
  const [name, setName] = useState('');
  const [backgroundImageUrl, setBackgroundImageUrl] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  const fetchAdminTemplates = async (activePin: string) => {
    setLoadingList(true);
    try {
      const res = await fetch('/api/admin/templates', {
        headers: { 'x-admin-pin': activePin },
      });
      if (res.ok) {
        const data = (await res.json()) as {
          templates?: TemplateConfig[];
          hiddenBuiltInIds?: string[];
        };
        setTemplates(data.templates ?? []);
        setHiddenBuiltInIds(data.hiddenBuiltInIds ?? []);
      }
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    if (isOpen && verifiedPin) {
      fetchAdminTemplates(verifiedPin);
    }
  }, [isOpen, verifiedPin]);

  if (!isOpen) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setVerifying(true);
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      if (!res.ok) {
        setAuthError('Invalid Admin PIN.');
        setVerifying(false);
        return;
      }
      setVerifiedPin(pin);
    } catch {
      setAuthError('Unable to verify PIN right now.');
    } finally {
      setVerifying(false);
    }
  };

  const handleReadyMadeFileSelect = (file: File | undefined) => {
    if (!file) return;
    setFormError('');

    const baseName = file.name
      .replace(/\.[^.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();

    if (!name.trim() && baseName) {
      setName(baseName);
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1400;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setBackgroundImageUrl(canvas.toDataURL('image/jpeg', 0.88));
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUploadTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!backgroundImageUrl) {
      setFormError('Please upload a ready-made template image (PNG, JPG, WEBP, or SVG).');
      return;
    }
    if (!name.trim()) {
      setFormError('Enter a name for this template.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/templates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedPin,
        },
        body: JSON.stringify({
          name: name.trim(),
          subtitle: 'Ready-Made Template',
          category: 'royal',
          badge: 'Ready-Made',
          description: 'Ready-made uploaded matrimonial biodata template.',
          primaryColor: '#800020',
          secondaryColor: '#D4AF37',
          surfaceTint: '#FFFFFF',
          borderColor: '#800020',
          borderStyle: 'none',
          defaultInvocation: '॥ श्री गणेशाय नमः ॥',
          defaultTitle: 'BIODATA',
          defaultEmblem: 'none',
          showOmWatermark: false,
          isPublic,
          isReadyMade: true,
          backgroundImageUrl,
        }),
      });
      const data = (await res.json()) as { template?: TemplateConfig; error?: string };
      if (!res.ok || !data.template) {
        setFormError(data.error || 'Could not upload template.');
        setSaving(false);
        return;
      }
      setName('');
      setBackgroundImageUrl('');
      await fetchAdminTemplates(verifiedPin);
      onTemplatesUpdated();
    } catch {
      setFormError('Network error uploading template.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisibility = async (tpl: TemplateConfig) => {
    const res = await fetch(`/api/admin/templates/${tpl.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': verifiedPin,
      },
      body: JSON.stringify({ isPublic: !tpl.isPublic }),
    });
    if (res.ok) {
      await fetchAdminTemplates(verifiedPin);
      onTemplatesUpdated();
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/templates/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-pin': verifiedPin },
    });
    if (res.ok) {
      await fetchAdminTemplates(verifiedPin);
      onTemplatesUpdated();
    }
  };

  const handleToggleBuiltInVisibility = async (id: string, currentlyHidden: boolean) => {
    const res = await fetch(`/api/admin/built-in/${id}/visibility`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': verifiedPin,
      },
      body: JSON.stringify({ visible: currentlyHidden }),
    });
    if (res.ok) {
      await fetchAdminTemplates(verifiedPin);
      onTemplatesUpdated();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D0D]/75 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#FDFBF7] rounded-2xl border border-[#D4AF37]/40 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D0D0D] text-white border-b border-[#D4AF37]/30">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
              Owner Template Studio
            </p>
            <h3 className="font-display text-lg font-bold">
              Upload Ready-Made Templates
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close template studio"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {!verifiedPin ? (
            <form onSubmit={handleVerify} className="max-w-sm mx-auto py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#0D0D0D] text-[#D4AF37] flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" />
              </div>
              <div className="text-center">
                <h4 className="font-display text-xl font-bold text-[#0D0D0D]">
                  Enter Admin Passcode
                </h4>
                <p className="text-xs text-[#737373] mt-1">
                  Hidden from public visitors. Upload ready-made templates or remove existing ones.
                </p>
              </div>
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Admin PIN"
                className="w-full px-4 py-3 rounded-xl border border-[#EBE3D5] bg-white text-sm text-center focus:outline-none focus:border-[#D4AF37]"
              />
              {authError && (
                <p className="text-xs text-[#800020] text-center font-medium">{authError}</p>
              )}
              <button
                type="submit"
                disabled={verifying}
                className="w-full py-3 rounded-xl bg-[#0D0D0D] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider hover:bg-[#262626] cursor-pointer"
              >
                {verifying ? 'Verifying...' : 'Unlock Studio'}
              </button>
            </form>
          ) : (
            <>
              {/* Direct Ready-Made Template Upload */}
              <form
                onSubmit={handleUploadTemplate}
                className="p-5 rounded-2xl bg-white border border-[#D4AF37]/30 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-display text-base font-bold text-[#0D0D0D]">
                    Upload Ready-Made Template
                  </h4>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isPublic}
                      onChange={(e) => setIsPublic(e.target.checked)}
                      className="accent-[#0F5132]"
                    />
                    <span className={isPublic ? 'text-[#0F5132]' : 'text-[#800020]'}>
                      {isPublic ? 'Public (Visible)' : 'Private (Hidden from Public)'}
                    </span>
                  </label>
                </div>

                {/* Dropzone / File Picker */}
                <label className="block border-2 border-dashed border-[#D4AF37]/50 rounded-xl p-6 text-center bg-[#FDFBF7] hover:bg-[#F7F3E9]/70 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleReadyMadeFileSelect(e.target.files?.[0])}
                    className="hidden"
                  />
                  {backgroundImageUrl ? (
                    <div className="flex flex-col items-center gap-3">
                      <img
                        src={backgroundImageUrl}
                        alt="Uploaded template preview"
                        className="h-44 w-auto rounded-lg border border-[#D4AF37]/40 shadow-sm object-contain bg-white"
                      />
                      <span className="text-xs font-semibold text-[#AA7C11]">
                        Click to choose a different template file
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#525252]">
                      <div className="w-11 h-11 rounded-full bg-[#D4AF37]/15 text-[#AA7C11] flex items-center justify-center">
                        <FileImage className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-semibold text-[#0D0D0D]">
                        Click to Upload Ready-Made Template
                      </p>
                      <p className="text-xs text-[#737373]">
                        Supports A4 portrait PNG, JPG, WEBP, or SVG frame designs
                      </p>
                    </div>
                  )}
                </label>

                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-[#525252] mb-1">
                      Template Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Royal Marwari Gold Frame"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#EBE3D5] text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2.5 rounded-xl bg-[#0D0D0D] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider hover:bg-[#262626] inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{saving ? 'Uploading...' : 'Upload Template'}</span>
                  </button>
                </div>

                {formError && (
                  <p className="text-xs text-[#800020] font-medium">{formError}</p>
                )}
              </form>

              {/* Uploaded Ready-Made Templates */}
              <div className="space-y-3">
                <h4 className="font-display text-base font-bold text-[#0D0D0D]">
                  Uploaded Templates ({templates.length})
                </h4>

                {loadingList ? (
                  <p className="text-xs text-[#737373]">Loading templates...</p>
                ) : templates.length === 0 ? (
                  <div className="p-4 rounded-xl bg-white border border-[#EBE3D5] text-xs text-[#737373] text-center">
                    No templates uploaded yet. Upload a ready-made template file above.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {templates.map((tpl) => (
                      <div
                        key={tpl.id}
                        className="p-3.5 rounded-xl bg-white border border-[#EBE3D5] flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          {tpl.backgroundImageUrl ? (
                            <img
                              src={tpl.backgroundImageUrl}
                              alt={tpl.name}
                              className="w-9 h-12 rounded border border-[#EBE3D5] object-cover shrink-0"
                            />
                          ) : (
                            <span
                              className="w-7 h-7 rounded-full border border-black/10 shrink-0"
                              style={{ backgroundColor: tpl.primaryColor }}
                            />
                          )}
                          <div>
                            <p className="text-sm font-bold text-[#0D0D0D]">{tpl.name}</p>
                            <p
                              className={`text-xs font-semibold ${
                                tpl.isPublic ? 'text-[#0F5132]' : 'text-[#800020]'
                              }`}
                            >
                              {tpl.isPublic ? 'Public' : 'Private (Hidden from Public)'}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onUseTemplateInBuilder(tpl);
                              onClose();
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#F7F3E9] border border-[#D4AF37]/40 text-xs font-semibold text-[#0D0D0D] hover:bg-[#D4AF37] cursor-pointer"
                          >
                            Use in Builder
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleVisibility(tpl)}
                            className="px-3 py-1.5 rounded-lg border border-[#EBE3D5] text-xs font-medium text-[#262626] hover:bg-[#F7F3E9] inline-flex items-center gap-1 cursor-pointer"
                          >
                            {tpl.isPublic ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Make Private</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Make Public</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(tpl.id)}
                            className="px-3 py-1.5 rounded-lg border border-[#800020]/30 text-xs font-medium text-[#800020] hover:bg-[#800020]/5 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Built-in Templates Remove / Restore */}
              <div className="space-y-3 pt-2 border-t border-[#EBE3D5]">
                <h4 className="font-display text-base font-bold text-[#0D0D0D]">
                  Built-in Templates ({TEMPLATES.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TEMPLATES.map((tpl) => {
                    const isHidden = hiddenBuiltInIds.includes(tpl.id);
                    return (
                      <div
                        key={tpl.id}
                        className="p-3.5 rounded-xl bg-white border border-[#EBE3D5] flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-6 h-6 rounded-full border border-black/10 shrink-0"
                            style={{ backgroundColor: tpl.primaryColor }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#0D0D0D] truncate">
                              {tpl.name}
                            </p>
                            <p
                              className={`text-[11px] font-medium ${
                                isHidden ? 'text-[#800020]' : 'text-[#0F5132]'
                              }`}
                            >
                              {isHidden ? 'Removed from Public' : 'Active Public'}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleBuiltInVisibility(tpl.id, isHidden)}
                          className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer ${
                            isHidden
                              ? 'border-[#0F5132]/30 text-[#0F5132] hover:bg-[#0F5132]/5'
                              : 'border-[#800020]/30 text-[#800020] hover:bg-[#800020]/5'
                          }`}
                        >
                          {isHidden ? (
                            <>
                              <Eye className="w-3 h-3" />
                              <span>Restore</span>
                            </>
                          ) : (
                            <>
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
