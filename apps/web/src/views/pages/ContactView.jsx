import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, CheckCircle2, Send, Clock, Instagram, Facebook } from 'lucide-react';
import { useContactViewModel } from '../../viewmodels/useContactViewModel';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';

export default function ContactView() {
  const {
    brand,
    categories,
    form,
    submitted,
    submitting,
    error,
    handleChange,
    handleSubmit,
    resetForm,
  } = useContactViewModel();

  return (
    <PageShell>
      <section className="rj-container pt-16 pb-12 md:pt-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
            Get In Touch
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-[#14769B] md:text-6xl">
            Let’s Talk About Your Space
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C564E]">
            Tell us what you are looking for—whether it is a single study table or a full
            home or office setup. Our team will get back to you with a clear, honest
            quote.
          </p>
        </Reveal>
      </section>

      <section className="rj-container pb-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <Reveal className="flex flex-col justify-between rounded-2xl border border-[#2C2A27]/10 bg-[#EFE8DA] p-8 md:p-10 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14769B]">
                Factory &amp; Direct Showroom
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#0E4F69]">
                {brand.name}
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#5C564E]">
                &amp; {brand.interiorUnit}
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
                    <p className="mt-1 leading-relaxed">{brand.address}</p>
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
                      {brand.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="hover:text-[#14769B]"
                        >
                          {phone}
                        </a>
                      ))}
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
                      {brand.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="break-all hover:text-[#14769B]"
                        >
                          {email}
                        </a>
                      ))}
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
                      href={brand.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-[#14769B] hover:underline"
                    >
                      {brand.websiteLabel}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F2E8] text-[#14769B]">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Instagram
                    </p>
                    <a
                      href={brand.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-[#14769B] hover:underline"
                    >
                      {brand.instagramHandle || 'shrikannanindustries'}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F2E8] text-[#14769B]">
                    <Facebook className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C564E]">
                      Facebook
                    </p>
                    <a
                      href={brand.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-[#14769B] hover:underline"
                    >
                      {brand.facebookName || 'Sk Furn'}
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
                    <p className="mt-1">{brand.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-10 border-t border-[#2C2A27]/10 pt-5">
              <p className="font-serif text-lg italic text-[#0E4F69]">
                “{brand.promise}.”
              </p>
            </div>
          </Reveal>

          {/* Right Column: Enquiry Form */}
          <Reveal
            delay={0.1}
            className="rounded-2xl border border-[#2C2A27]/10 bg-[#F7F2E8] p-8 shadow-[0_18px_50px_rgba(44,42,39,0.05)] md:p-10 lg:col-span-7"
          >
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
                    Thank You! We’ve Got Your Enquiry
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C564E]">
                    Thanks, <span className="font-semibold text-[#2C2A27]">{form.name}</span>.
                    Our team will look over your details for{' '}
                    <span className="font-semibold text-[#2C2A27]">{form.category}</span>{' '}
                    and get in touch with you soon.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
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
                      Share your requirements—we’ll help you pick the right design and
                      materials.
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
                        {categories.map((opt) => (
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

                  {error && (
                    <p className="rounded-xl border border-[#D93829]/30 bg-[#D93829]/10 px-4 py-2.5 text-xs font-medium text-[#D93829]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14769B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E8] transition-all duration-300 hover:bg-[#0E4F69] hover:shadow-lg active:scale-[0.99] disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? 'Sending...' : 'Submit Enquiry'}
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>

        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-[#2C2A27]/10 bg-[#EFE8DA] p-3">
          <iframe
            title="Shri Kannan Industries Location"
            src={brand.mapEmbedUrl || 'https://www.google.com/maps?q=Ganapathy,+Coimbatore+641006&output=embed'}
            className="h-[340px] w-full rounded-xl grayscale-[35%] contrast-[95%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {brand.mapLink && (
            <div className="px-2 pt-3 pb-1 text-right">
              <a
                href={brand.mapLink}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-xs font-semibold uppercase tracking-[0.14em] text-[#14769B]"
              >
                Open in Google Maps
              </a>
            </div>
          )}
        </Reveal>
      </section>
    </PageShell>
  );
}
