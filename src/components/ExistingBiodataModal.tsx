import React, { useState } from 'react';
import { Clock, Edit3, Search, X } from 'lucide-react';
import type { SavedBiodataRecord } from '../types/biodata';

interface ExistingBiodataModalProps {
  isOpen: boolean;
  onClose: () => void;
  recentPasses: string[];
  onLoadRecord: (record: SavedBiodataRecord) => void;
}

export const ExistingBiodataModal: React.FC<ExistingBiodataModalProps> = ({
  isOpen,
  onClose,
  recentPasses,
  onLoadRecord,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<SavedBiodataRecord[]>([]);
  const [searched, setSearched] = useState(false);

  if (!isOpen) return null;

  const runLookup = async (searchQuery: string) => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setError('Enter your Pass Code (e.g. VVH-A1B2C3) or phone number.');
      return;
    }

    setLoading(true);
    setError('');
    setSearched(true);

    try {
      const res = await fetch('/api/biodatas/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      });
      const data = (await res.json()) as {
        records?: SavedBiodataRecord[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Could not look up biodata.');
        setResults([]);
      } else {
        setResults(data.records ?? []);
      }
    } catch {
      setError('Network error while looking up existing biodata.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(query);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D0D]/70 backdrop-blur-sm">
      <div className="relative w-full max-w-xl bg-[#FDFBF7] rounded-2xl border border-[#D4AF37]/40 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D0D0D] text-white border-b border-[#D4AF37]/30">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
              Saved Profiles
            </p>
            <h3 className="font-display text-lg font-bold">Load & Edit Existing Biodata</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close existing biodata modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <p className="text-xs text-[#525252] leading-relaxed">
            Enter the Pass Code from your previous download (or your phone number) to retrieve your saved biodata, modify any details, or switch templates.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pass Code (e.g. VVH-XXXXXX) or Phone"
              className="flex-1 px-4 py-2.5 rounded-xl border border-[#EBE3D5] bg-white text-sm focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-[#0D0D0D] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider hover:bg-[#262626] transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{loading ? 'Searching...' : 'Find'}</span>
            </button>
          </form>

          {recentPasses.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                Recent Passes on This Device
              </p>
              <div className="flex flex-wrap gap-2">
                {recentPasses.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setQuery(code);
                      runLookup(code);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#F7F3E9] border border-[#D4AF37]/30 text-xs font-mono font-semibold text-[#0D0D0D] hover:border-[#D4AF37] cursor-pointer"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-[#800020]/10 border border-[#800020]/30 text-xs text-[#800020]">
              {error}
            </div>
          )}

          {searched && !loading && results.length === 0 && !error && (
            <div className="p-5 rounded-xl bg-white border border-[#EBE3D5] text-center text-xs text-[#737373]">
              No saved biodata matched that Pass Code or phone number.
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-3">
              {results.map((rec) => (
                <div
                  key={rec.passCode}
                  className="p-4 rounded-xl bg-white border border-[#D4AF37]/30 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-base text-[#0D0D0D]">
                        {rec.biodata.fullName}
                      </p>
                      <p className="text-xs text-[#737373]">
                        Pass: <span className="font-mono font-semibold text-[#0D0D0D]">{rec.passCode}</span>
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#0F5132]/10 text-[#0F5132]">
                      Saved
                    </span>
                  </div>

                  {rec.history.length > 0 && (
                    <div className="text-[11px] text-[#525252] border-t border-[#EBE3D5] pt-2 space-y-1">
                      {rec.history.slice(0, 2).map((h, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-[#AA7C11] shrink-0" />
                          <span className="truncate">{h.note}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onLoadRecord(rec);
                        onClose();
                      }}
                      className="flex-1 py-2.5 px-3 rounded-lg bg-[#0D0D0D] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider hover:bg-[#262626] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Load & Edit Biodata</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
