import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import nodemailer from 'nodemailer';
import {
  loginSchema,
  categorySchema,
  commercialItemSchema,
  homeInteriorSchema,
  contactSettingsSchema,
  heroSlideSchema,
  whyChooseUsSectionSchema,
  pillarSchema,
  footerSettingsSchema,
  aboutSettingsSchema,
} from '@kannan/database';
import { createStore, verifyPassword } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOADS_DIR = path.resolve(__dirname, '../uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const PORT = Number(process.env.PORT || 4000);
const SESSION_SECRET = process.env.SESSION_SECRET || 'kannan-dev-session-secret-change-in-prod';

function signToken(payload) {
  const body = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  if (sig !== expected) return null;
  const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  if (!parsed.exp || parsed.exp < Date.now()) return null;
  return parsed;
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

const store = createStore();

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  const session = verifyToken(token);
  if (!session || session.role !== 'admin') {
    return res.status(401).json({ error: 'Unauthorized: admin access required' });
  }
  req.user = session;
  return next();
}

// Health
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid credentials' });
  }
  const user = await store.findUserByEmail(parsed.data.email);
  if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  const token = signToken({ id: user.id, email: user.email, name: user.name, role: user.role });
  return res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });
});

app.get('/api/auth/me', requireAdmin, (req, res) => {
  return res.json({ user: req.user });
});

app.post('/api/auth/logout', (_req, res) => {
  return res.json({ ok: true });
});

// Categories CRUD
app.get('/api/categories', async (_req, res) => {
  const categories = await store.getCategories();
  res.json(categories);
});

app.post('/api/categories', requireAdmin, async (req, res) => {
  const parsed = categorySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const created = await store.createCategory(parsed.data);
  res.status(201).json(created);
});

app.put('/api/categories/reorder', requireAdmin, async (req, res) => {
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds array required' });
  const updated = await store.reorderCategories(orderedIds);
  res.json(updated);
});

app.put('/api/categories/:id', requireAdmin, async (req, res) => {
  const parsed = categorySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const updated = await store.updateCategory(req.params.id, parsed.data);
  if (!updated) return res.status(404).json({ error: 'Category not found' });
  res.json(updated);
});

app.delete('/api/categories/:id', requireAdmin, async (req, res) => {
  await store.deleteCategory(req.params.id);
  res.json({ ok: true });
});

// Commercial Items CRUD
app.get('/api/commercial-items', async (_req, res) => {
  const items = await store.getCommercialItems();
  res.json(items);
});

app.post('/api/commercial-items', requireAdmin, async (req, res) => {
  const parsed = commercialItemSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const created = await store.createCommercialItem(parsed.data);
  res.status(201).json(created);
});

app.put('/api/commercial-items/:id', requireAdmin, async (req, res) => {
  const parsed = commercialItemSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const updated = await store.updateCommercialItem(req.params.id, parsed.data);
  if (!updated) return res.status(404).json({ error: 'Item not found' });
  res.json(updated);
});

app.delete('/api/commercial-items/:id', requireAdmin, async (req, res) => {
  await store.deleteCommercialItem(req.params.id);
  res.json({ ok: true });
});

// Home Interiors CRUD
app.get('/api/home-interiors', async (_req, res) => {
  const items = await store.getHomeInteriors();
  res.json(items);
});

app.post('/api/home-interiors', requireAdmin, async (req, res) => {
  const parsed = homeInteriorSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const created = await store.createHomeInterior(parsed.data);
  res.status(201).json(created);
});

app.put('/api/home-interiors/reorder', requireAdmin, async (req, res) => {
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds array required' });
  const updated = await store.reorderHomeInteriors(orderedIds);
  res.json(updated);
});

app.put('/api/home-interiors/:id', requireAdmin, async (req, res) => {
  const parsed = homeInteriorSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const updated = await store.updateHomeInterior(req.params.id, parsed.data);
  if (!updated) return res.status(404).json({ error: 'Home interior item not found' });
  res.json(updated);
});

app.delete('/api/home-interiors/:id', requireAdmin, async (req, res) => {
  await store.deleteHomeInterior(req.params.id);
  res.json({ ok: true });
});

// Contact Settings CRUD
app.get('/api/contact', async (_req, res) => {
  const contact = await store.getContact();
  res.json(contact);
});

app.put('/api/contact', requireAdmin, async (req, res) => {
  const parsed = contactSettingsSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const updated = await store.updateContact(parsed.data);
  res.json(updated);
});

