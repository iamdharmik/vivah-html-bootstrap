import { useCallback, useEffect, useState } from 'react';
import { AdminTemplateStudioModal } from './components/AdminTemplateStudioModal';
import { BiodataBuilder } from './components/BiodataBuilder';
import { ExistingBiodataModal } from './components/ExistingBiodataModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PreviewConfirmModal } from './components/PreviewConfirmModal';
import { PricingAndFooter } from './components/PricingAndFooter';
import { TemplateShowcase } from './components/TemplateShowcase';
import { DEFAULT_BIODATA, TEMPLATES } from './data/templates';
import type {
  BiodataFormData,
  SavedBiodataRecord,
  TemplateConfig,
  TemplateId,
} from './types/biodata';

const RECENT_PASSES_STORAGE_KEY = 'vivah_recent_pass_codes';

export default function App() {
  const [biodata, setBiodata] = useState<BiodataFormData>(DEFAULT_BIODATA);
  const [publicCustomTemplates, setPublicCustomTemplates] = useState<TemplateConfig[]>([]);
  const [hiddenBuiltInIds, setHiddenBuiltInIds] = useState<string[]>([]);
  const [adminLoadedTemplates, setAdminLoadedTemplates] = useState<TemplateConfig[]>([]);
  const [activeRecord, setActiveRecord] = useState<SavedBiodataRecord | null>(null);
  const [recentPasses, setRecentPasses] = useState<string[]>([]);
  const [previewConfirmOpen, setPreviewConfirmOpen] = useState(false);
  const [existingOpen, setExistingOpen] = useState(false);
  const [adminStudioOpen, setAdminStudioOpen] = useState(false);

  const loadPublicTemplates = useCallback(async () => {
    try {
      const res = await fetch('/api/templates');
      if (res.ok) {
        const data = (await res.json()) as {
          templates?: TemplateConfig[];
          hiddenBuiltInIds?: string[];
        };
        setPublicCustomTemplates(data.templates ?? []);
        setHiddenBuiltInIds(data.hiddenBuiltInIds ?? []);
      }
    } catch {
      // Fallback to built-in templates
    }
  }, []);

  useEffect(() => {
    loadPublicTemplates();
  }, [loadPublicTemplates]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_PASSES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) setRecentPasses(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Hidden Admin Template Studio access via ?studio=admin, #studio-admin, or Ctrl+Shift+A
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('studio') === 'admin' || window.location.hash === '#studio-admin') {
      setAdminStudioOpen(true);
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setAdminStudioOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const visibleBuiltInTemplates = TEMPLATES.filter(
    (t) => !hiddenBuiltInIds.includes(t.id)
  );
  const publicTemplates: TemplateConfig[] = [
    ...publicCustomTemplates,
    ...visibleBuiltInTemplates,
  ];

  // Builder templates include any private template currently loaded by the admin for testing
  const builderTemplates: TemplateConfig[] = [
    ...adminLoadedTemplates.filter(
      (t) => !publicTemplates.some((pt) => pt.id === t.id)
    ),
    ...publicTemplates,
  ];

  useEffect(() => {
    if (
      builderTemplates.length > 0 &&
      !builderTemplates.some((t) => t.id === biodata.templateId)
    ) {
      setBiodata((prev) => ({ ...prev, templateId: builderTemplates[0].id }));
    }
  }, [builderTemplates, biodata.templateId]);

  const rememberPassCode = (code: string) => {
    setRecentPasses((prev) => {
      const next = [code, ...prev.filter((c) => c !== code)].slice(0, 6);
      try {
        localStorage.setItem(RECENT_PASSES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleSelectTemplate = (templateId: TemplateId) => {
    const tpl = builderTemplates.find((t) => t.id === templateId);
    setBiodata((prev) => ({
      ...prev,
      templateId,
      emblem: tpl ? tpl.defaultEmblem : prev.emblem,
      invocation: tpl ? tpl.defaultInvocation : prev.invocation,
      documentTitle: tpl ? tpl.defaultTitle : prev.documentTitle,
      photoShape: tpl?.defaultPhotoShape ?? prev.photoShape,
      accentColorOverride: '',
    }));
  };

  const handleAdminUseTemplate = (tpl: TemplateConfig) => {
    setAdminLoadedTemplates((prev) => [
      tpl,
      ...prev.filter((item) => item.id !== tpl.id),
    ]);
    setBiodata((prev) => ({
      ...prev,
      templateId: tpl.id,
      emblem: tpl.defaultEmblem,
      invocation: tpl.defaultInvocation,
      documentTitle: tpl.defaultTitle,
      photoShape: tpl.defaultPhotoShape ?? prev.photoShape,
      accentColorOverride: '',
    }));
    const el = document.getElementById('builder');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLoadExistingRecord = (record: SavedBiodataRecord) => {
    setActiveRecord(record);
    setBiodata({ ...DEFAULT_BIODATA, ...record.biodata });
    rememberPassCode(record.passCode);
    const el = document.getElementById('builder');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#0D0D0D]">
      <Navbar onOpenExisting={() => setExistingOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenExisting={() => setExistingOpen(true)} />

        <TemplateShowcase
          templates={publicTemplates}
          selectedTemplateId={biodata.templateId}
          onSelectTemplate={handleSelectTemplate}
        />

        <BiodataBuilder
          templates={builderTemplates}
          biodata={biodata}
          onChange={setBiodata}
          activeRecord={activeRecord}
          onUpdateRecord={(rec) => {
            setActiveRecord(rec);
            if (rec) rememberPassCode(rec.passCode);
          }}
          onOpenPreviewConfirm={() => setPreviewConfirmOpen(true)}
          onOpenExisting={() => setExistingOpen(true)}
        />

        <PricingAndFooter
          onOpenExisting={() => setExistingOpen(true)}
          onOpenAdminStudio={() => setAdminStudioOpen(true)}
        />
      </main>

      <PreviewConfirmModal
        isOpen={previewConfirmOpen}
        onClose={() => setPreviewConfirmOpen(false)}
        biodata={biodata}
        templates={builderTemplates}
        activeRecord={activeRecord}
        onSavedRecord={(rec) => {
          setActiveRecord(rec);
          rememberPassCode(rec.passCode);
        }}
      />

      <ExistingBiodataModal
        isOpen={existingOpen}
        onClose={() => setExistingOpen(false)}
        recentPasses={recentPasses}
        onLoadRecord={handleLoadExistingRecord}
      />

      <AdminTemplateStudioModal
        isOpen={adminStudioOpen}
        onClose={() => setAdminStudioOpen(false)}
        onTemplatesUpdated={loadPublicTemplates}
        onUseTemplateInBuilder={handleAdminUseTemplate}
      />
    </div>
  );
}
