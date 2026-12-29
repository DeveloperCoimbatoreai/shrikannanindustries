import { useEffect, useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Star, X } from 'lucide-react';
import { apiClient } from '@kannan/database';

export default function FeedbackAdminPage() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const loadFeedbacks = async () => {
    const data = await apiClient.getFeedbacks();
    setFeedbacks(data || []);
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    await apiClient.submitFeedback({
      name: name.trim(),
      phone: phone.trim(),
      rating,
      message: message.trim(),
    });
    setName('');
    setPhone('');
    setRating(5);
    setMessage('');
    setModalOpen(false);
    await loadFeedbacks();
    flash('Feedback added');
  };

  const handleMove = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= feedbacks.length) return;
    const copy = [...feedbacks];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setFeedbacks(copy);
    await apiClient.reorderFeedbacks(copy.map((f) => f.id));
    flash('Feedback order saved');
  };

  const handleDelete = async (fb) => {
    if (!window.confirm(`Delete feedback from "${fb.name || 'this customer'}"?`)) return;
    await apiClient.deleteFeedback(fb.id);
    await loadFeedbacks();
    flash('Feedback deleted');
  };

  const inputClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]';

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Customer Voices
          </p>
          <h1 className="mt-1 font-serif text-4xl font-medium text-[var(--brand-primary)]">
            Customer Feedback ({feedbacks.length})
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
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[var(--brand-deep)]"
          >
            <Plus className="h-4 w-4" />
            Add Feedback
          </button>
        </div>
      </div>

      {feedbacks.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="text-sm text-[var(--text-muted)]">No customer feedback yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {feedbacks.map((fb, idx) => (
            <div
              key={fb.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-2">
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
                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  “{fb.message}”
                </p>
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
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-[var(--border-subtle)] p-2 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                  title="Move up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === feedbacks.length - 1}
                  className="rounded-lg border border-[var(--border-subtle)] p-2 disabled:opacity-30 hover:border-[var(--brand-primary)]"
                  title="Move down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(fb)}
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

      {/* Create Feedback Modal */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium">Add Customer Feedback</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-[var(--bg-surface)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="rounded-lg p-1"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= rating
                            ? 'fill-[var(--accent-crimson)] text-[var(--accent-crimson)]'
                            : 'text-[var(--text-muted)]/30'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Customer Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ramesh Kumar"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Phone / Email (Optional)
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98xxx xxxxx"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Feedback Message *
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write customer feedback..."
                  className={inputClass}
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
                  Add Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