// Hero Slides CRUD
app.get('/api/hero-slides', async (_req, res) => {
  res.json(await store.getHeroSlides());
});

app.post('/api/hero-slides', requireAdmin, async (req, res) => {
  const parsed = heroSlideSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  res.status(201).json(await store.createHeroSlide(parsed.data));
});

app.put('/api/hero-slides/reorder', requireAdmin, async (req, res) => {
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds array required' });
  res.json(await store.reorderHeroSlides(orderedIds));
});

app.put('/api/hero-slides/:id', requireAdmin, async (req, res) => {
  const parsed = heroSlideSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const updated = await store.updateHeroSlide(req.params.id, parsed.data);
  if (!updated) return res.status(404).json({ error: 'Hero slide not found' });
  res.json(updated);
});

app.delete('/api/hero-slides/:id', requireAdmin, async (req, res) => {
  await store.deleteHeroSlide(req.params.id);
  res.json({ ok: true });
});

// Why Choose Us & Pillars CRUD
app.get('/api/why-choose-us', async (_req, res) => {
  res.json(await store.getWhyChooseUs());
});

app.put('/api/why-choose-us', requireAdmin, async (req, res) => {
  const parsed = whyChooseUsSectionSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  res.json(await store.updateWhyChooseUs(parsed.data));
});

app.post('/api/pillars', requireAdmin, async (req, res) => {
  const parsed = pillarSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  res.status(201).json(await store.createPillar(parsed.data));
});

app.put('/api/pillars/reorder', requireAdmin, async (req, res) => {
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds array required' });
  res.json(await store.reorderPillars(orderedIds));
});

app.put('/api/pillars/:id', requireAdmin, async (req, res) => {
  const parsed = pillarSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const updated = await store.updatePillar(req.params.id, parsed.data);
  if (!updated) return res.status(404).json({ error: 'Pillar not found' });
  res.json(updated);
});

app.delete('/api/pillars/:id', requireAdmin, async (req, res) => {
  await store.deletePillar(req.params.id);
  res.json({ ok: true });
});

// Footer Settings
app.get('/api/footer', async (_req, res) => {
  res.json(await store.getFooter());
});

app.put('/api/footer', requireAdmin, async (req, res) => {
  const parsed = footerSettingsSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  res.json(await store.updateFooter(parsed.data));
});

// About Page Settings
app.get('/api/about', async (_req, res) => {
  res.json(await store.getAbout());
});

app.put('/api/about', requireAdmin, async (req, res) => {
  const parsed = aboutSettingsSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  res.json(await store.updateAbout(parsed.data));
});

// Home Interior Categories
app.get('/api/home-interior-categories', async (_req, res) => {
  res.json(await store.getHomeInteriorCategories());
});

app.post('/api/home-interior-categories', requireAdmin, async (req, res) => {
  const parsed = categorySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  res.status(201).json(await store.createHomeInteriorCategory(parsed.data));
});

app.put('/api/home-interior-categories/reorder', requireAdmin, async (req, res) => {
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds array required' });
  res.json(await store.reorderHomeInteriorCategories(orderedIds));
});

app.put('/api/home-interior-categories/:id', requireAdmin, async (req, res) => {
  const parsed = categorySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  const updated = await store.updateHomeInteriorCategory(req.params.id, parsed.data);
  if (!updated) return res.status(404).json({ error: 'Category not found' });
  res.json(updated);
});

app.delete('/api/home-interior-categories/:id', requireAdmin, async (req, res) => {
  await store.deleteHomeInteriorCategory(req.params.id);
  res.json({ ok: true });
});

// Customer Feedbacks
app.get('/api/feedback', async (_req, res) => {
  res.json(await store.getFeedbacks());
});

app.post('/api/feedback', async (req, res) => {
  const { name = '', phone = '', rating = 5, message = '' } = req.body || {};
  if (!String(name).trim() || !String(message).trim()) {
    return res.status(400).json({ error: 'Name and feedback message are required.' });
  }
  const created = await store.createFeedback({ name, phone, rating, message });
  res.status(201).json(created);
});

app.put('/api/feedback/reorder', requireAdmin, async (req, res) => {
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds array required' });
  res.json(await store.reorderFeedbacks(orderedIds));
});

app.delete('/api/feedback/:id', requireAdmin, async (req, res) => {
  await store.deleteFeedback(req.params.id);
  res.json({ ok: true });
});

