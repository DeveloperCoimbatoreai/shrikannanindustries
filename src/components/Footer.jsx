import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { BRAND } from '../data/catalogue';

export default function Footer() {
  return (
    <footer className="bg-[#EFE8DA] border-t border-[#2C2A27]/10 text-[#2C2A27]">
      <div className="rj-container py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src="/images/logo.png"
                alt="Shri Kannan Industries"
                className="h-12 w-12 object-contain mix-blend-multiply"
              />
              <div>
                <p className="font-serif text-2xl font-semibold text-[#14769B] leading-none">
                  {BRAND.name}
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C564E]">
                  &amp; {BRAND.interiorUnit}
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#5C564E]">
              25+ years of factory-direct custom steel and wooden furniture manufacturing
              and turnkey interior solutions in Coimbatore.{' '}
              <span className="italic text-[#2C2A27]">{BRAND.tagline}.</span>
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D93829]/30 bg-[#F7F2E8] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D93829]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D93829]" />
              25+ Years of Excellence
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
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#14769B]" />
                <span>
                  <a href="tel:+919750696000" className="hover:text-[#14769B]">
                    {BRAND.phones[0]}
                  </a>{' '}
                  |{' '}
                  <a href="tel:+919750698000" className="hover:text-[#14769B]">
                    {BRAND.phones[1]}
                  </a>
                </span>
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
