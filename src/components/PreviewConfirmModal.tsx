import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Download, FileText, X } from 'lucide-react';
import type { BiodataFormData, SavedBiodataRecord, TemplateConfig } from '../types/biodata';
import { downloadBiodataPdf, downloadBiodataPng } from '../utils/pdfGenerator';
import { BiodataSheet } from './BiodataSheet';

interface PreviewConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  biodata: BiodataFormData;
  templates: TemplateConfig[];
  activeRecord: SavedBiodataRecord | null;
  onSavedRecord: (record: SavedBiodataRecord) => void;
}

export const PreviewConfirmModal: React.FC<PreviewConfirmModalProps> = ({
  isOpen,
  onClose,
  biodata,
  templates,
  activeRecord,
  onSavedRecord,
}) => {
  const [downloading, setDownloading] = useState<'pdf' | 'png' | null>(null);
  const [error, setError] = useState('');
  const [savedCode, setSavedCode] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async (format: 'pdf' | 'png') => {
    setDownloading(format);
    setError('');
    try {
      // Save or update biodata in local DB so user can reload & edit anytime
      const res = await fetch('/api/biodatas/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          biodata,
          existingPassCode: activeRecord?.passCode,
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as { record?: SavedBiodataRecord };
        if (json.record) {
          onSavedRecord(json.record);
          setSavedCode(json.record.passCode);
        }
      }

      if (format === 'pdf') {
        await downloadBiodataPdf(biodata, templates);
      } else {
        await downloadBiodataPng(biodata, templates);
      }
    } catch {
      setError('Could not generate file. Please try again.');
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyCode = async () => {
    const code = savedCode || activeRecord?.passCode;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const displayCode = savedCode || activeRecord?.passCode;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0D0D0D]/75 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-[#FDFBF7] rounded-2xl border border-[#D4AF37]/40 shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D0D0D] text-white border-b border-[#D4AF37]/30 shrink-0">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
              Complete Biodata Preview
            </p>
            <h3 className="font-display text-lg font-bold">
              Review Complete Biodata & Download
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#F7F3E9]">
          <div className="flex justify-center">
            <div className="w-full max-w-[560px] shrink-0">
              <BiodataSheet data={biodata} templates={templates} />
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#EBE3D5] space-y-3 shrink-0">
          {displayCode && (
            <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#0F5132]/10 border border-[#0F5132]/25 text-xs">
              <span className="text-[#0F5132] font-medium">
                Saved! Pass Code for future edits:{' '}
                <strong className="font-mono">{displayCode}</strong>
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 font-semibold text-[#0F5132] hover:underline cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          )}

          {error && (
            <p className="text-xs text-[#800020] font-medium text-center">{error}</p>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-3 rounded-xl border border-[#EBE3D5] text-xs font-semibold text-[#262626] hover:bg-[#F7F3E9] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Edit</span>
            </button>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                disabled={downloading !== null}
                onClick={() => handleDownload('png')}
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-white bg-[#0F5132] hover:bg-[#1E6F50] disabled:opacity-60 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {downloading === 'png' ? 'Preparing PNG...' : 'Download PNG'}
                </span>
              </button>

              <button
                type="button"
                disabled={downloading !== null}
                onClick={() => handleDownload('pdf')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm uppercase tracking-wider text-[#0D0D0D] bg-gradient-to-r from-[#D4AF37] via-[#F9F1C7] to-[#AA7C11] border border-[#D4AF37] shadow-sm hover:brightness-95 disabled:opacity-60 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>
                  {downloading === 'pdf' ? 'Generating PDF...' : 'Download PDF'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
