import 'dotenv/config';
import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import type {
  BiodataFormData,
  EditHistoryEntry,
  SavedBiodataRecord,
  TemplateConfig,
} from './src/types/biodata.ts';

const PORT = Number(process.env.PORT || 3000);
const ADMIN_PIN = process.env.ADMIN_PIN || 'vivah2026';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'biodatas.json');
const TEMPLATES_FILE = path.join(DATA_DIR, 'templates.json');

interface DatabaseStore {
  records: Record<string, SavedBiodataRecord>;
}

interface CustomTemplatesStore {
  templates: TemplateConfig[];
  hiddenBuiltInIds?: string[];
}

async function ensureDb(): Promise<DatabaseStore> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseStore;
    if (!parsed || typeof parsed.records !== 'object') {
      return { records: {} };
    }
    return parsed;
  } catch {
    const empty: DatabaseStore = { records: {} };
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(empty, null, 2), 'utf-8');
    return empty;
  }
}

async function saveDb(store: DatabaseStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function generatePassCode(existing: Record<string, SavedBiodataRecord>): string {
  for (let i = 0; i < 10; i++) {
    const code = `VVH-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    if (!existing[code]) return code;
  }
  return `VVH-${Date.now().toString(36).toUpperCase()}`;
}

async function ensureTemplatesDb(): Promise<CustomTemplatesStore> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(TEMPLATES_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as CustomTemplatesStore;
    if (!parsed || !Array.isArray(parsed.templates)) {
      return { templates: [], hiddenBuiltInIds: [] };
    }
    return {
      templates: parsed.templates,
      hiddenBuiltInIds: Array.isArray(parsed.hiddenBuiltInIds) ? parsed.hiddenBuiltInIds : [],
    };
  } catch {
    const empty: CustomTemplatesStore = { templates: [], hiddenBuiltInIds: [] };
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(TEMPLATES_FILE, JSON.stringify(empty, null, 2), 'utf-8');
    return empty;
  }
}

async function saveTemplatesDb(store: CustomTemplatesStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(TEMPLATES_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function isAuthorizedAdmin(req: express.Request): boolean {
  const pin = req.header('x-admin-pin') || '';
  return pin === ADMIN_PIN;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Direct project ZIP download with attachment header
  app.get('/vivah-biodata-builder.zip', (_req, res) => {
    const zipPath = path.resolve(process.cwd(), 'public', 'vivah-biodata-builder.zip');
    res.download(zipPath, 'vivah-biodata-builder.zip', (err) => {
      if (err && !res.headersSent) {
        res.status(404).json({ error: 'Project ZIP not found.' });
      }
    });
  });

  // Standalone HTML/CSS/JS/Bootstrap ZIP download & live static preview
  app.get('/vivah-html-bootstrap.zip', (_req, res) => {
    const zipPath = path.resolve(process.cwd(), 'public', 'vivah-html-bootstrap.zip');
    res.download(zipPath, 'vivah-html-bootstrap.zip', (err) => {
      if (err && !res.headersSent) {
        res.status(404).json({ error: 'HTML/Bootstrap ZIP not found.' });
      }
    });
  });
  app.use('/html-site', express.static(path.resolve(process.cwd(), 'vivah-html-bootstrap')));

  // Public custom templates (strictly excludes private/hidden templates)
  app.get('/api/templates', async (_req, res) => {
    try {
      const store = await ensureTemplatesDb();
      const publicOnly = store.templates.filter((t) => t.isPublic === true);
      res.json({
        templates: publicOnly,
        hiddenBuiltInIds: store.hiddenBuiltInIds ?? [],
      });
    } catch {
      res.status(500).json({ error: 'Unable to load templates.' });
    }
  });

  // Verify admin PIN for hidden Template Studio
  app.post('/api/admin/verify', (req, res) => {
    const body = req.body as { pin?: string };
    if ((body.pin || '') === ADMIN_PIN) {
      res.json({ ok: true });
      return;
    }
    res.status(401).json({ error: 'Invalid Admin PIN.' });
  });

  // Admin: list all custom templates (including private ones hidden from public)
  app.get('/api/admin/templates', async (req, res) => {
    if (!isAuthorizedAdmin(req)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    const store = await ensureTemplatesDb();
    res.json({
      templates: store.templates,
      hiddenBuiltInIds: store.hiddenBuiltInIds ?? [],
    });
  });

  // Admin: hide/remove or restore a built-in template from public view
  app.post('/api/admin/built-in/:id/visibility', async (req, res) => {
    if (!isAuthorizedAdmin(req)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    try {
      const body = req.body as { visible?: boolean };
      const store = await ensureTemplatesDb();
      const current = new Set(store.hiddenBuiltInIds ?? []);
      if (body.visible) {
        current.delete(req.params.id);
      } else {
        current.add(req.params.id);
      }
      store.hiddenBuiltInIds = Array.from(current);
      await saveTemplatesDb(store);
      res.json({ hiddenBuiltInIds: store.hiddenBuiltInIds });
    } catch {
      res.status(500).json({ error: 'Failed to update built-in template visibility.' });
    }
  });

  // Admin: add a new template (defaults to private / hidden from public unless isPublic: true)
  app.post('/api/admin/templates', async (req, res) => {
    if (!isAuthorizedAdmin(req)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    try {
      const body = req.body as Partial<TemplateConfig>;
      if (!body.name?.trim()) {
        res.status(400).json({ error: 'Template name is required.' });
        return;
      }

      const store = await ensureTemplatesDb();
      const slug = body.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const id = `custom-${slug || 'theme'}-${crypto.randomBytes(2).toString('hex')}`;

      const newTemplate: TemplateConfig = {
        id,
        name: body.name.trim(),
        subtitle: body.subtitle?.trim() || 'Custom Royal Theme',
        badge: body.badge?.trim() || 'Custom',
        category:
          body.category === 'royal' || body.category === 'modern' || body.category === 'traditional'
            ? body.category
            : 'royal',
        description:
          body.description?.trim() || 'Custom designed matrimonial biodata template.',
        primaryColor: body.primaryColor || '#800020',
        secondaryColor: body.secondaryColor || '#D4AF37',
        surfaceTint: body.surfaceTint || '#FDFBF7',
        borderColor: body.borderColor || body.primaryColor || '#800020',
        defaultInvocation: body.defaultInvocation ?? '॥ श्री गणेशाय नमः ॥',
        defaultTitle: body.defaultTitle?.trim() || 'BIODATA',
        defaultEmblem: body.defaultEmblem ?? 'none',
        borderStyle: body.borderStyle ?? (body.isReadyMade ? 'none' : 'ornate'),
        showOmWatermark: body.showOmWatermark ?? false,
        isPublic: body.isPublic === true, // Hidden from public by default
        isCustom: true,
        isReadyMade: Boolean(body.isReadyMade),
        backgroundImageUrl: body.backgroundImageUrl || '',
        createdAt: new Date().toISOString(),
      };

      store.templates.unshift(newTemplate);
      await saveTemplatesDb(store);
      res.json({ template: newTemplate });
    } catch (err) {
      console.error('Create custom template error:', err);
      res.status(500).json({ error: 'Failed to create template.' });
    }
  });

  // Admin: toggle visibility or update custom template
  app.patch('/api/admin/templates/:id', async (req, res) => {
    if (!isAuthorizedAdmin(req)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    try {
      const store = await ensureTemplatesDb();
      const idx = store.templates.findIndex((t) => t.id === req.params.id);
      if (idx === -1) {
        res.status(404).json({ error: 'Template not found.' });
        return;
      }
      const patch = req.body as Partial<TemplateConfig>;
      store.templates[idx] = {
        ...store.templates[idx],
        ...patch,
        id: store.templates[idx].id,
        isCustom: true,
      };
      await saveTemplatesDb(store);
      res.json({ template: store.templates[idx] });
    } catch {
      res.status(500).json({ error: 'Failed to update template.' });
    }
  });

  // Admin: delete custom template
  app.delete('/api/admin/templates/:id', async (req, res) => {
    if (!isAuthorizedAdmin(req)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    try {
      const store = await ensureTemplatesDb();
      store.templates = store.templates.filter((t) => t.id !== req.params.id);
      await saveTemplatesDb(store);
      res.json({ ok: true });
    } catch {
      res.status(500).json({ error: 'Failed to delete template.' });
    }
  });

  // Save or update biodata for free & issue a Pass Code for future editing
  app.post('/api/biodatas/save', async (req, res) => {
    try {
      const body = req.body as {
        biodata?: BiodataFormData;
        existingPassCode?: string;
      };

      const biodata = body.biodata;
      if (!biodata || !biodata.fullName || !biodata.fullName.trim()) {
        res.status(400).json({ error: 'Please enter Full Name before saving.' });
        return;
      }

      const store = await ensureDb();
      const now = new Date().toISOString();
      const existingCode = body.existingPassCode?.trim().toUpperCase();

      if (existingCode && store.records[existingCode]) {
        const existing = store.records[existingCode];
        const historyEntry: EditHistoryEntry = {
          timestamp: now,
          action: 'edited_and_downloaded',
          templateId: biodata.templateId,
          note: 'Updated & downloaded clean A4 biodata',
        };
        const updated: SavedBiodataRecord = {
          ...existing,
          updatedAt: now,
          biodata,
          history: [historyEntry, ...existing.history].slice(0, 25),
        };
        store.records[existingCode] = updated;
        await saveDb(store);
        res.json({ record: updated });
        return;
      }

      const passCode = generatePassCode(store.records);
      const initialHistory: EditHistoryEntry = {
        timestamp: now,
        action: 'created',
        templateId: biodata.templateId,
        note: 'Created & downloaded clean A4 biodata',
      };

      const record: SavedBiodataRecord = {
        passCode,
        plan: 'edit3_200',
        amountPaid: 0,
        downloadsRemaining: 999,
        editsRemaining: 999,
        maxEdits: 999,
        paymentMethod: 'upi',
        transactionId: 'FREE',
        createdAt: now,
        updatedAt: now,
        biodata,
        history: [initialHistory],
      };

      store.records[passCode] = record;
      await saveDb(store);
      res.json({ record });
    } catch (err) {
      console.error('Save biodata error:', err);
      res.status(500).json({ error: 'Unable to save biodata right now.' });
    }
  });

  // Lookup existing biodata by Pass Code
  app.get('/api/biodatas/:passCode', async (req, res) => {
    try {
      const code = req.params.passCode.trim().toUpperCase();
      const store = await ensureDb();
      const record = store.records[code];
      if (!record) {
        res.status(404).json({ error: 'No biodata found for that Pass Code.' });
        return;
      }
      res.json({ record });
    } catch (err) {
      console.error('Lookup error:', err);
      res.status(500).json({ error: 'Unable to fetch biodata record.' });
    }
  });

  // Lookup existing biodatas by phone number or Pass Code
  app.post('/api/biodatas/lookup', async (req, res) => {
    try {
      const body = req.body as { query?: string };
      const q = (body.query ?? '').trim();
      if (!q) {
        res.status(400).json({ error: 'Enter a Pass Code or phone number.' });
        return;
      }

      const store = await ensureDb();
      const upper = q.toUpperCase();
      const normalizedDigits = q.replace(/\D/g, '');

      const matches = Object.values(store.records).filter((rec) => {
        if (rec.passCode === upper) return true;
        if (normalizedDigits.length >= 6) {
          const recPhone = (rec.biodata.contactPhone || '').replace(/\D/g, '');
          const parentPhone = (rec.biodata.parentPhone || '').replace(/\D/g, '');
          return (
            (recPhone && recPhone.includes(normalizedDigits)) ||
            (parentPhone && parentPhone.includes(normalizedDigits))
          );
        }
        return false;
      });

      res.json({ records: matches });
    } catch (err) {
      console.error('Lookup search error:', err);
      res.status(500).json({ error: 'Lookup failed.' });
    }
  });



  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vivah server listening on http://localhost:${PORT}`);
  });
}

startServer();
