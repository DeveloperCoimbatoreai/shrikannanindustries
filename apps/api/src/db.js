import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import {
  SEED_CATEGORIES,
  SEED_COMMERCIAL_ITEMS,
  SEED_CONTACT_SETTINGS,
  SEED_HOME_INTERIORS,
  SEED_HERO_SLIDES,
  SEED_WHY_CHOOSE_US,
  SEED_PILLARS,
  SEED_FOOTER_SETTINGS,
  SEED_ABOUT_SETTINGS,
  SEED_HOME_INTERIOR_CATEGORIES,
  SEED_HOME_COLLECTIONS,
} from '@kannan/database';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const SCHEMA_PATH = path.resolve(__dirname, '../../../packages/database/schema.sql');

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const hash = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  return hash.length === keyBuf.length && crypto.timingSafeEqual(hash, keyBuf);
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const DEFAULT_ADMIN = {
  id: 1,
  email: process.env.ADMIN_EMAIL || 'admin@kannanfurniture.com',
  password_hash: hashPassword(process.env.ADMIN_PASSWORD || 'Admin@1234'),
  name: 'Shri Kannan Admin',
  role: 'admin',
};

class JsonStore {
  constructor() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(STORE_PATH)) {
      const initial = {
        users: [DEFAULT_ADMIN],
        categories: [...SEED_CATEGORIES],
        commercial_items: SEED_COMMERCIAL_ITEMS.map((i) => ({ ...i, is_active: true })),
        home_interiors: [...SEED_HOME_INTERIORS],
        home_interior_categories: [...SEED_HOME_INTERIOR_CATEGORIES],
        home_collections: [...SEED_HOME_COLLECTIONS],
        feedbacks: [
          {
            id: 1,
            name: 'Karthik Subramanian',
            rating: 5,
            message: 'Clean factory finish on our modular kitchen and wardrobes. Delivered right on schedule.',
            created_at: new Date().toISOString(),
          },
          {
            id: 2,
            name: 'Meenakshi Sundaram',
            rating: 5,
            message: 'Sturdy office workstations and conference table built to our exact floor plan. Great value for money.',
            created_at: new Date().toISOString(),
          },
        ],
        hero_slides: [...SEED_HERO_SLIDES],
        why_choose_us_section: { ...SEED_WHY_CHOOSE_US },
        pillars: [...SEED_PILLARS],
        footer_settings: { ...SEED_FOOTER_SETTINGS },
        about_settings: { ...SEED_ABOUT_SETTINGS },
        contact_settings: { ...SEED_CONTACT_SETTINGS },
      };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2));
    }
  }

  read() {
    const db = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
    let dirty = false;
    if (!Array.isArray(db.home_interiors)) {
      db.home_interiors = [...SEED_HOME_INTERIORS];
      dirty = true;
    }
    if (!Array.isArray(db.home_interior_categories)) {
      db.home_interior_categories = [...SEED_HOME_INTERIOR_CATEGORIES];
      dirty = true;
    }
    if (!Array.isArray(db.home_collections)) {
      db.home_collections = [...SEED_HOME_COLLECTIONS];
      dirty = true;
    }
    if (!Array.isArray(db.feedbacks)) {
      db.feedbacks = [
        {
          id: 1,
          name: 'Karthik Subramanian',
          rating: 5,
          message: 'Clean factory finish on our modular kitchen and wardrobes. Delivered right on schedule.',
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          name: 'Meenakshi Sundaram',
          rating: 5,
          message: 'Sturdy office workstations and conference table built to our exact floor plan. Great value for money.',
          created_at: new Date().toISOString(),
        },
      ];
      dirty = true;
    }
    if (!Array.isArray(db.hero_slides)) {
      db.hero_slides = [...SEED_HERO_SLIDES];
      dirty = true;
    }
    if (!db.why_choose_us_section) {
      db.why_choose_us_section = { ...SEED_WHY_CHOOSE_US };
      dirty = true;
    }
    if (!Array.isArray(db.pillars)) {
      db.pillars = [...SEED_PILLARS];
      dirty = true;
    }
    if (!db.footer_settings) {
      db.footer_settings = { ...SEED_FOOTER_SETTINGS };
      dirty = true;
    }
    if (!db.about_settings) {
      db.about_settings = { ...SEED_ABOUT_SETTINGS };
      dirty = true;
    }
    if (dirty) this.write(db);
    return db;
  }

  write(data) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
  }

  async init() {
    return 'json-fallback';
  }

  async findUserByEmail(email) {
    const db = this.read();
    return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  async getCategories() {
    const db = this.read();
    return [...db.categories].sort((a, b) => a.sort_order - b.sort_order);
  }

  async createCategory({ name, sort_order }) {
    const db = this.read();
    const nextId = Math.max(0, ...db.categories.map((c) => c.id)) + 1;
    const item = {
      id: nextId,
      name,
      slug: slugify(name),
      sort_order: sort_order ?? db.categories.length,
    };
    db.categories.push(item);
    this.write(db);
    return item;
  }

  async updateCategory(id, { name, sort_order }) {
    const db = this.read();
    const cat = db.categories.find((c) => c.id === Number(id));
    if (!cat) return null;
    const oldName = cat.name;
    cat.name = name;
    cat.slug = slugify(name);
    if (typeof sort_order === 'number') cat.sort_order = sort_order;
    // Keep commercial items synced when category is renamed
    db.commercial_items.forEach((it) => {
      if (it.category_id === cat.id || it.category_name === oldName) {
        it.category_name = name;
      }
    });
    this.write(db);
    return cat;
  }

  async reorderCategories(orderedIds) {
    const db = this.read();
    orderedIds.forEach((id, index) => {
      const cat = db.categories.find((c) => c.id === Number(id));
      if (cat) cat.sort_order = index;
    });
    this.write(db);
    return this.getCategories();
  }

  async deleteCategory(id) {
    const db = this.read();
    db.categories = db.categories.filter((c) => c.id !== Number(id));
    this.write(db);
    return true;
  }

  async getCommercialItems() {
    const db = this.read();
    return [...db.commercial_items].sort((a, b) => a.sort_order - b.sort_order);
  }

  async createCommercialItem(payload) {
    const db = this.read();
    const nextId = Math.max(0, ...db.commercial_items.map((i) => i.id)) + 1;
    const matchedCat = db.categories.find((c) => c.name === payload.category_name);
    const item = {
      id: nextId,
      category_id: matchedCat?.id ?? payload.category_id ?? null,
      category_name: payload.category_name || '',
      header_text: payload.header_text || '',
      show_category_text: Boolean(payload.show_category_text),
      show_header_text: Boolean(payload.show_header_text),
      title: payload.title || '',
      description: payload.description || '',
      image_url: payload.image_url || '',
      image_placement: payload.image_placement || 'cover',
      is_active: payload.is_active !== false,
      sort_order: payload.sort_order ?? db.commercial_items.length,
      created_at: new Date().toISOString(),
    };
    db.commercial_items.push(item);
    this.write(db);
    return item;
  }

  async updateCommercialItem(id, payload) {
    const db = this.read();
    const idx = db.commercial_items.findIndex((i) => i.id === Number(id));
    if (idx === -1) return null;
    const matchedCat = db.categories.find((c) => c.name === payload.category_name);
    db.commercial_items[idx] = {
      ...db.commercial_items[idx],
      ...payload,
      id: Number(id),
      category_id: matchedCat?.id ?? db.commercial_items[idx].category_id,
    };
    this.write(db);
    return db.commercial_items[idx];
  }

  async deleteCommercialItem(id) {
    const db = this.read();
    db.commercial_items = db.commercial_items.filter((i) => i.id !== Number(id));
    this.write(db);
    return true;
  }

  async getHomeInteriors() {
    const db = this.read();
    return [...db.home_interiors].sort((a, b) => a.sort_order - b.sort_order);
  }

  async createHomeInterior(payload) {
    const db = this.read();
    const nextId = Math.max(0, ...db.home_interiors.map((i) => i.id)) + 1;
    const item = {
      id: nextId,
      category: payload.category || '',
      title: payload.title || '',
      image_url: payload.image_url || '',
      span: payload.span || 'md:col-span-1',
      is_active: payload.is_active !== false,
      sort_order: payload.sort_order ?? db.home_interiors.length,
      created_at: new Date().toISOString(),
    };
    db.home_interiors.push(item);
    this.write(db);
    return item;
  }

  async updateHomeInterior(id, payload) {
    const db = this.read();
    const idx = db.home_interiors.findIndex((i) => i.id === Number(id));
    if (idx === -1) return null;
    db.home_interiors[idx] = { ...db.home_interiors[idx], ...payload, id: Number(id) };
    this.write(db);
    return db.home_interiors[idx];
  }

  async reorderHomeInteriors(orderedIds) {
    const db = this.read();
    orderedIds.forEach((id, index) => {
      const item = db.home_interiors.find((i) => i.id === Number(id));
      if (item) item.sort_order = index;
    });
    this.write(db);
    return this.getHomeInteriors();
  }

  async deleteHomeInterior(id) {
    const db = this.read();
    db.home_interiors = db.home_interiors.filter((i) => i.id !== Number(id));
    this.write(db);
    return true;
  }

  async getContact() {
    return this.read().contact_settings;
  }

  async updateContact(payload) {
    const db = this.read();
    db.contact_settings = { ...db.contact_settings, ...payload, id: 1 };
    this.write(db);
    return db.contact_settings;
  }

  // Hero Slides
  async getHeroSlides() {
    const db = this.read();
    return [...db.hero_slides].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }

  async createHeroSlide(payload) {
    const db = this.read();
    const nextId = Math.max(0, ...db.hero_slides.map((s) => s.id)) + 1;
    const slide = {
      id: nextId,
      image_url: payload.image_url || '',
      alt_text: payload.alt_text || '',
      title: payload.title || '',
      description: payload.description || '',
      cta_label: payload.cta_label || '',
      cta_link: payload.cta_link || '',
      order: payload.order ?? db.hero_slides.length,
      is_active: payload.is_active !== false,
    };
    db.hero_slides.push(slide);
    this.write(db);
    return slide;
  }

  async updateHeroSlide(id, payload) {
    const db = this.read();
    const idx = db.hero_slides.findIndex((s) => s.id === Number(id));
    if (idx === -1) return null;
    db.hero_slides[idx] = { ...db.hero_slides[idx], ...payload, id: Number(id) };
    this.write(db);
    return db.hero_slides[idx];
  }

  async reorderHeroSlides(orderedIds) {
    const db = this.read();
    orderedIds.forEach((id, index) => {
      const s = db.hero_slides.find((x) => x.id === Number(id));
      if (s) s.order = index;
    });
    this.write(db);
    return this.getHeroSlides();
  }

  async deleteHeroSlide(id) {
    const db = this.read();
    db.hero_slides = db.hero_slides.filter((s) => s.id !== Number(id));
    this.write(db);
    return true;
  }

  // Why Choose Us & Pillars
  async getWhyChooseUs() {
    const db = this.read();
    const pillars = [...db.pillars].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return { section: db.why_choose_us_section, pillars };
  }

  async updateWhyChooseUs(payload) {
    const db = this.read();
    db.why_choose_us_section = { ...db.why_choose_us_section, ...payload };
    this.write(db);
    return db.why_choose_us_section;
  }

  async createPillar(payload) {
    const db = this.read();
    const nextId = Math.max(0, ...db.pillars.map((p) => p.id)) + 1;
    const order = payload.order ?? db.pillars.length;
    const item = {
      id: nextId,
      icon_name: payload.icon_name || 'compass',
      pillar_label: payload.pillar_label || `PILLAR 0${order + 1}`,
      stat_value: payload.stat_value || '',
      title: payload.title || '',
      description: payload.description || '',
      order,
      is_active: payload.is_active !== false,
    };
    db.pillars.push(item);
    this.write(db);
    return item;
  }

  async updatePillar(id, payload) {
    const db = this.read();
    const idx = db.pillars.findIndex((p) => p.id === Number(id));
    if (idx === -1) return null;
    db.pillars[idx] = { ...db.pillars[idx], ...payload, id: Number(id) };
    this.write(db);
    return db.pillars[idx];
  }

  async reorderPillars(orderedIds) {
    const db = this.read();
    orderedIds.forEach((id, index) => {
      const p = db.pillars.find((x) => x.id === Number(id));
      if (p) p.order = index;
    });
    this.write(db);
    return this.getWhyChooseUs();
  }

  async deletePillar(id) {
    const db = this.read();
    db.pillars = db.pillars.filter((p) => p.id !== Number(id));
    this.write(db);
    return true;
  }

  // Footer Settings
  async getFooter() {
    return this.read().footer_settings;
  }

  async updateFooter(payload) {
    const db = this.read();
    db.footer_settings = { ...db.footer_settings, ...payload };
    this.write(db);
    return db.footer_settings;
  }

  // About Settings
  async getAbout() {
    return this.read().about_settings;
  }

  async updateAbout(payload) {
    const db = this.read();
    db.about_settings = { ...db.about_settings, ...payload };
    this.write(db);
    return db.about_settings;
  }

  // Home Interior Categories
  async getHomeInteriorCategories() {
    return [...(this.read().home_interior_categories || [])].sort(
      (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id,
    );
  }

  async createHomeInteriorCategory({ name, sort_order }) {
    const db = this.read();
    const list = db.home_interior_categories || [];
    const nextId = list.reduce((m, c) => Math.max(m, Number(c.id) || 0), 0) + 1;
    const created = {
      id: nextId,
      name,
      slug: slugify(name),
      sort_order: sort_order ?? list.length,
    };
    db.home_interior_categories = [...list, created];
    this.write(db);
    return created;
  }

  async updateHomeInteriorCategory(id, { name, sort_order }) {
    const db = this.read();
    const list = db.home_interior_categories || [];
    const idx = list.findIndex((c) => String(c.id) === String(id));
    if (idx === -1) return null;
    const oldName = list[idx].name;
    list[idx] = {
      ...list[idx],
      name: name ?? list[idx].name,
      slug: name ? slugify(name) : list[idx].slug,
      sort_order: sort_order ?? list[idx].sort_order,
    };
    if (name && oldName !== name) {
      db.home_interiors = (db.home_interiors || []).map((it) =>
        it.category === oldName ? { ...it, category: name } : it,
      );
    }
    this.write(db);
    return list[idx];
  }

  async reorderHomeInteriorCategories(orderedIds) {
    const db = this.read();
    const map = new Map(orderedIds.map((id, i) => [String(id), i]));
    db.home_interior_categories = (db.home_interior_categories || []).map((c) => ({
      ...c,
      sort_order: map.has(String(c.id)) ? map.get(String(c.id)) : c.sort_order,
    }));
    this.write(db);
    return this.getHomeInteriorCategories();
  }

  async deleteHomeInteriorCategory(id) {
    const db = this.read();
    db.home_interior_categories = (db.home_interior_categories || []).filter(
      (c) => String(c.id) !== String(id),
    );
    this.write(db);
  }

  // Customer Feedbacks
  async getFeedbacks() {
    return [...(this.read().feedbacks || [])].sort(
      (a, b) => (a.sort_order ?? 9999) - (b.sort_order ?? 9999) || new Date(b.created_at || 0) - new Date(a.created_at || 0),
    );
  }

  async createFeedback({ name, phone = '', rating = 5, message }) {
    const db = this.read();
    const list = db.feedbacks || [];
    const nextId = list.reduce((m, f) => Math.max(m, Number(f.id) || 0), 0) + 1;
    const created = {
      id: nextId,
      name: String(name || '').trim(),
      phone: String(phone || '').trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      message: String(message || '').trim(),
      sort_order: 0,
      created_at: new Date().toISOString(),
    };
    db.feedbacks = [created, ...list.map((f, idx) => ({ ...f, sort_order: idx + 1 }))];
    this.write(db);
    return created;
  }

  async reorderFeedbacks(orderedIds) {
    const db = this.read();
    const map = new Map(orderedIds.map((id, i) => [String(id), i]));
    db.feedbacks = (db.feedbacks || []).map((f) => ({
      ...f,
      sort_order: map.has(String(f.id)) ? map.get(String(f.id)) : f.sort_order ?? 9999,
    }));
    this.write(db);
    return this.getFeedbacks();
  }

  async deleteFeedback(id) {
    const db = this.read();
    db.feedbacks = (db.feedbacks || []).filter((f) => String(f.id) !== String(id));
    this.write(db);
  }

  // Home Collections ("What We Make")
  async getHomeCollections() {
    return [...(this.read().home_collections || [])].sort(
      (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id,
    );
  }

  async createHomeCollection(payload) {
    const db = this.read();
    const list = db.home_collections || [];
    const nextId = list.reduce((m, c) => Math.max(m, Number(c.id) || 0), 0) + 1;
    const created = {
      id: nextId,
      title: String(payload.title || '').trim(),
      subtitle: String(payload.subtitle || '').trim(),
      image_url: String(payload.image_url || '').trim(),
      to: String(payload.to || '/commercial').trim(),
      span: payload.span || 'md:col-span-6',
      height: payload.height || 'h-[320px] md:h-[400px]',
      sort_order: payload.sort_order ?? list.length,
    };
    db.home_collections = [...list, created];
    this.write(db);
    return created;
  }

  async updateHomeCollection(id, payload) {
    const db = this.read();
    const list = db.home_collections || [];
    const idx = list.findIndex((c) => String(c.id) === String(id));
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...payload };
    this.write(db);
    return list[idx];
  }

  async reorderHomeCollections(orderedIds) {
    const db = this.read();
    const map = new Map(orderedIds.map((id, i) => [String(id), i]));
    db.home_collections = (db.home_collections || []).map((c) => ({
      ...c,
      sort_order: map.has(String(c.id)) ? map.get(String(c.id)) : c.sort_order ?? 0,
    }));
    this.write(db);
    return this.getHomeCollections();
  }

  async deleteHomeCollection(id) {
    const db = this.read();
    db.home_collections = (db.home_collections || []).filter(
      (c) => String(c.id) !== String(id),
    );
    this.write(db);
  }
}

class PostgresStore {
  constructor(connectionString) {
    this.pool = new pg.Pool({ connectionString });
  }

  async init() {
    const ddl = fs.readFileSync(SCHEMA_PATH, 'utf8');
    await this.pool.query(ddl);

    const { rows: users } = await this.pool.query('SELECT COUNT(*)::int AS count FROM users');
    if (users[0].count === 0) {
      await this.pool.query(
        'INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4)',
        [DEFAULT_ADMIN.email, DEFAULT_ADMIN.password_hash, DEFAULT_ADMIN.name, DEFAULT_ADMIN.role],
      );
    }

    const { rows: cats } = await this.pool.query('SELECT COUNT(*)::int AS count FROM categories');
    if (cats[0].count === 0) {
      for (const c of SEED_CATEGORIES) {
        await this.pool.query(
          'INSERT INTO categories (name, slug, sort_order) VALUES ($1, $2, $3)',
          [c.name, c.slug, c.sort_order],
        );
      }
    }

    const { rows: items } = await this.pool.query('SELECT COUNT(*)::int AS count FROM commercial_items');
    if (items[0].count === 0) {
      for (const it of SEED_COMMERCIAL_ITEMS) {
        await this.pool.query(
          `INSERT INTO commercial_items (category_name, header_text, title, description, image_url, sort_order)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [it.category_name, it.header_text, it.title, it.description, it.image_url, it.sort_order],
        );
      }
    }

    const { rows: contact } = await this.pool.query('SELECT COUNT(*)::int AS count FROM contact_settings');
    if (contact[0].count === 0) {
      const s = SEED_CONTACT_SETTINGS;
      await this.pool.query(
        `INSERT INTO contact_settings
         (id, address, phones, emails, catalogue_name, catalogue_url, factory_hours, google_maps_embed_url, google_maps_link, instagram_handle, instagram_url, facebook_name, facebook_url)
         VALUES (1, $1, $2::jsonb, $3::jsonb, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
        [
          s.address,
          JSON.stringify(s.phones),
          JSON.stringify(s.emails),
          s.catalogue_name,
          s.catalogue_url,
          s.factory_hours,
          s.google_maps_embed_url,
          s.google_maps_link,
          s.instagram_handle,
          s.instagram_url,
          s.facebook_name,
          s.facebook_url,
        ],
      );
    }

    return 'postgresql';
  }

  async findUserByEmail(email) {
    const { rows } = await this.pool.query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    return rows[0] || null;
  }

  async getCategories() {
    const { rows } = await this.pool.query('SELECT * FROM categories ORDER BY sort_order ASC, id ASC');
    return rows;
  }

  async createCategory({ name, sort_order = 0 }) {
    const { rows } = await this.pool.query(
      'INSERT INTO categories (name, slug, sort_order) VALUES ($1, $2, $3) RETURNING *',
      [name, slugify(name), sort_order],
    );
    return rows[0];
  }

  async updateCategory(id, { name, sort_order }) {
    const { rows: prev } = await this.pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    if (!prev[0]) return null;
    const { rows } = await this.pool.query(
      'UPDATE categories SET name = $1, slug = $2, sort_order = COALESCE($3, sort_order) WHERE id = $4 RETURNING *',
      [name, slugify(name), sort_order ?? null, id],
    );
    await this.pool.query('UPDATE commercial_items SET category_name = $1 WHERE category_name = $2', [
      name,
      prev[0].name,
    ]);
    return rows[0];
  }

  async reorderCategories(orderedIds) {
    for (let i = 0; i < orderedIds.length; i += 1) {
      await this.pool.query('UPDATE categories SET sort_order = $1 WHERE id = $2', [i, orderedIds[i]]);
    }
    return this.getCategories();
  }

  async deleteCategory(id) {
    await this.pool.query('DELETE FROM categories WHERE id = $1', [id]);
    return true;
  }

  async getCommercialItems() {
    const { rows } = await this.pool.query('SELECT * FROM commercial_items ORDER BY sort_order ASC, id ASC');
    return rows;
  }

  async createCommercialItem(p) {
    const { rows } = await this.pool.query(
      `INSERT INTO commercial_items (category_id, category_name, header_text, title, description, image_url, image_placement, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, COALESCE($8, 0)) RETURNING *`,
      [
        p.category_id ?? null,
        p.category_name || '',
        p.header_text || '',
        p.title || '',
        p.description || '',
        p.image_url || '',
        p.image_placement || 'cover',
        p.sort_order ?? 0,
      ],
    );
    return rows[0];
  }

  async updateCommercialItem(id, p) {
    const { rows } = await this.pool.query(
      `UPDATE commercial_items
       SET category_name = $1, header_text = $2, title = $3, description = $4, image_url = $5, image_placement = $6, updated_at = NOW()
       WHERE id = $7 RETURNING *`,
      [
        p.category_name || '',
        p.header_text || '',
        p.title || '',
        p.description || '',
        p.image_url || '',
        p.image_placement || 'cover',
        id,
      ],
    );
    return rows[0] || null;
  }

  async deleteCommercialItem(id) {
    await this.pool.query('DELETE FROM commercial_items WHERE id = $1', [id]);
    return true;
  }

  async getContact() {
    const { rows } = await this.pool.query('SELECT * FROM contact_settings WHERE id = 1');
    return rows[0];
  }

  async updateContact(p) {
    const { rows } = await this.pool.query(
      `UPDATE contact_settings
       SET address = $1, phones = $2::jsonb, emails = $3::jsonb,
           catalogue_name = $4, catalogue_url = $5, factory_hours = $6,
           google_maps_embed_url = $7, google_maps_link = $8,
           instagram_handle = $9, instagram_url = $10, facebook_name = $11, facebook_url = $12,
           updated_at = NOW()
       WHERE id = 1 RETURNING *`,
      [
        p.address,
        JSON.stringify(p.phones),
        JSON.stringify(p.emails),
        p.catalogue_name,
        p.catalogue_url,
        p.factory_hours,
        p.google_maps_embed_url,
        p.google_maps_link || '',
        p.instagram_handle || 'shrikannanindustries',
        p.instagram_url || '',
        p.facebook_name || 'Sk Furn',
        p.facebook_url || '',
      ],
    );
    return rows[0];
  }
}

export function createStore() {
  if (process.env.DATABASE_URL) {
    return new PostgresStore(process.env.DATABASE_URL);
  }
  return new JsonStore();
}
