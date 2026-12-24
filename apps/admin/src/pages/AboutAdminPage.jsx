import { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  Save,
  Upload,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
} from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';

async function compressImage(file, maxWidth = 1800, quality = 0.85) {
  return new Promise((resolve) => {
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          if (!blob) return resolve(file);
          resolve(
            new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), {
              type: 'image/jpeg',
            }),
          );
        },
        'image/jpeg',
        quality,
      );
    };
    img.onerror = () => resolve(file);
    img.src = url;
  });
}

export default function AboutAdminPage() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    apiClient.getAbout().then(setForm);
  }, []);

  if (!form) {
    return <p className="text-sm text-[var(--text-muted)]">Loading About page settings...</p>;
  }

  const handleUpload = async (file, onDone, key) => {
    if (!file) return;
    setUploadingKey(key);
    try {
      const compressed = await compressImage(file);
      const { url } = await apiClient.uploadImage(compressed);
      onDone(url);
    } finally {
      setUploadingKey('');
    }
  };

  const handleSave = async (e) => {
    e?.preventDefault?.();
    if (!window.confirm('Save updated About Page settings to the live site?')) return;
    setSaving(true);
    setSavedMsg('');
    try {
      const normalized = {
        ...form,
        story_slides: (form.story_slides || []).map((s, i) => ({ ...s, order: i })),
        process_steps: (form.process_steps || []).map((s, i) => ({ ...s, order: i })),
        core_values: (form.core_values || []).map((v, i) => ({ ...v, order: i })),
      };
      const updated = await apiClient.updateAbout(normalized);
      setForm(updated);
      setSavedMsg('About page saved & synced to live site');
      setTimeout(() => setSavedMsg(''), 3500);
    } finally {
      setSaving(false);
    }
  };

  const moveItem = (field, idx, dir) => {
    setForm((prev) => {
      const list = [...(prev[field] || [])];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, [field]: list.map((it, i) => ({ ...it, order: i })) };
    });
  };

  const updateItem = (field, idx, patch) => {
    setForm((prev) => {
      const list = [...(prev[field] || [])];
      list[idx] = { ...list[idx], ...patch };
      return { ...prev, [field]: list };
    });
  };

  const removeItem = (field, idx, label) => {
    if (!window.confirm(`Remove this ${label}?`)) return;
    setForm((prev) => ({
      ...prev,
      [field]: (prev[field] || [])
        .filter((_, i) => i !== idx)
        .map((it, i) => ({ ...it, order: i })),
    }));
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm outline-none transition-all focus:border-[var(--brand-primary)]';

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Live Site Settings
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            About Page CMS
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {savedMsg && (
            <span className="border-l-2 border-[var(--brand-primary)] pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
              {savedMsg}
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* 1. Hero Section */}
        <section className="space-y-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium text-[var(--brand-primary)]">
            1. Page Hero Section
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Eyebrow Text
              </label>
              <input
                value={form.hero_eyebrow || ''}
                onChange={(e) => setForm({ ...form, hero_eyebrow: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Main Heading
              </label>
              <input
                value={form.hero_title || ''}
                onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Intro Paragraph
            </label>
            <textarea
              rows={3}
              value={form.hero_intro || ''}
              onChange={(e) => setForm({ ...form, hero_intro: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-12 items-center">
            <div className="sm:col-span-8 space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Hero Background Image
              </label>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[var(--brand-primary)]">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingKey === 'hero_bg' ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleUpload(
                        e.target.files?.[0],
                        (url) => setForm((p) => ({ ...p, hero_bg_image_url: url })),
                        'hero_bg',
                      )
                    }
                  />
                </label>
                <input
                  value={form.hero_bg_image_url || ''}
                  onChange={(e) => setForm({ ...form, hero_bg_image_url: e.target.value })}
                  placeholder="/images/about-experience-bg.jpg"
                  className={`flex-1 ${inputClass}`}
                />
              </div>
            </div>
            <div className="sm:col-span-4">
              {form.hero_bg_image_url && (
                <img
                  src={resolveImageUrl(form.hero_bg_image_url)}
                  alt="Hero background preview"
                  className="h-24 w-full rounded-lg border border-[var(--border-subtle)] object-cover"
                />
              )}
            </div>
          </div>
        </section>

        {/* 2. Auto-Switching Story Showcase */}
        <section className="space-y-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-medium text-[var(--brand-primary)]">
              2. Story Showcase &amp; Highlights
            </h2>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  story_slides: [
                    ...(prev.story_slides || []),
                    {
                      id: Date.now(),
                      eyebrow: 'Our Craft',
                      title: 'New Story Slide',
                      body: '',
                      image_url: '/images/interior/1.jpg',
                      alt_text: '',
                      order: (prev.story_slides || []).length,
                      is_active: true,
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Story Slide
            </button>
          </div>

          {/* Story Highlights Bullets */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Key Bullet Highlights
              </label>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    story_highlights: [...(prev.story_highlights || []), ''],
                  }))
                }
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Highlight
              </button>
            </div>
            {(form.story_highlights || []).map((hl, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={hl}
                  onChange={(e) => {
                    const next = [...form.story_highlights];
                    next[idx] = e.target.value;
                    setForm({ ...form, story_highlights: next });
                  }}
                  className={`flex-1 ${inputClass}`}
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      story_highlights: prev.story_highlights.filter((_, i) => i !== idx),
                    }))
                  }
                  className="rounded-lg border border-[var(--border-subtle)] px-3 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Story Slides List */}
          <div className="space-y-4">
            {(form.story_slides || []).map((slide, idx) => (
              <div
                key={slide.id ?? idx}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
                    Slide #{idx + 1} {!slide.is_active && '— Hidden'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveItem('story_slides', idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-40"
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem('story_slides', idx, 1)}
                      disabled={idx === form.story_slides.length - 1}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-40"
                      title="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateItem('story_slides', idx, { is_active: !slide.is_active })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] font-semibold uppercase"
                    >
                      {slide.is_active ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      {slide.is_active ? 'Active' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem('story_slides', idx, 'story slide')}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-12">
                  <div className="md:col-span-4 space-y-2">
                    <img
                      src={resolveImageUrl(slide.image_url)}
                      alt={slide.alt_text || slide.title}
                      className="aspect-[4/3] w-full rounded-lg border border-[var(--border-subtle)] object-cover"
                    />
                    <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[var(--brand-primary)]">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingKey === `story_${idx}` ? 'Uploading...' : 'Upload Photo'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUpload(
                            e.target.files?.[0],
                            (url) => updateItem('story_slides', idx, { image_url: url }),
                            `story_${idx}`,
                          )
                        }
                      />
                    </label>
                  </div>
                  <div className="md:col-span-8 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                          Eyebrow
                        </label>
                        <input
                          value={slide.eyebrow || ''}
                          onChange={(e) =>
                            updateItem('story_slides', idx, { eyebrow: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                          Title
                        </label>
                        <input
                          value={slide.title || ''}
                          onChange={(e) =>
                            updateItem('story_slides', idx, { title: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={slide.body || ''}
                        onChange={(e) =>
                          updateItem('story_slides', idx, { body: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Image Alt Text
                      </label>
                      <input
                        value={slide.alt_text || ''}
                        onChange={(e) =>
                          updateItem('story_slides', idx, { alt_text: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. How We Work (Process Section) */}
        <section className="space-y-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-medium text-[var(--brand-primary)]">
              3. How We Work (Process Steps)
            </h2>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  process_steps: [
                    ...(prev.process_steps || []),
                    {
                      id: Date.now(),
                      title: 'New Process Step',
                      description: '',
                      order: (prev.process_steps || []).length,
                      is_active: true,
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Step
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Section Eyebrow
              </label>
              <input
                value={form.process_eyebrow || ''}
                onChange={(e) => setForm({ ...form, process_eyebrow: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Section Heading
              </label>
              <input
                value={form.process_title || ''}
                onChange={(e) => setForm({ ...form, process_title: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Section Description
            </label>
            <textarea
              rows={2}
              value={form.process_body || ''}
              onChange={(e) => setForm({ ...form, process_body: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-12 items-center">
            <div className="sm:col-span-8 space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Process Background Image
              </label>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[var(--brand-primary)]">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingKey === 'process_bg' ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleUpload(
                        e.target.files?.[0],
                        (url) => setForm((p) => ({ ...p, process_bg_image_url: url })),
                        'process_bg',
                      )
                    }
                  />
                </label>
                <input
                  value={form.process_bg_image_url || ''}
                  onChange={(e) => setForm({ ...form, process_bg_image_url: e.target.value })}
                  className={`flex-1 ${inputClass}`}
                />
              </div>
            </div>
            <div className="sm:col-span-4">
              {form.process_bg_image_url && (
                <img
                  src={resolveImageUrl(form.process_bg_image_url)}
                  alt="Process background preview"
                  className="h-24 w-full rounded-lg border border-[var(--border-subtle)] object-cover"
                />
              )}
            </div>
          </div>

          <div className="space-y-3">
            {(form.process_steps || []).map((step, idx) => (
              <div
                key={step.id ?? idx}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
                    Step #{idx + 1} {!step.is_active && '— Hidden'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveItem('process_steps', idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-40"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem('process_steps', idx, 1)}
                      disabled={idx === form.process_steps.length - 1}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-40"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateItem('process_steps', idx, { is_active: !step.is_active })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] font-semibold uppercase"
                    >
                      {step.is_active ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      {step.is_active ? 'Active' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem('process_steps', idx, 'process step')}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <input
                  value={step.title || ''}
                  onChange={(e) => updateItem('process_steps', idx, { title: e.target.value })}
                  placeholder="Step title"
                  className={inputClass}
                />
                <textarea
                  rows={2}
                  value={step.description || ''}
                  onChange={(e) =>
                    updateItem('process_steps', idx, { description: e.target.value })
                  }
                  placeholder="Step description"
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </section>

        {/* 4. Core Values / Principles */}
        <section className="space-y-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-medium text-[var(--brand-primary)]">
              4. Core Values &amp; Bottom CTA
            </h2>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  core_values: [
                    ...(prev.core_values || []),
                    {
                      id: Date.now(),
                      title: 'New Core Value',
                      body: '',
                      image_url: '/images/principles/01-materials.jpg',
                      order: (prev.core_values || []).length,
                      is_active: true,
                    },
                  ],
                }))
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Core Value
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Section Eyebrow
              </label>
              <input
                value={form.principles_eyebrow || ''}
                onChange={(e) => setForm({ ...form, principles_eyebrow: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Section Heading
              </label>
              <input
                value={form.principles_title || ''}
                onChange={(e) => setForm({ ...form, principles_title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Bottom CTA Label
              </label>
              <input
                value={form.cta_label || ''}
                onChange={(e) => setForm({ ...form, cta_label: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Bottom CTA Link
              </label>
              <input
                value={form.cta_link || '/contact'}
                onChange={(e) => setForm({ ...form, cta_link: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-4">
            {(form.core_values || []).map((val, idx) => (
              <div
                key={val.id ?? idx}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
                    Value #{idx + 1} {!val.is_active && '— Hidden'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveItem('core_values', idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-40"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem('core_values', idx, 1)}
                      disabled={idx === form.core_values.length - 1}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-40"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateItem('core_values', idx, { is_active: !val.is_active })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] font-semibold uppercase"
                    >
                      {val.is_active ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      {val.is_active ? 'Active' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem('core_values', idx, 'core value')}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-12">
                  <div className="md:col-span-4 space-y-2">
                    <img
                      src={resolveImageUrl(val.image_url)}
                      alt={val.title}
                      className="aspect-[4/3] w-full rounded-lg border border-[var(--border-subtle)] object-cover"
                    />
                    <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[var(--brand-primary)]">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingKey === `val_${idx}` ? 'Uploading...' : 'Upload Photo'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUpload(
                            e.target.files?.[0],
                            (url) => updateItem('core_values', idx, { image_url: url }),
                            `val_${idx}`,
                          )
                        }
                      />
                    </label>
                  </div>
                  <div className="md:col-span-8 space-y-3">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Value Title
                      </label>
                      <input
                        value={val.title || ''}
                        onChange={(e) =>
                          updateItem('core_values', idx, { title: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={val.body || ''}
                        onChange={(e) =>
                          updateItem('core_values', idx, { body: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E8] hover:bg-[var(--brand-deep)] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save About Page'}
          </button>
        </div>
      </form>
    </div>
  );
}
