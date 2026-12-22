import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, Instagram, Facebook } from 'lucide-react';
import { BRAND } from '../data/catalogue';

export default function Footer() {
  return (
    <footer className="bg-[#EFE8DA] border-t border-[#2C2A27]/10 text-[#2C2A27]">
      <div className="rj-container py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-3.5 rounded-xl border border-[#2C2A27]/10 bg-[#F7F2E8] px-4 py-3 shadow-[0_6px_20px_rgba(44,42,39,0.05)]"
            >
              <img
                src="/images/logo.png"
                alt="Shri Kannan Industries"
                className="h-14 w-14 shrink-0 object-contain mix-blend-multiply"
              />
              <div className="flex h-14 flex-col justify-between py-0.5">
                <p className="font-serif text-[25px] font-semibold leading-none tracking-tight text-[#14769B]">
                  {BRAND.name}
                </p>
                <p className="text-[11px] font-semibold uppercase leading-none tracking-[0.18em] text-[#14769B]">
                  &amp; {BRAND.interiorUnit}
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#5C564E]">
              25+ years of factory-direct custom interior and wooden furniture
              manufacturing and turnkey interior solutions in South India.{' '}
              <span className="italic text-[#2C2A27]">{BRAND.tagline}.</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D93829]/30 bg-[#F7F2E8] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D93829]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D93829]" />
                25+ Years of Excellence
              </div>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Shri Kannan Industries Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#14769B]/25 bg-[#F7F2E8] text-[#14769B] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Shri Kannan Industries Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#14769B]/25 bg-[#F7F2E8] text-[#14769B] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#14769B]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#5C564E]">
              <li>
                <Link to="/" className="editorial-link hover:text-[#14769B]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="editorial-link hover:text-[#14769B]">
                  About Our Story
                </Link>
              </li>
              <li>
                <Link to="/commercial" className="editorial-link hover:text-[#14769B]">
                  Office &amp; Institutional
                </Link>
              </li>
              <li>
                <Link to="/home-interiors" className="editorial-link hover:text-[#14769B]">
                  Home Furniture &amp; Interiors
                </Link>
              </li>
              <li>
                <Link to="/contact" className="editorial-link hover:text-[#14769B]">
                  Contact &amp; Custom Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Factory Contact */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#14769B]">
              Factory &amp; Showroom
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#5C564E]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                  <a href="tel:+919750696000" className="hover:text-[#14769B]">
                    {BRAND.phones[0]}
                  </a>
                  <span>|</span>
                  <a href="tel:+919750698000" className="hover:text-[#14769B]">
                    {BRAND.phones[1]}
                  </a>
                  <span>|</span>
                  <a href="tel:+919750626000" className="hover:text-[#14769B]">
                    {BRAND.phones[2]}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                <div className="flex flex-col">
                  <a
                    href={`mailto:${BRAND.emails[0]}`}
                    className="hover:text-[#14769B]"
                  >
                    {BRAND.emails[0]}
                  </a>
                  <a
                    href={`mailto:${BRAND.emails[1]}`}
                    className="hover:text-[#14769B]"
                  >
                    {BRAND.emails[1]}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#14769B]" />
                <a
                  href={BRAND.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#14769B]"
                >
                  {BRAND.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#2C2A27]/10 pt-6 text-xs text-[#5C564E] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.name} &amp; {BRAND.interiorUnit}. All rights
            reserved.
          </p>
          <p className="italic font-serif text-sm text-[#0E4F69]">
            “{BRAND.promise}.”
          </p>
        </div>
      </div>
    </footer>
  );
}
