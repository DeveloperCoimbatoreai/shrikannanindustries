import { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
  Save,
  Compass,
  Factory,
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
  CheckCircle2,
  Hammer,
} from 'lucide-react';
import { apiClient, resolveImageUrl } from '@kannan/database';
import HomeCollectionsManager from '../components/HomeCollectionsManager';

const ICON_OPTIONS = [
  { key: 'compass', label: 'Compass', Icon: Compass },
  { key: 'factory', label: 'Factory', Icon: Factory },
  { key: 'shield', label: 'Shield', Icon: ShieldCheck },
  { key: 'truck', label: 'Delivery', Icon: Truck },
  { key: 'award', label: 'Award', Icon: Award },
  { key: 'sparkles', label: 'Quality', Icon: Sparkles },
  { key: 'check', label: 'Check', Icon: CheckCircle2 },
  { key: 'hammer', label: 'Craft', Icon: Hammer },
];

const EMPTY_PILLAR = {
  icon_name: 'compass',
  pillar_label: '',
  stat_value: '',
  title: '',
  description: '',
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

export default function WhyChooseUsAdminPage() {
  const [section, setSection] = useState(null);
  const [pillars, setPillars] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [pillarForm, setPillarForm] = useState(EMPTY_PILLAR);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const loadAll = async () => {
    const data = await apiClient.getWhyChooseUs();
    setSection(data.section);
    setPillars(data.pillars || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  if (!section) {
    return <p className="text-sm text-[var(--text-muted)]">Loading Why Choose Us settings...</p>;
  }

  const handleBgUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await apiClient.uploadImage(file);
      setSection((p) => ({ ...p, background_image_url: url }));
    } finally {
      setUploading(false);
    }
  };

  const handleSaveSection = async (e) => {
    e.preventDefault();
    if (!window.confirm('Save Why Choose Us section header & background?')) return;
    await apiClient.updateWhyChooseUs(section);
    flash('Section settings saved');
  };

  const openCreatePillar = () => {
    setEditingId(null);
    setPillarForm({
      ...EMPTY_PILLAR,
      pillar_label: `PILLAR 0${pillars.length + 1}`,
    });
    setModalOpen(true);
  };

  const openEditPillar = (p) => {
    setEditingId(p.id);
    setPillarForm({
      icon_name: p.icon_name || 'compass',
      pillar_label: p.pillar_label || '',
      stat_value: p.stat_value || '',
      title: p.title || '',
      description: p.description || '',
      is_active: p.is_active !== false,
    });
    setModalOpen(true);
  };

  const handleSavePillar = async (e) => {
    e.preventDefault();
    if (editingId) {
      if (!window.confirm('Save changes to this pillar card?')) return;
      await apiClient.updatePillar(editingId, pillarForm);
      flash('Pillar updated');
    } else {
      await apiClient.createPillar({ ...pillarForm, order: pillars.length });
      flash('Pillar added');
    }
    setModalOpen(false);
    await loadAll();
  };

  const handleDeletePillar = async (p) => {
    if (!window.confirm(`Delete pillar "${p.title}"?`)) return;
    await apiClient.deletePillar(p.id);
    await loadAll();
    flash('Pillar deleted');
  };

  const handleMovePillar = async (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= pillars.length) return;
    const copy = [...pillars];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setPillars(copy);
    await apiClient.reorderPillars(copy.map((x) => x.id));
    flash('Pillar order saved');
  };

  const handleTogglePillar = async (p) => {
    const next = p.is_active === false;
    await apiClient.updatePillar(p.id, { ...p, is_active: next });
    await loadAll();
    flash(next ? 'Pillar active' : 'Pillar hidden');
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]';

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Homepage Section
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            Why Choose Us &amp; Pillars
          </h1>
        </div>
        {statusMsg && (
          <span className="border-l-2 border-[var(--brand-primary)] pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            {statusMsg}
          </span>
        )}
      </div>

      {/* Part 1: Section Header & Background + Live Readability Preview */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-6">
        <h2 className="font-serif text-2xl font-medium">Section Header &amp; Background</h2>

        {/* Live Readability Preview */}
        <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#EFE8DA] p-6">
          {section.background_image_url && (
            <img
              src={resolveImageUrl(section.background_image_url)}
              alt={section.background_alt_text || 'Background preview'}
              className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
            />
          )}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #EFE8DA 0%, #EFE8DA 45%, rgba(239,232,218,0.82) 65%, rgba(239,232,218,0.15) 100%)',
            }}
          />
          <div className="relative z-10 max-w-md">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D93829]">
              {section.eyebrow_text}
            </p>
            <p className="mt-1 font-serif text-3xl font-medium text-[#14769B]">
              {section.heading}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#5C564E]">
              {section.description}
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveSection} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Eyebrow Label
              </label>
              <input
                value={section.eyebrow_text}
                onChange={(e) => setSection({ ...section, eyebrow_text: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Main Heading
              </label>
              <input
                value={section.heading}
                onChange={(e) => setSection({ ...section, heading: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Supporting Description
            </label>
            <textarea
              rows={2}
              value={section.description}
              onChange={(e) => setSection({ ...section, description: e.target.value })}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                CTA Link Label
              </label>
              <input
                value={section.cta_label}
                onChange={(e) => setSection({ ...section, cta_label: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                CTA Destination URL
              </label>
              <input
                value={section.cta_link}
                onChange={(e) => setSection({ ...section, cta_link: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--brand-primary)]">
              <Upload className="h-4 w-4 text-[var(--brand-primary)]" />
              {uploading ? 'Uploading...' : 'Upload Background'}
              <input type="file" accept="image/*" onChange={handleBgUpload} className="hidden" />
            </label>
            <input
              value={section.background_image_url}
              onChange={(e) => setSection({ ...section, background_image_url: e.target.value })}
              placeholder="/images/factory-precision-bedroom.jpg"
              className={`flex-1 min-w-[200px] ${inputClass}`}
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
          >
            <Save className="h-4 w-4" />
            Save Section Header
          </button>
        </form>
      </section>

      {/* Part 2: Manage Pillars */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-medium">Pillar Cards ({pillars.length})</h2>
          <button
            type="button"
            onClick={openCreatePillar}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
          >
            <Plus className="h-4 w-4" />
            Add Pillar
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {pillars.map((p, idx) => {
            const IconObj = ICON_OPTIONS.find((i) => i.key === p.icon_name) || ICON_OPTIONS[0];
            const Icon = IconObj.Icon;
            return (
              <div
                key={p.id}
                className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 ${
                  p.is_active === false ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-primary)] text-[var(--brand-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {p.pillar_label}
                    </span>
                  </div>
                  <span className="font-serif text-3xl font-semibold text-[var(--brand-primary)]">
                    {p.stat_value}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {p.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                  <div className="flex items-center gap-2">
                    <ToggleSwitch
                      checked={p.is_active !== false}
                      onChange={() => handleTogglePillar(p)}
                      label="Toggle pillar visibility"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {p.is_active !== false ? 'Active' : 'Hidden'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMovePillar(idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMovePillar(idx, 1)}
                      disabled={idx === pillars.length - 1}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditPillar(p)}
                      className="rounded-lg bg-[var(--bg-primary)] p-1.5 text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePillar(p)}
                      className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--accent-crimson)] hover:bg-[var(--accent-crimson)] hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* What We Make — Furniture for Every Space CRUD */}
      <HomeCollectionsManager />

      {/* 3D Wardrobe Configurator Visibility Toggle */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
              3D Interactive Section
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--brand-primary)]">
              Try a Finish on a Wardrobe
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Enable or disable the 3D wardrobe configurator section on the Home page.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {section.show_wardrobe_configurator !== false ? 'Enabled (Visible)' : 'Disabled (Hidden)'}
            </span>
            <ToggleSwitch
              checked={section.show_wardrobe_configurator !== false}
              onChange={async (val) => {
                const next = { ...section, show_wardrobe_configurator: val };
                setSection(next);
                await apiClient.updateWhyChooseUs(next);
                flash(val ? '3D Wardrobe Configurator enabled' : '3D Wardrobe Configurator hidden');
              }}
              label="Toggle Try a Finish on a Wardrobe visibility"
            />
          </div>
        </div>
      </section>

      {/* Add / Edit Pillar Modal */}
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
                {editingId ? 'Edit Pillar' : 'Add Pillar'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-[var(--bg-surface)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSavePillar} noValidate className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Icon
                </label>
                <div className="flex flex-wrap gap-2">
                  {ICON_OPTIONS.map(({ key, label, Icon }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPillarForm((p) => ({ ...p, icon_name: key }))}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        pillarForm.icon_name === key
                          ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[#F7F2E8]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Pillar Label
                  </label>
                  <input
                    value={pillarForm.pillar_label}
                    onChange={(e) => setPillarForm((p) => ({ ...p, pillar_label: e.target.value }))}
                    placeholder="PILLAR 01"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Highlight Stat
                  </label>
                  <input
                    value={pillarForm.stat_value}
                    onChange={(e) => setPillarForm((p) => ({ ...p, stat_value: e.target.value }))}
                    placeholder="100% / 25+ / Direct"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Card Title
                </label>
                <input
                  value={pillarForm.title}
                  onChange={(e) => setPillarForm((p) => ({ ...p, title: e.target.value }))}
                  className={inputClass}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Description
                  </label>
                  <span
                    className={`text-[11px] font-medium ${
                      (pillarForm.description?.length || 0) > 150
                        ? 'text-[#D93829]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {pillarForm.description?.length || 0} / 150 recommended
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={pillarForm.description}
                  onChange={(e) => setPillarForm((p) => ({ ...p, description: e.target.value }))}
                  className={`${inputClass} resize-none`}
                />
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
                  {editingId ? 'Save Changes' : 'Add Pillar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
