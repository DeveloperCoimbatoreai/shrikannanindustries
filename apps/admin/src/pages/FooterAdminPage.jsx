import { useEffect, useState } from 'react';
import { Plus, Trash2, Save, Upload } from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';

export default function FooterAdminPage() {
  const [form, setForm] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    apiClient.getFooter().then(setForm);
  }, []);

  if (!form) {
    return <p className="text-sm text-[var(--text-muted)]">Loading footer settings...</p>;
  }

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await apiClient.uploadImage(file);
      setForm((p) => ({ ...p, logo_url: url }));
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!window.confirm('Save updated Footer settings to the live site?')) return;
    setSaving(true);
    try {
      const updated = await apiClient.updateFooter(form);
      setForm(updated);
      setStatusMsg('Footer settings saved & synced');
      setTimeout(() => setStatusMsg(''), 3000);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]';

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Global Layout
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            Footer Properties
          </h1>
        </div>
        {statusMsg && (
          <span className="border-l-2 border-[var(--brand-primary)] pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            {statusMsg}
          </span>
        )}
      </div>

      <form
        onSubmit={handleSave}
        noValidate
        className="space-y-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
      >
        {/* Brand & Logo */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-medium">Brand &amp; Summary</h2>
          <div className="flex flex-wrap items-center gap-4">
            {form.logo_url && (
              <img
                src={resolveImageUrl(form.logo_url)}
                alt={form.logo_alt_text || 'Logo'}
                className="h-14 w-14 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1 object-contain"
              />
            )}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--brand-primary)]">
              <Upload className="h-4 w-4 text-[var(--brand-primary)]" />
              {uploading ? 'Uploading...' : 'Upload Logo'}
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            </label>
            <input
              value={form.logo_url}
              onChange={(e) => setForm({ ...form, logo_url: e.target.value })}
              className={`flex-1 min-w-[200px] ${inputClass}`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Brand Title
              </label>
              <input
                value={form.brand_title}
                onChange={(e) => setForm({ ...form, brand_title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Brand Subtitle
              </label>
              <input
                value={form.brand_subtitle}
                onChange={(e) => setForm({ ...form, brand_subtitle: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Summary Paragraph
              </label>
              <textarea
                rows={2}
                value={form.summary_text}
                onChange={(e) => setForm({ ...form, summary_text: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Italic Tagline
              </label>
              <input
                value={form.tagline_text}
                onChange={(e) => setForm({ ...form, tagline_text: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Explore Links */}
        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-medium">Explore Navigation Links</h2>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  explore_links: [
                    ...(form.explore_links || []),
                    {
                      id: Date.now(),
                      label: 'New Link',
                      href: '/',
                      order: form.explore_links?.length || 0,
                      is_active: true,
                      is_external: false,
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-primary)]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Link
            </button>
          </div>
          <div className="space-y-2.5">
            {(form.explore_links || []).map((link, idx) => (
              <div key={link.id} className="grid gap-2 sm:grid-cols-12 items-center">
                <input
                  value={link.label}
                  onChange={(e) => {
                    const next = [...form.explore_links];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setForm({ ...form, explore_links: next });
                  }}
                  placeholder="Label"
                  className={`sm:col-span-4 ${inputClass}`}
                />
                <input
                  value={link.href}
                  onChange={(e) => {
                    const next = [...form.explore_links];
                    next[idx] = { ...next[idx], href: e.target.value };
                    setForm({ ...form, explore_links: next });
                  }}
                  placeholder="/about or https://..."
                  className={`sm:col-span-5 ${inputClass}`}
                />
                <label className="sm:col-span-2 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <input
                    type="checkbox"
                    checked={link.is_active !== false}
                    onChange={(e) => {
                      const next = [...form.explore_links];
                      next[idx] = { ...next[idx], is_active: e.target.checked };
                      setForm({ ...form, explore_links: next });
                    }}
                  />
                  Active
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      explore_links: form.explore_links.filter((_, i) => i !== idx),
                    })
                  }
                  className="sm:col-span-1 inline-flex justify-center rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Details & Bottom Bar */}
        <div className="space-y-4 border-t border-[var(--border-subtle)] pt-6">
          <h2 className="font-serif text-2xl font-medium">Contact &amp; Bottom Bar</h2>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Address
            </label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Website Label
              </label>
              <input
                value={form.website_label}
                onChange={(e) => setForm({ ...form, website_label: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Website URL
              </label>
              <input
                value={form.website_url}
                onChange={(e) => setForm({ ...form, website_url: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Copyright Text
              </label>
              <input
                value={form.copyright_text}
                onChange={(e) => setForm({ ...form, copyright_text: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Bottom Quote / Tagline
              </label>
              <input
                value={form.bottom_quote}
                onChange={(e) => setForm({ ...form, bottom_quote: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E8] hover:bg-[var(--brand-deep)] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Footer Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
