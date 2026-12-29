import { useEffect, useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { apiClient } from '@kannan/database';

export default function ContactAdminPage() {
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    apiClient.getContact().then(setForm);
  }, []);

  if (!form) {
    return <p className="text-sm text-[var(--text-muted)]">Loading contact properties...</p>;
  }

  const clearError = (key) =>
    setErrors((prev) => (prev[key] ? { ...prev, [key]: '' } : prev));

  const updateList = (field, idx, value) => {
    setForm((prev) => {
      const next = [...prev[field]];
      next[idx] = value;
      return { ...prev, [field]: next };
    });
    clearError(`${field}_${idx}`);
  };

  const addListItem = (field) => {
    setForm((prev) => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const removeListItem = (field, idx) => {
    if (!window.confirm('Remove this entry?')) return;
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== idx),
    }));
  };

  const validate = () => {
    const errs = {};
    if (!form.address?.trim()) errs.address = 'Address cannot be empty.';
    form.phones.forEach((p, idx) => {
      if (!p?.trim()) errs[`phones_${idx}`] = 'Phone number cannot be empty.';
    });
    form.emails.forEach((em, idx) => {
      if (!em?.trim()) errs[`emails_${idx}`] = 'Email address cannot be empty.';
    });
    if (!form.catalogue_name?.trim())
      errs.catalogue_name = 'Online catalogue name cannot be empty.';
    if (!form.catalogue_url?.trim())
      errs.catalogue_url = 'Online catalogue link cannot be empty.';
    if (!form.factory_hours?.trim())
      errs.factory_hours = 'Factory hours cannot be empty.';
    if (!form.google_maps_embed_url?.trim())
      errs.google_maps_embed_url = 'Google Maps embed URL cannot be empty.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (!window.confirm('Save updated Contact Page properties to the live site?')) return;
    setSaving(true);
    setSavedMsg('');
    try {
      const updated = await apiClient.updateContact(form);
      setForm(updated);
      setSavedMsg('Contact properties saved & synced to live site');
      setTimeout(() => setSavedMsg(''), 3500);
    } finally {
      setSaving(false);
    }
  };

  const inputClass = (hasErr) =>
    `w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition-all ${
      hasErr
        ? 'border-[#D93829] bg-[#D93829]/5 ring-2 ring-[#D93829]/30'
        : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] focus:border-[var(--brand-primary)]'
    }`;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 text-center sm:text-left">
        <div className="mx-auto sm:mx-0">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Live Site Settings
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            Contact Page Properties
          </h1>
        </div>
        {savedMsg && (
          <span className="border-l-2 border-[var(--brand-primary)] pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            {savedMsg}
          </span>
        )}
      </div>

      <form
        onSubmit={handleSave}
        noValidate
        className="space-y-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10"
      >
        {/* Address */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Factory Address *
          </label>
          <textarea
            rows={2}
            value={form.address}
            onChange={(e) => {
              setForm({ ...form, address: e.target.value });
              clearError('address');
            }}
            className={inputClass(errors.address)}
          />
          {errors.address && (
            <p className="mt-1 text-xs font-medium text-[#D93829]">{errors.address}</p>
          )}
        </div>

        {/* Multiple Phone Numbers */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Phone Numbers *
            </label>
            <button
              type="button"
              onClick={() => addListItem('phones')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" /> Add Phone
            </button>
          </div>
          <div className="space-y-2.5">
            {form.phones.map((phone, idx) => (
              <div key={idx}>
                <div className="flex gap-2">
                  <input
                    value={phone}
                    onChange={(e) => updateList('phones', idx, e.target.value)}
                    className={`flex-1 ${inputClass(errors[`phones_${idx}`])}`}
                  />
                  {form.phones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeListItem('phones', idx)}
                      className="rounded-xl border border-[var(--border-subtle)] px-3 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                {errors[`phones_${idx}`] && (
                  <p className="mt-1 text-xs font-medium text-[#D93829]">
                    {errors[`phones_${idx}`]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Multiple Emails */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Email Addresses *
            </label>
            <button
              type="button"
              onClick={() => addListItem('emails')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" /> Add Email
            </button>
          </div>
          <div className="space-y-2.5">
            {form.emails.map((email, idx) => (
              <div key={idx}>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => updateList('emails', idx, e.target.value)}
                    className={`flex-1 ${inputClass(errors[`emails_${idx}`])}`}
                  />
                  {form.emails.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeListItem('emails', idx)}
                      className="rounded-xl border border-[var(--border-subtle)] px-3 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                {errors[`emails_${idx}`] && (
                  <p className="mt-1 text-xs font-medium text-[#D93829]">
                    {errors[`emails_${idx}`]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Online Catalogue */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Online Catalogue Name *
            </label>
            <input
              value={form.catalogue_name}
              onChange={(e) => {
                setForm({ ...form, catalogue_name: e.target.value });
                clearError('catalogue_name');
              }}
              className={inputClass(errors.catalogue_name)}
            />
            {errors.catalogue_name && (
              <p className="mt-1 text-xs font-medium text-[#D93829]">
                {errors.catalogue_name}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Online Catalogue Link *
            </label>
            <input
              type="url"
              value={form.catalogue_url}
              onChange={(e) => {
                setForm({ ...form, catalogue_url: e.target.value });
                clearError('catalogue_url');
              }}
              className={inputClass(errors.catalogue_url)}
            />
            {errors.catalogue_url && (
              <p className="mt-1 text-xs font-medium text-[#D93829]">
                {errors.catalogue_url}
              </p>
            )}
          </div>
        </div>

        {/* Social Media Links (Instagram & Facebook) */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Instagram Title / Handle
            </label>
            <input
              value={form.instagram_handle || ''}
              onChange={(e) => setForm({ ...form, instagram_handle: e.target.value })}
              placeholder="e.g., shrikannanindustries"
              className={inputClass(false)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Instagram Link
            </label>
            <input
              type="url"
              value={form.instagram_url || ''}
              onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
              placeholder="https://www.instagram.com/..."
              className={inputClass(false)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Facebook Title / Name
            </label>
            <input
              value={form.facebook_name || ''}
              onChange={(e) => setForm({ ...form, facebook_name: e.target.value })}
              placeholder="e.g., Sk Furn"
              className={inputClass(false)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Facebook Link
            </label>
            <input
              type="url"
              value={form.facebook_url || ''}
              onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
              placeholder="https://www.facebook.com/..."
              className={inputClass(false)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              WhatsApp Number
            </label>
            <input
              value={form.whatsapp || '+91 97506 96000'}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              placeholder="+91 97506 96000"
              className={inputClass(false)}
            />
          </div>
        </div>

        {/* Factory Hours */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Factory Hours *
          </label>
          <input
            value={form.factory_hours}
            onChange={(e) => {
              setForm({ ...form, factory_hours: e.target.value });
              clearError('factory_hours');
            }}
            className={inputClass(errors.factory_hours)}
          />
          {errors.factory_hours && (
            <p className="mt-1 text-xs font-medium text-[#D93829]">
              {errors.factory_hours}
            </p>
          )}
        </div>

        {/* Google Maps */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Google Maps Embed URL *
            </label>
            <input
              type="url"
              value={form.google_maps_embed_url}
              onChange={(e) => {
                setForm({ ...form, google_maps_embed_url: e.target.value });
                clearError('google_maps_embed_url');
              }}
              className={inputClass(errors.google_maps_embed_url)}
            />
            {errors.google_maps_embed_url && (
              <p className="mt-1 text-xs font-medium text-[#D93829]">
                {errors.google_maps_embed_url}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Google Maps Direct Link
            </label>
            <input
              type="url"
              value={form.google_maps_link || ''}
              onChange={(e) => setForm({ ...form, google_maps_link: e.target.value })}
              className={inputClass(false)}
            />
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E8] hover:bg-[var(--brand-deep)] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Contact Properties'}
          </button>
        </div>
      </form>
    </div>
  );
}
