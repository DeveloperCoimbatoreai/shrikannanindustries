import { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
  ArrowRight,
} from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';

const EMPTY_SLIDE = {
  image_url: '',
  alt_text: '',
  title: 'Creating\nStyle & Comfort.',
  description: '',
  cta_label: 'Explore Catalogue',
  cta_link: '/commercial',
  is_active: true,
};

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-lg border transition-colors ${
        checked
          ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-sm bg-[#F7F2E8] transition-transform ${
          checked ? 'translate-x-4' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export default function HeroAdminPage() {
  const [slides, setSlides] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SLIDE);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const loadSlides = async () => {
    const data = await apiClient.getHeroSlides();
    setSlides(data);
  };

  useEffect(() => {
    loadSlides();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_SLIDE);
    setModalOpen(true);
  };

  const openEdit = (slide) => {
    setEditingId(slide.id);
    setForm({
      image_url: slide.image_url || '',
      alt_text: slide.alt_text || '',
      title: slide.title || '',
      description: slide.description || '',
      cta_label: slide.cta_label || '',
      cta_link: slide.cta_link || '',
      is_active: slide.is_active !== false,
    });
    setModalOpen(true);
  };

  const handleUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await apiClient.uploadImage(file);
      setForm((p) => ({ ...p, image_url: url }));
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (editingId) {
      if (!window.confirm('Save changes to this hero slide?')) return;
      await apiClient.updateHeroSlide(editingId, form);
      flash('Hero slide updated');
    } else {
      await apiClient.createHeroSlide({ ...form, order: slides.length });
      flash('Hero slide added');
    }
    setModalOpen(false);
    await loadSlides();
  };

  const handleDelete = async (slide) => {
    if (!window.confirm('Delete this hero slide?')) return;
    await apiClient.deleteHeroSlide(slide.id);
    await loadSlides();
    flash('Hero slide deleted');
  };

  const handleMove = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setSlides(copy);
    await apiClient.reorderHeroSlides(copy.map((s) => s.id));
    flash('Slide order saved');
  };

  const handleToggleActive = async (slide) => {
    const next = slide.is_active === false;
    await apiClient.updateHeroSlide(slide.id, { ...slide, is_active: next });
    await loadSlides();
    flash(next ? 'Slide active on site' : 'Slide hidden from site');
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]';

  const titleLines = (form.title || '').split('\n');

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Homepage Carousel
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            Hero Section Slides ({slides.length})
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {statusMsg && (
            <span className="border-l-2 border-[var(--brand-primary)] pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
              {statusMsg}
            </span>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
          >
            <Plus className="h-4 w-4" />
            Add Slide
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 ${
              slide.is_active === false ? 'opacity-60' : ''
            }`}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#1E1C19]">
              {slide.image_url && (
                <img
                  src={resolveImageUrl(slide.image_url)}
                  alt={slide.alt_text || 'Hero slide'}
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-3 bottom-3 text-[#F7F2E8]">
                <p className="font-serif text-lg italic leading-tight whitespace-pre-line">
                  {slide.title || 'Untitled Slide'}
                </p>
              </div>
            </div>

            <p className="mt-3 line-clamp-2 flex-1 px-1 text-xs text-[var(--text-muted)]">
              {slide.description || 'No description'}
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-center gap-2">
                <ToggleSwitch
                  checked={slide.is_active !== false}
                  onChange={() => handleToggleActive(slide)}
                  label="Toggle slide visibility"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {slide.is_active !== false ? 'Active' : 'Hidden'}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === slides.length - 1}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(slide)}
                  className="rounded-lg bg-[var(--bg-primary)] p-1.5 text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(slide)}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Slide Modal with Live Overlay Preview */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium">
                {editingId ? 'Edit Hero Slide' : 'Add Hero Slide'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-[var(--bg-surface)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Live Hero Overlay Preview */}
            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#1E1C19]">
              {form.image_url && (
                <img
                  src={resolveImageUrl(form.image_url)}
                  alt={form.alt_text || 'Hero preview'}
                  className="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C19]/85 via-[#1E1C19]/35 to-[#1E1C19]/25" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1E1C19]/75 via-[#1E1C19]/25 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-start p-5 sm:p-7">
                <p className="font-serif text-2xl italic leading-tight text-[#F7F2E8] sm:text-3xl">
                  {titleLines.map((line, i) => (
                    <span
                      key={i}
                      className={`block ${i > 0 ? 'text-[#E9DFC9]' : ''}`}
                    >
                      {line}
                    </span>
                  ))}
                </p>
                {form.description && (
                  <p className="mt-2 max-w-md text-[11px] leading-relaxed text-[#F7F2E8]/90 sm:text-xs">
                    {form.description}
                  </p>
                )}
                {form.cta_label && (
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#14769B] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F7F2E8]">
                    {form.cta_label}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
            </div>

            <form onSubmit={handleSave} noValidate className="mt-5 space-y-4">
              {/* Drag & Drop or Upload Image */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleUpload(e.dataTransfer.files?.[0]);
                }}
                className="rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold hover:border-[var(--brand-primary)]">
                    <Upload className="h-4 w-4 text-[var(--brand-primary)]" />
                    {uploading ? 'Uploading...' : 'Upload / Drop Image'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => handleUpload(e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                  <input
                    value={form.image_url}
                    onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
                    placeholder="/images/hero/slide-1.jpg"
                    className={`flex-1 min-w-[200px] ${inputClass}`}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Headline Title (use Enter for line break)
                  </label>
                  <textarea
                    rows={2}
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Image Alt Text (SEO)
                  </label>
                  <input
                    value={form.alt_text}
                    onChange={(e) => setForm((p) => ({ ...p, alt_text: e.target.value }))}
                    placeholder="Describe the interior photo..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Description
                  </label>
                  <span
                    className={`text-[11px] font-medium ${
                      (form.description?.length || 0) > 180
                        ? 'text-[#D93829]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {form.description?.length || 0} / 180 recommended
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    CTA Button Label
                  </label>
                  <input
                    value={form.cta_label}
                    onChange={(e) => setForm((p) => ({ ...p, cta_label: e.target.value }))}
                    placeholder="Explore Catalogue"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    CTA Destination Link
                  </label>
                  <input
                    value={form.cta_link}
                    onChange={(e) => setForm((p) => ({ ...p, cta_link: e.target.value }))}
                    placeholder="/commercial"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <ToggleSwitch
                    checked={form.is_active}
                    onChange={(v) => setForm((p) => ({ ...p, is_active: v }))}
                    label="Slide active"
                  />
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    {form.is_active ? 'Active on Site' : 'Hidden'}
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-lg border border-[var(--border-subtle)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[var(--brand-primary)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
                  >
                    {editingId ? 'Save Changes' : 'Add Slide'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
