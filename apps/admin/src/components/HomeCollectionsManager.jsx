import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Upload, X } from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';

const EMPTY_COLLECTION = {
  title: '',
  subtitle: '',
  image_url: '',
  to: '/commercial',
  span: 'md:col-span-6',
  height: 'h-[320px] md:h-[400px]',
};

const SPAN_OPTIONS = [
  { value: 'md:col-span-7', label: 'Wide (7/12)' },
  { value: 'md:col-span-6', label: 'Half (6/12)' },
  { value: 'md:col-span-5', label: 'Compact (5/12)' },
];

export default function HomeCollectionsManager() {
  const [collections, setCollections] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_COLLECTION);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const loadCollections = async () => {
    const data = await apiClient.getHomeCollections();
    setCollections(data || []);
  };

  useEffect(() => {
    loadCollections();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_COLLECTION);
    setModalOpen(true);
  };

  const openEdit = (col) => {
    setEditingId(col.id);
    setForm({
      title: col.title || '',
      subtitle: col.subtitle || '',
      image_url: col.image_url || '',
      to: col.to || '/commercial',
      span: col.span || 'md:col-span-6',
      height: col.height || 'h-[320px] md:h-[400px]',
    });
    setModalOpen(true);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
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
      if (!window.confirm(`Save changes to "${form.title || 'this card'}"?`)) return;
      await apiClient.updateHomeCollection(editingId, form);
      flash('Card updated');
    } else {
      await apiClient.createHomeCollection({ ...form, sort_order: collections.length });
      flash('Card added');
    }
    setModalOpen(false);
    await loadCollections();
  };

  const handleDelete = async (col) => {
    if (!window.confirm(`Delete "${col.title || 'this card'}" from What We Make?`)) return;
    await apiClient.deleteHomeCollection(col.id);
    await loadCollections();
    flash('Card deleted');
  };

  const handleMove = async (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= collections.length) return;
    const copy = [...collections];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setCollections(copy);
    await apiClient.reorderHomeCollections(copy.map((c) => c.id));
    flash('Order saved');
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]';

  return (
    <section className="space-y-5 border-t border-[var(--border-subtle)] pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            What We Make
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium text-[var(--brand-primary)]">
            Furniture for Every Space ({collections.length})
          </h2>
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
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
          >
            <Plus className="h-4 w-4" />
            Add Space Card
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {collections.map((col, idx) => (
          <div
            key={col.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[var(--bg-primary)]">
              {col.image_url ? (
                <img
                  src={resolveImageUrl(col.image_url)}
                  alt={col.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-[var(--text-muted)]">
                  No Image
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col px-1 pt-3 pb-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {col.subtitle}
              </p>
              <h3 className="mt-1 font-serif text-xl font-medium text-[var(--text-primary)]">
                {col.title}
              </h3>
              <p className="mt-1 text-xs text-[var(--brand-primary)]">{col.to}</p>

              <div className="mt-4 flex items-center justify-end gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                  title="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === collections.length - 1}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                  title="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(col)}
                  className="rounded-lg bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white"
                  title="Edit"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(col)}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                  title="Delete"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium">
                {editingId ? 'Edit Space Card' : 'Add Space Card'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-[var(--bg-surface)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Card Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g., Office Furniture"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Subtitle / Eyebrow
                </label>
                <input
                  value={form.subtitle}
                  onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
                  placeholder="e.g., Executive Desks, Reception Counters & Workstations"
                  className={inputClass}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Destination Link
                  </label>
                  <input
                    value={form.to}
                    onChange={(e) => setForm((p) => ({ ...p, to: e.target.value }))}
                    placeholder="/commercial?tab=Office%20Furniture"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Card Width
                  </label>
                  <select
                    value={form.span}
                    onChange={(e) => setForm((p) => ({ ...p, span: e.target.value }))}
                    className={inputClass}
                  >
                    {SPAN_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Card Image (Upload or URL)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--brand-primary)]">
                    <Upload className="h-4 w-4 text-[var(--brand-primary)]" />
                    {uploading ? 'Uploading...' : 'Upload Image'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    value={form.image_url}
                    onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
                    placeholder="/images/office/6.jpg"
                    className={`flex-1 min-w-[180px] ${inputClass}`}
                  />
                </div>
                {form.image_url && (
                  <img
                    src={resolveImageUrl(form.image_url)}
                    alt="Preview"
                    className="mt-3 h-40 w-full rounded-lg object-cover"
                  />
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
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
                  {editingId ? 'Save Changes' : 'Add Card'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
