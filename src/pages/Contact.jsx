import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  CheckCircle2,
  Send,
  Clock,
} from 'lucide-react';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { BRAND } from '../data/catalogue';

const CATEGORY_OPTIONS = [
  'Office Furniture',
  'Home Interiors',
  'School & College',
  'Chairs',
  'Custom Order',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    contact: '',
    category: 'Office Furniture',
    materialNotes: '',
    message: '',
  });

  useEffect(() => {
    const cat = searchParams.get('category');
    const design = searchParams.get('design');
    if (cat || design) {
      setForm((prev) => ({
        ...prev,
        category:
          cat && CATEGORY_OPTIONS.includes(cat) ? cat : prev.category,
        materialNotes: design ? `Interested in: ${design}` : prev.materialNotes,
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageShell>
      {/* Header */}
      <section className="rj-container pt-16 pb-12 md:pt-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
            Get In Touch
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-[#14769B] md:text-6xl">
            Let’s Build Your Custom Space
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C564E]">
            Share your dimensions, category, and preferred finish or raw materials. Our
            factory team in Coimbatore will get back to you with a tailored quote.
          </p>
        </Reveal>
      </section>

      {/* Split Layout */}
      <section className="rj-container pb-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Factory & Contact Details */}
          <Reveal className="flex flex-col justify-between rounded-2xl border border-[#2C2A27]/10 bg-[#EFE8DA] p-8 md:p-10 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14769B]">
                Factory &amp; Direct Showroom
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#0E4F69]">
                {BRAND.name}
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#5C564E]">
                &amp; {BRAND.interiorUnit}
              </p>

              <ul className="mt-8 space-y-6 text-sm text-[#2C2A27]">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F2E8] text-[#14769B]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Address
                    </p>
                    <p className="mt-1 leading-relaxed">{BRAND.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F2E8] text-[#14769B]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Phone
                    </p>
                    <div className="mt-1 flex flex-col gap-0.5">
                      <a href="tel:+919750696000" className="hover:text-[#14769B]">
                        {BRAND.phones[0]}
                      </a>
                      <a href="tel:+919750698000" className="hover:text-[#14769B]">
                        {BRAND.phones[1]}
                      </a>
                      <a href="tel:+919750626000" className="hover:text-[#14769B]">
                        {BRAND.phones[2]}
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F2E8] text-[#14769B]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Email
                    </p>
                    <div className="mt-1 flex flex-col gap-0.5">
                      <a
                        href={`mailto:${BRAND.emails[0]}`}
                        className="break-all hover:text-[#14769B]"
                      >
                        {BRAND.emails[0]}
                      </a>
                      <a
                        href={`mailto:${BRAND.emails[1]}`}
                        className="break-all hover:text-[#14769B]"
                      >
                        {BRAND.emails[1]}
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F2E8] text-[#14769B]">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Online Catalogue
                    </p>
                    <a
                      href={BRAND.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-[#14769B] hover:underline"
                    >
                      {BRAND.websiteLabel}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F2E8] text-[#14769B]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Factory Hours
                    </p>
                    <p className="mt-1">Monday – Saturday: 9:30 AM – 7:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-10 border-t border-[#2C2A27]/10 pt-5">
              <p className="font-serif text-lg italic text-[#0E4F69]">
                “{BRAND.promise}.”
              </p>
            </div>
          </Reveal>

          {/* Right Column: Interactive Enquiry Form */}
          <Reveal delay={0.1} className="rounded-2xl border border-[#2C2A27]/10 bg-[#F7F2E8] p-8 shadow-[0_18px_50px_rgba(44,42,39,0.05)] md:p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFE8DA] text-[#14769B]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl font-medium text-[#14769B]">
                    Enquiry Received
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C564E]">
                    Thank you, <span className="font-semibold text-[#2C2A27]">{form.name}</span>.
                    Our factory team will review your requirements for{' '}
                    <span className="font-semibold text-[#2C2A27]">{form.category}</span>{' '}
                    and reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        contact: '',
                        category: 'Office Furniture',
                        materialNotes: '',
                        message: '',
                      });
                    }}
                    className="mt-8 rounded-full border border-[#14769B]/40 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E4F69] transition-colors hover:bg-[#EFE8DA]"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#2C2A27]">
                      Custom Enquiry Form
                    </h2>
                    <p className="mt-1 text-sm text-[#5C564E]">
                      Tell us about your project—single piece or turnkey interior.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/45 px-4 py-3 text-sm text-[#2C2A27] placeholder:text-[#5C564E]/60 outline-none transition-colors focus:border-[#14769B] focus:bg-[#F7F2E8]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]"
                      >
                        Phone or Email *
                      </label>
                      <input
                        id="contact"
                        name="contact"
                        type="text"
                        required
                        value={form.contact}
                        onChange={handleChange}
                        placeholder="+91 98xxx xxxxx / email"
                        className="w-full rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/45 px-4 py-3 text-sm text-[#2C2A27] placeholder:text-[#5C564E]/60 outline-none transition-colors focus:border-[#14769B] focus:bg-[#F7F2E8]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="category"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]"
                      >
                        Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/45 px-4 py-3 text-sm text-[#2C2A27] outline-none transition-colors focus:border-[#14769B] focus:bg-[#F7F2E8]"
                      >
                        {CATEGORY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="materialNotes"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]"
                      >
                        Preferred Material / Colour
                      </label>
                      <input
                        id="materialNotes"
                        name="materialNotes"
                        type="text"
                        value={form.materialNotes}
                        onChange={handleChange}
                        placeholder="e.g., Warm Teak, Matte Walnut, Ivory Oak"
                        className="w-full rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/45 px-4 py-3 text-sm text-[#2C2A27] placeholder:text-[#5C564E]/60 outline-none transition-colors focus:border-[#14769B] focus:bg-[#F7F2E8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]"
                    >
                      Project Details / Dimensions
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your room size, quantity needed, or timeline..."
                      className="w-full resize-none rounded-xl border border-[#2C2A27]/15 bg-[#EFE8DA]/45 px-4 py-3 text-sm text-[#2C2A27] placeholder:text-[#5C564E]/60 outline-none transition-colors focus:border-[#14769B] focus:bg-[#F7F2E8]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14769B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E8] transition-all duration-300 hover:bg-[#0E4F69] hover:shadow-lg active:scale-[0.99] sm:w-auto"
                  >
                    Submit Enquiry
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>

        {/* Embedded Minimal Location Map */}
        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-[#2C2A27]/10 bg-[#EFE8DA] p-3">
          <iframe
            title="Shri Kannan Industries Location - Ganapathy, Coimbatore"
            src="https://www.google.com/maps?q=Ganapathy,+Coimbatore+641006&output=embed"
            className="h-[340px] w-full rounded-xl grayscale-[35%] contrast-[95%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </section>
    </PageShell>
  );
}
