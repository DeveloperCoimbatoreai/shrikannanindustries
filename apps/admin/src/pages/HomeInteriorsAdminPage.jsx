import { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
} from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';

const EMPTY_GALLERY = {
  category: '',
  title: '',
  image_url: '',
  span: 'md:col-span-1',
  is_active: true,
};

const SPAN_OPTIONS = [
  { value: 'md:col-span-1', label: 'Standard (1 Col)' },
  { value: 'md:col-span-2', label: 'Wide (2 Cols)' },
  { value: 'md:col-span-2 md:row-span-2', label: 'Featured (2x2)' },
];

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={`Toggle ${label}`}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-lg border transition-colors ${
        checked
          ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-sm bg-[#F7F2E8] shadow-xs transition-transform ${
          checked ? 'translate-x-4' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export default function HomeInteriorsAdminPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_GALLERY);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const loadItems = async () => {
    const data = await apiClient.getHomeInteriors();
    setItems(data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_GALLERY);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      category: item.category || '',
      title: item.title || '',
      image_url: item.image_url || '',
      span: item.span || 'md:col-span-1',
      is_active: item.is_active !== false,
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
      if (!window.confirm(`Save changes to "${form.title || 'this gallery item'}"?`)) return;
      await apiClient.updateHomeInterior(editingId, form);
      flash('Gallery item updated');
    } else {
      await apiClient.createHomeInterior({ ...form, sort_order: items.length });
      flash('Gallery item added');
    }
    setModalOpen(false);
    await loadItems();
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title || 'this gallery item'}"?`)) return;
    await apiClient.deleteHomeInterior(item.id);
    await loadItems();
    flash('Gallery item deleted');
  };

  const handleMove = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setItems(copy);
    await apiClient.reorderHomeInteriors(copy.map((i) => i.id));
    flash('Gallery order saved');
  };

  const handleToggleActive = async (item) => {
    const nextActive = item.is_active === false;
    await apiClient.updateHomeInterior(item.id, {
      category: item.category || '',
      title: item.title || '',
      image_url: item.image_url || '',
      span: item.span || 'md:col-span-1',
      is_active: nextActive,
    });
    await loadItems();
    flash(nextActive ? 'Item set to Active' : 'Item hidden from user site');
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]';

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            K Associates Interior
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            Home Interiors Gallery ({items.length})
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
            Add Gallery Item
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 transition-opacity ${
              item.is_active === false ? 'opacity-60' : ''
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[var(--bg-primary)]">
              {item.image_url ? (
                <img
                  src={resolveImageUrl(item.image_url)}
                  alt={item.title || 'Interior'}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-[var(--text-muted)]">
                  No Image
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col px-1 pt-3.5 pb-1">
              {item.category && (
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                  {item.category}
                </p>
              )}
              <h3 className="mt-1 font-serif text-xl font-medium text-[var(--text-primary)]">
                {item.title || 'Untitled Space'}
              </h3>

              <div className="mt-4 flex items-center justify-end gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                  title="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === items.length - 1}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                  title="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="rounded-lg bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white"
                  title="Edit"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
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
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium">
                {editingId ? 'Edit Gallery Item' : 'Add Gallery Item'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-[var(--bg-surface)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} noValidate className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Category
                  </label>
                  <input
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    placeholder="e.g., Modular Kitchens"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Grid Size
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
                  Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g., Warm Teak Modular Kitchen"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Image (Upload or URL)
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
                    placeholder="/images/interior/1.jpg or uploaded URL"
                    className={`flex-1 min-w-[200px] ${inputClass}`}
                  />
                </div>
                {form.image_url && (
                  <img
                    src={resolveImageUrl(form.image_url)}
                    alt="Preview"
                    className="mt-3 h-44 w-full rounded-lg object-cover"
                  />
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2.5">
                  <ToggleSwitch
                    checked={form.is_active}
                    onChange={(val) => setForm((p) => ({ ...p, is_active: val }))}
                    label="Visible on User Site"
                  />
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    {form.is_active ? 'Active (Visible on Site)' : 'Hidden from Site'}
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
                    {editingId ? 'Save Changes' : 'Add Item'}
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
