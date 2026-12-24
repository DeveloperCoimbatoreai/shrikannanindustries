import { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
  Check,
  ArrowUpDown,
} from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';

const EMPTY_ITEM = {
  category_name: 'Office Furniture',
  header_text: 'Made to Order',
  title: '',
  description: '',
  image_url: '',
};

export default function CommercialAdminPage() {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [filterCat, setFilterCat] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');

  const [newCatName, setNewCatName] = useState('');
  const [newCatError, setNewCatError] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [editingCatError, setEditingCatError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [itemForm, setItemForm] = useState(EMPTY_ITEM);
  const [itemErrors, setItemErrors] = useState({});
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const loadAll = async () => {
    const [cats, prods] = await Promise.all([
      apiClient.getCategories(),
      apiClient.getCommercialItems(),
    ]);
    setCategories(cats);
    setItems(prods);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const filteredItems = useMemo(() => {
    const base =
      filterCat === 'All'
        ? items
        : items.filter((item) => item.category_name === filterCat);
    return [...base].sort((a, b) => {
      const tA = a.created_at ? Date.parse(a.created_at) || 0 : 0;
      const tB = b.created_at ? Date.parse(b.created_at) || 0 : 0;
      const cmp = tA !== tB ? tA - tB : Number(a.id) - Number(b.id);
      return sortOrder === 'newest' ? -cmp : cmp;
    });
  }, [items, filterCat, sortOrder]);

  // Categories CRUD
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) {
      setNewCatError('Category name cannot be empty.');
      return;
    }
    setNewCatError('');
    await apiClient.createCategory({
      name: newCatName.trim(),
      sort_order: categories.length,
    });
    setNewCatName('');
    await loadAll();
    flash('Category added');
  };

  const handleSaveCategory = async (id) => {
    if (!editingCatName.trim()) {
      setEditingCatError('Category name cannot be empty.');
      return;
    }
    if (!window.confirm(`Save changes to category "${editingCatName.trim()}"?`)) return;
    setEditingCatError('');
    await apiClient.updateCategory(id, { name: editingCatName.trim() });
    setEditingCatId(null);
    await loadAll();
    flash('Category updated');
  };

  const handleDeleteCategory = async (cat) => {
    if (!window.confirm(`Are you sure you want to delete category "${cat.name}"?`)) return;
    await apiClient.deleteCategory(cat.id);
    if (filterCat === cat.name) setFilterCat('All');
    await loadAll();
    flash('Category deleted');
  };

  const handleMoveCategory = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= categories.length) return;
    const copy = [...categories];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setCategories(copy);
    await apiClient.reorderCategories(copy.map((c) => c.id));
    flash('Category order saved');
  };

  // Commercial Items CRUD
  const openCreateModal = () => {
    setEditingItemId(null);
    setItemErrors({});
    setItemForm({
      ...EMPTY_ITEM,
      category_name: categories[0]?.name || 'Office Furniture',
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItemId(item.id);
    setItemErrors({});
    setItemForm({
      category_name: item.category_name,
      header_text: item.header_text,
      title: item.title,
      description: item.description,
      image_url: item.image_url,
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await apiClient.uploadImage(file);
      setItemForm((prev) => ({ ...prev, image_url: url }));
      setItemErrors((prev) => ({ ...prev, image_url: '' }));
    } finally {
      setUploading(false);
    }
  };

  const validateItemForm = () => {
    const errs = {};
    if (!itemForm.category_name?.trim()) errs.category_name = 'Category is required.';
    if (!itemForm.header_text?.trim()) errs.header_text = 'Image header text cannot be empty.';
    if (!itemForm.title?.trim()) errs.title = 'Image title cannot be empty.';
    if (!itemForm.description?.trim()) errs.description = 'Image description cannot be empty.';
    if (!itemForm.image_url?.trim()) errs.image_url = 'Product image is required.';
    setItemErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    if (!validateItemForm()) return;
    if (editingItemId) {
      if (!window.confirm(`Save changes to "${itemForm.title.trim()}"?`)) return;
      await apiClient.updateCommercialItem(editingItemId, itemForm);
      flash('Product updated');
    } else {
      await apiClient.createCommercialItem(itemForm);
      flash('Product created');
    }
    setModalOpen(false);
    await loadAll();
  };

  const handleDeleteItem = async (item) => {
    if (!window.confirm(`Are you sure you want to delete "${item.title}"?`)) return;
    await apiClient.deleteCommercialItem(item.id);
    await loadAll();
    flash('Product deleted');
  };

  const fieldClass = (hasErr) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-all ${
      hasErr
        ? 'border-[#D93829] bg-[#D93829]/5 ring-2 ring-[#D93829]/30'
        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] focus:border-[var(--brand-primary)]'
    }`;

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Dynamic Catalogue Management
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            Commercial Section Properties
          </h1>
        </div>
        {statusMsg && (
          <span className="rounded-full bg-[var(--brand-primary)]/15 px-4 py-1.5 text-xs font-semibold text-[var(--brand-primary)]">
            {statusMsg}
          </span>
        )}
      </div>

      {/* Categories Panel */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
          Categories (Create, Edit, Reorder &amp; Delete)
        </h2>

        <form onSubmit={handleAddCategory} noValidate className="mt-4">
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="New category name (e.g., Hospital Furniture)"
              value={newCatName}
              onChange={(e) => {
                setNewCatName(e.target.value);
                if (newCatError) setNewCatError('');
              }}
              className={`flex-1 min-w-[220px] rounded-xl border px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all ${
                newCatError
                  ? 'border-[#D93829] bg-[#D93829]/5 ring-2 ring-[#D93829]/30'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] focus:border-[var(--brand-primary)]'
              }`}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
            >
              <Plus className="h-4 w-4" />
              Add Category
            </button>
          </div>
          {newCatError && (
            <p className="mt-1.5 text-xs font-medium text-[#D93829]">{newCatError}</p>
          )}
        </form>

        <div className="mt-5 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
            >
              {editingCatId === cat.id ? (
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <input
                      value={editingCatName}
                      onChange={(e) => {
                        setEditingCatName(e.target.value);
                        if (editingCatError) setEditingCatError('');
                      }}
                      className={`flex-1 rounded-lg border px-3 py-1.5 text-sm outline-none ${
                        editingCatError
                          ? 'border-[#D93829] ring-2 ring-[#D93829]/30'
                          : 'border-[var(--brand-primary)] bg-[var(--bg-surface)]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveCategory(cat.id)}
                      className="rounded-lg bg-[var(--brand-primary)] p-2 text-white"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(null);
                        setEditingCatError('');
                      }}
                      className="rounded-lg border border-[var(--border-subtle)] p-2"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  {editingCatError && (
                    <p className="text-xs font-medium text-[#D93829]">{editingCatError}</p>
                  )}
                </div>
              ) : (
                <span className="text-sm font-medium">{cat.name}</span>
              )}

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleMoveCategory(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                  title="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveCategory(idx, 1)}
                  disabled={idx === categories.length - 1}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                  title="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCatId(cat.id);
                    setEditingCatName(cat.name);
                    setEditingCatError('');
                  }}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                  title="Edit category"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(cat)}
                  className="rounded-lg border border-[var(--border-subtle)] p-1.5 hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)]"
                  title="Delete category"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial Items with Category Filter + Sort */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Catalogue Products ({filteredItems.length})
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              aria-label="Filter by category"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                aria-label="Sort products"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[var(--bg-primary)]">
                <img
                  src={resolveImageUrl(item.image_url)}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-[var(--bg-primary)]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
                  {item.header_text}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-primary)]">
                  {item.category_name}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium">{item.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--bg-primary)] py-2 text-xs font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteItem(item)}
                    className="inline-flex items-center justify-center rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add / Edit Item Modal with Red Glow Validation */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium">
                {editingItemId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-2 hover:bg-[var(--bg-surface)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} noValidate className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Category *
                  </label>
                  <select
                    value={itemForm.category_name}
                    onChange={(e) => {
                      setItemForm((p) => ({ ...p, category_name: e.target.value }));
                      setItemErrors((p) => ({ ...p, category_name: '' }));
                    }}
                    className={fieldClass(itemErrors.category_name)}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {itemErrors.category_name && (
                    <p className="mt-1 text-xs font-medium text-[#D93829]">
                      {itemErrors.category_name}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Image Header Text (Badge) *
                  </label>
                  <input
                    value={itemForm.header_text}
                    onChange={(e) => {
                      setItemForm((p) => ({ ...p, header_text: e.target.value }));
                      setItemErrors((p) => ({ ...p, header_text: '' }));
                    }}
                    placeholder="e.g., Made to Order"
                    className={fieldClass(itemErrors.header_text)}
                  />
                  {itemErrors.header_text && (
                    <p className="mt-1 text-xs font-medium text-[#D93829]">
                      {itemErrors.header_text}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Image Title *
                </label>
                <input
                  value={itemForm.title}
                  onChange={(e) => {
                    setItemForm((p) => ({ ...p, title: e.target.value }));
                    setItemErrors((p) => ({ ...p, title: '' }));
                  }}
                  placeholder="e.g., Executive Workstation Desk"
                  className={fieldClass(itemErrors.title)}
                />
                {itemErrors.title && (
                  <p className="mt-1 text-xs font-medium text-[#D93829]">
                    {itemErrors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Image Description *
                </label>
                <textarea
                  rows={3}
                  value={itemForm.description}
                  onChange={(e) => {
                    setItemForm((p) => ({ ...p, description: e.target.value }));
                    setItemErrors((p) => ({ ...p, description: '' }));
                  }}
                  className={`${fieldClass(itemErrors.description)} resize-none`}
                />
                {itemErrors.description && (
                  <p className="mt-1 text-xs font-medium text-[#D93829]">
                    {itemErrors.description}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Product Image (Upload or URL) *
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--brand-primary)]">
                    <Upload className="h-4 w-4 text-[var(--brand-primary)]" />
                    {uploading ? 'Uploading...' : 'Upload Image'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    value={itemForm.image_url}
                    onChange={(e) => {
                      setItemForm((p) => ({ ...p, image_url: e.target.value }));
                      setItemErrors((p) => ({ ...p, image_url: '' }));
                    }}
                    placeholder="/images/office/1.jpg or uploaded URL"
                    className={`flex-1 min-w-[200px] ${fieldClass(itemErrors.image_url)}`}
                  />
                </div>
                {itemErrors.image_url && (
                  <p className="mt-1 text-xs font-medium text-[#D93829]">
                    {itemErrors.image_url}
                  </p>
                )}
                {itemForm.image_url && (
                  <img
                    src={resolveImageUrl(itemForm.image_url)}
                    alt="Preview"
                    className="mt-3 h-40 w-full rounded-xl object-cover"
                  />
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[var(--border-subtle)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[var(--brand-primary)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
                >
                  {editingItemId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
