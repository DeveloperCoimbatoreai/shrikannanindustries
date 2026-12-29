import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquarePlus, X, Star } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';

const WHATSAPP_NUMBER = '919750696000';

function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.88-9.91 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function FeedbackWidget() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
    const lines = [
      'Customer Feedback — Shri Kannan Industries',
      `Rating: ${stars} (${rating}/5)`,
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone / Email: ${phone.trim()}` : null,
      message.trim() ? `Feedback: ${message.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setOpen(false);
    setName('');
    setPhone('');
    setRating(5);
    setMessage('');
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
            onClick={() => setOpen(false)}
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
                  onClick={() => setOpen(false)}
                  aria-label="Close feedback form"
                  className="rounded-lg p-1.5 text-[#5C564E] hover:bg-[#EFE8DA] hover:text-[#2C2A27]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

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

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-[#1DA851]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Send Feedback to WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
