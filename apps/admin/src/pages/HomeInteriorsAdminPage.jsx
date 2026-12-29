import { useEffect, useState, useRef } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
  Check,
  Star,
} from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';

const PLACEMENT_OPTIONS = [
  { value: 'cover', label: 'Cover' },
  { value: 'contain', label: 'Contain' },
  { value: 'top', label: 'Top' },
  { value: 'center', label: 'Center' },
  { value: 'bottom', label: 'Bottom' },
];

export function getPlacementClass(placement) {
  switch (placement) {
    case 'contain':
      return 'object-contain';
    case 'top':
      return 'object-cover object-top';
    case 'center':
      return 'object-cover object-center';
    case 'bottom':
      return 'object-cover object-bottom';
    case 'cover':
    default:
      return 'object-cover';
  }
}

const EMPTY_GALLERY = {
  category: '',
  header_text: '',
  show_category_text: false,
  show_header_text: false,
  title: '',
  description: '',
  image_url: '',
  image_placement: 'cover',
  span: 'md:col-span-1',
  is_active: true,
};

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

function FeedbackMessage({ text }) {
  const [expanded, setExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const pRef = useRef(null);

  useEffect(() => {
    const el = pRef.current;
    if (!el || expanded) return;
    setIsClamped(el.scrollHeight > el.clientHeight + 2);
  }, [text, expanded]);

  return (
    <div>
      <p
        ref={pRef}
        className={`break-words [overflow-wrap:anywhere] text-sm leading-relaxed text-[var(--text-primary)] ${
          expanded ? '' : 'line-clamp-2'
        }`}
      >
        “{text}”
      </p>
      {(isClamped || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline"
        >
          {expanded ? 'Show less' : '...more'}
        </button>
      )}
    </div>
  );
}

export default function HomeInteriorsAdminPage() {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [newCatName, setNewCatName] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editingCatName, setEditingCatName] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_GALLERY);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const loadAll = async () => {
    const [cats, gallery, fb] = await Promise.all([
      apiClient.getHomeInteriorCategories(),
      apiClient.getHomeInteriors(),
      apiClient.getFeedbacks(),
    ]);
    setCategories(cats || []);
    setItems(gallery || []);
    setFeedbacks(fb || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  // Category CRUD
  const handleAddCategory = async (e) => {
    e.preventDefault();
    const trimmed = newCatName.trim();
    if (!trimmed) return;
    await apiClient.createHomeInteriorCategory({
      name: trimmed,
      sort_order: categories.length,
    });
    setNewCatName('');
    await loadAll();
    flash(`Category "${trimmed}" added`);
  };

  const handleRenameCategory = async (cat) => {
    const trimmed = editingCatName.trim();
    if (!trimmed) return;
    await apiClient.updateHomeInteriorCategory(cat.id, { name: trimmed });
    if (activeCategory === cat.name) setActiveCategory(trimmed);
    setEditingCatId(null);
    await loadAll();
    flash('Category renamed');
  };

  const handleMoveCategory = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= categories.length) return;
    const copy = [...categories];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setCategories(copy);
    await apiClient.reorderHomeInteriorCategories(copy.map((c) => c.id));
    flash('Category order saved');
  };

  const handleDeleteCategory = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    await apiClient.deleteHomeInteriorCategory(cat.id);
    if (activeCategory === cat.name) setActiveCategory('All');
    await loadAll();
    flash('Category deleted');
  };

  // Gallery Item CRUD
  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_GALLERY,
      category:
        activeCategory !== 'All'
          ? activeCategory
          : categories[0]?.name || '',
    });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      category: item.category || '',
      header_text: item.header_text || '',
      show_category_text: Boolean(item.show_category_text),
      show_header_text: Boolean(item.show_header_text),
      title: item.title || '',
      description: item.description || '',
      image_url: item.image_url || '',
      image_placement: item.image_placement || 'cover',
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
    await loadAll();
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title || 'this gallery item'}"?`)) return;
    await apiClient.deleteHomeInterior(item.id);
    await loadAll();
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

  const handleMoveFeedback = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= feedbacks.length) return;
    const copy = [...feedbacks];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setFeedbacks(copy);
    await apiClient.reorderFeedbacks(copy.map((f) => f.id));
    flash('Feedback order saved');
  };

  const handleDeleteFeedback = async (fb) => {
    if (!window.confirm(`Delete feedback from "${fb.name || 'this customer'}"?`)) return;
    await apiClient.deleteFeedback(fb.id);
    await loadAll();
    flash('Feedback deleted');
  };

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((it) => it.category === activeCategory);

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
            Home Interiors Gallery ({filteredItems.length})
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
            Add Product
          </button>
        </div>
      </div>

      {/* Categories Management */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-medium text-[var(--brand-primary)]">
            Categories ({categories.length})
          </h2>
          <form onSubmit={handleAddCategory} className="flex w-full sm:w-auto gap-2">
            <input
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="New category (e.g., Pooja Room)"
              className="flex-1 sm:w-64 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2 text-sm outline-none focus:border-[var(--brand-primary)]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Category
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs"
            >
              {editingCatId === cat.id ? (
                <>
                  <input
                    value={editingCatName}
                    onChange={(e) => setEditingCatName(e.target.value)}
                    className="w-36 rounded border border-[var(--brand-primary)] bg-transparent px-1.5 py-0.5 text-xs outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRenameCategory(cat)}
                    className="rounded-lg p-1 text-[var(--brand-primary)] hover:bg-[var(--bg-surface)]"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCatId(null)}
                    className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </>
              ) : (
                <>
                  <span className="font-semibold text-[var(--text-primary)]">{cat.name}</span>
                  <button
                    type="button"
                    onClick={() => handleMoveCategory(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--brand-primary)] disabled:opacity-30"
                    title="Move left"
                  >
                    <ArrowUp className="h-3 w-3 -rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveCategory(idx, 1)}
                    disabled={idx === categories.length - 1}
                    className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--brand-primary)] disabled:opacity-30"
                    title="Move right"
                  >
                    <ArrowDown className="h-3 w-3 -rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCatId(cat.id);
                      setEditingCatName(cat.name);
                    }}
                    className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--brand-primary)]"
                    title="Rename"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat)}
                    className="rounded-lg p-1 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    title="Delete"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-3">
        {['All', ...categories.map((c) => c.name)].map((catName) => (
          <button
            key={catName}
            type="button"
            onClick={() => setActiveCategory(catName)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
              activeCategory === catName
                ? 'bg-[var(--brand-primary)] text-[#F7F2E8]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
            }`}
          >
            {catName}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            No items in <span className="font-semibold">{activeCategory}</span> yet.
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add First Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const globalIdx = items.findIndex((i) => i.id === item.id);
            return (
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
                      className={`h-full w-full ${getPlacementClass(item.image_placement)}`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-[var(--text-muted)]">
                      No Image
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col px-1 pt-3.5 pb-1">
                  <div className="flex items-center justify-between gap-2">
                    {item.category ? (
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                        {item.category}
                      </p>
                    ) : (
                      <span />
                    )}
                    {item.header_text && (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {item.header_text}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-medium text-[var(--text-primary)]">
                    {item.title || 'Untitled Space'}
                  </h3>
                  {item.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-end gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                    <button
                      type="button"
                      onClick={() => handleMove(globalIdx, -1)}
                      disabled={globalIdx <= 0}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(globalIdx, 1)}
                      disabled={globalIdx >= items.length - 1}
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
            );
          })}
        </div>
      )}

      {/* Customer Feedback Section (Arrange & Delete only — no Add / Edit) */}
      <section className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Customer Voices
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium text-[var(--brand-primary)]">
            Customer Feedback ({feedbacks.length})
          </h2>
        </div>

        {feedbacks.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="text-sm text-[var(--text-muted)]">No customer feedback submitted yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {feedbacks.map((fb, idx) => (
              <div
                key={fb.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= (fb.rating || 5)
                            ? 'fill-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                            : 'text-[var(--text-muted)]/30'
                        }`}
                      />
                    ))}
                  </div>
                  <FeedbackMessage text={fb.message} />
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                    <span className="font-serif text-base font-medium text-[var(--brand-primary)]">
                      {fb.name}
                    </span>
                    {fb.phone && <span>• {fb.phone}</span>}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => handleMoveFeedback(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-[var(--border-subtle)] p-2 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                    title="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveFeedback(idx, 1)}
                    disabled={idx === feedbacks.length - 1}
                    className="rounded-lg border border-[var(--border-subtle)] p-2 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                    title="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteFeedback(fb)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    title="Delete feedback"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Add / Edit Product Modal — Identical to Commercial Product Modal */}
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
                {editingId ? 'Edit Product' : 'Add New Product'}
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
              {/* Category + Image Header Text with independent visibility toggles */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Category
                    </label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-medium text-[var(--text-muted)]">
                        {form.show_category_text ? 'Visible' : 'Hidden'}
                      </span>
                      <ToggleSwitch
                        checked={form.show_category_text}
                        onChange={(val) => setForm((p) => ({ ...p, show_category_text: val }))}
                        label="Show Category Text on User Site"
                      />
                    </div>
                  </div>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className={inputClass}
                  >
                    <option value="">None</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Image Header Text
                    </label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-medium text-[var(--text-muted)]">
                        {form.show_header_text ? 'Visible' : 'Hidden'}
                      </span>
                      <ToggleSwitch
                        checked={form.show_header_text}
                        onChange={(val) => setForm((p) => ({ ...p, show_header_text: val }))}
                        label="Show Image Header Text on User Site"
                      />
                    </div>
                  </div>
                  <input
                    value={form.header_text}
                    onChange={(e) => setForm((p) => ({ ...p, header_text: e.target.value }))}
                    placeholder="e.g., SKI-014"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Image Title */}
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Image Title
                </label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g., Teak Wood Pooja Unit"
                  className={inputClass}
                />
              </div>

              {/* Image Description */}
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Image Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Short description of the product..."
                  className={inputClass}
                />
              </div>

              {/* Product Image Upload / URL */}
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Product Image (Upload or URL)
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
              </div>

              {/* Image Placement */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Image Placement
                </label>
                <div className="flex flex-wrap gap-2">
                  {PLACEMENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, image_placement: opt.value }))}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        form.image_placement === opt.value
                          ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[#F7F2E8]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--brand-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {form.image_url && (
                  <div className="mt-3 h-48 w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                    <img
                      src={resolveImageUrl(form.image_url)}
                      alt="Preview"
                      className={`h-full w-full ${getPlacementClass(form.image_placement)}`}
                    />
                  </div>
                )}
              </div>

              {/* Actions */}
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
                  {editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