// Home Collections ("What We Make")
app.get('/api/home-collections', async (_req, res) => {
  res.json(await store.getHomeCollections());
});

app.post('/api/home-collections', requireAdmin, async (req, res) => {
  res.status(201).json(await store.createHomeCollection(req.body || {}));
});

app.put('/api/home-collections/reorder', requireAdmin, async (req, res) => {
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds array required' });
  res.json(await store.reorderHomeCollections(orderedIds));
});

app.put('/api/home-collections/:id', requireAdmin, async (req, res) => {
  const updated = await store.updateHomeCollection(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ error: 'Collection not found' });
  res.json(updated);
});

app.delete('/api/home-collections/:id', requireAdmin, async (req, res) => {
  await store.deleteHomeCollection(req.params.id);
  res.json({ ok: true });
});

// Enquiry Email Delivery (Resend API primary, SMTP fallback)
const ENQUIRY_TO =
  process.env.ENQUIRY_TO || 'shrikannanindustries@gmail.com, info@shrikannanindustries.com';

app.post('/api/enquiries', async (req, res) => {
  const { name = '', contact = '', category = '', materialNotes = '', message = '' } = req.body || {};
  if (!String(name).trim() || !String(contact).trim()) {
    return res.status(400).json({ error: 'Name and phone/email are required.' });
  }

  const subject = `New Custom Enquiry: ${category || 'General'} — ${name}`;
  const textBody = [
    `New Website Enquiry — Shri Kannan Industries`,
    ``,
    `Name: ${name}`,
    `Phone / Email: ${contact}`,
    `Category: ${category || 'Not specified'}`,
    `Preferred Material / Colour: ${materialNotes || 'Not specified'}`,
    `Project Details / Dimensions:`,
    `${message || 'None'}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:sans-serif;max-width:600px;color:#2C2A27;">
      <h2 style="color:#14769B;margin-bottom:4px;">New Custom Enquiry</h2>
      <p style="color:#5C564E;margin-top:0;">Shri Kannan Industries &amp; K Associates Interior</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">
        <tr><td style="padding:8px 0;font-weight:600;width:180px;">Name</td><td style="padding:8px 0;">${String(name)}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Phone / Email</td><td style="padding:8px 0;">${String(contact)}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Category</td><td style="padding:8px 0;">${String(category || 'Not specified')}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Material / Colour</td><td style="padding:8px 0;">${String(materialNotes || 'Not specified')}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;vertical-align:top;">Project Details</td><td style="padding:8px 0;white-space:pre-line;">${String(message || 'None')}</td></tr>
      </table>
    </div>
  `;

  const recipients = ENQUIRY_TO.split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  // 1. Primary: Resend API
  if (process.env.RESEND_API_KEY) {
    try {
      const from =
        process.env.RESEND_FROM || 'Shri Kannan Industries <onboarding@resend.dev>';
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: recipients,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        console.error('[enquiry] Resend error:', response.status, data);
        return res
          .status(500)
          .json({ error: data.message || 'Unable to send enquiry email right now.' });
      }
      return res.status(200).json({ ok: true, emailed: true, provider: 'resend', id: data.id });
    } catch (err) {
      console.error('[enquiry] Resend request failed:', err);
      return res
        .status(500)
        .json({ error: 'Unable to send enquiry email right now. Please call us directly.' });
    }
  }

  // 2. Fallback: SMTP (Nodemailer)
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || smtpUser || 'info@shrikannanindustries.com';

  if (!smtpUser || !smtpPass) {
    console.warn('[enquiry] Neither RESEND_API_KEY nor SMTP configured; logged enquiry:', {
      name,
      contact,
      category,
      materialNotes,
      message,
    });
    return res.status(200).json({ ok: true, emailed: false });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `"Shri Kannan Industries Website" <${smtpFrom}>`,
      to: ENQUIRY_TO,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return res.status(200).json({ ok: true, emailed: true, provider: 'smtp' });
  } catch (err) {
    console.error('[enquiry] Failed to send email:', err);
    return res.status(500).json({ error: 'Unable to send enquiry email right now. Please call us directly.' });
  }
});

// Image Upload
app.post('/api/upload', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image file provided' });
  return res.status(201).json({ url: `/uploads/${req.file.filename}` });
});

store.init().then((mode) => {
  app.listen(PORT, () => {
    console.log(`@kannan/api running on http://localhost:${PORT} (storage: ${mode})`);
  });
});
