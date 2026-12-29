import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquarePlus, X, Star, CheckCircle2, Send } from 'lucide-react';
import { apiClient } from '@kannan/database';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function FeedbackWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleClose = () => {
    setOpen(false);
    setSubmitted(false);
    setError('');
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const created = await apiClient.submitFeedback({
        name: name.trim(),
        phone: phone.trim(),
        rating,
        message: message.trim(),
      });
      window.dispatchEvent(new CustomEvent('kannan:feedback-added', { detail: created }));
      setSubmitted(true);
      setName('');
      setPhone('');
      setRating(5);
      setMessage('');
    } catch (err) {
      setError(err?.message || 'Could not submit feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating Bottom-Trailing Feedback Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Send Feedback"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#14769B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] shadow-[0_14px_34px_rgba(14,79,105,0.32)] transition-all duration-300 hover:bg-[#0E4F69] hover:scale-[1.03] active:scale-[0.98]"
      >
        <MessageSquarePlus className="h-4 w-4" />
        <span>Feedback</span>
      </button>

      {/* Feedback Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[110] flex items-end justify-end bg-[#2C2A27]/55 p-4 backdrop-blur-xs sm:items-center sm:justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[#2C2A27]/12 bg-[#F7F2E8] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D93829]">
                    Shri Kannan Industries
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#14769B]">
                    Share Your Feedback
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close feedback form"
                  className="rounded-lg p-1.5 text-[#5C564E] hover:bg-[#EFE8DA] hover:text-[#2C2A27]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE8DA] text-[#14769B]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h4 className="mt-4 font-serif text-2xl font-medium text-[#0E4F69]">
                    Thank You for Your Feedback!
                  </h4>
                  <p className="mt-2 text-sm text-[#5C564E]">
                    Your review has been added to our customer feedback wall on the home page.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-full bg-[#14769B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[#0E4F69]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSend} className="mt-5 space-y-4">
                  {/* Star Rating */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Your Experience
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          aria-label={`Rate ${star} out of 5`}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= rating
                                ? 'fill-[#D93829] text-[#D93829]'
                                : 'text-[#2C2A27]/25'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Your Name *
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/55 px-3.5 py-2.5 text-sm text-[#2C2A27] outline-none focus:border-[#14769B] focus:bg-[#F7F2E8]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Phone or Email
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98xxx xxxxx"
                      className="w-full rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/55 px-3.5 py-2.5 text-sm text-[#2C2A27] outline-none focus:border-[#14769B] focus:bg-[#F7F2E8]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Feedback *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your experience or suggestions..."
                      className="w-full resize-none rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/55 px-3.5 py-2.5 text-sm text-[#2C2A27] outline-none focus:border-[#14769B] focus:bg-[#F7F2E8]"
                    />
                  </div>

                  {error && (
                    <p className="rounded-xl border border-[#D93829]/30 bg-[#D93829]/10 px-3.5 py-2 text-xs font-medium text-[#D93829]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14769B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] transition-all hover:bg-[#0E4F69] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
