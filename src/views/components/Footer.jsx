import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, Instagram, Facebook } from 'lucide-react';
import { BRAND_MODEL, NAV_LINKS } from '../../models/brandModel';

export default function Footer() {
  const brand = BRAND_MODEL;

  return (
    <footer className="border-t border-[#2C2A27]/10 bg-[#EFE8DA] text-[#2C2A27]">
      <div className="rj-container py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-3.5">
              <img
                src="/images/logo.png"
                alt={brand.name}
                className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col justify-center text-right">
                <span className="font-serif text-2xl sm:text-[28px] font-semibold leading-none tracking-tight text-[#14769B]">
                  {brand.name}
                </span>
                <span className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase leading-none tracking-[0.2em] text-[#14769B]">
                  &amp; {brand.interiorUnit}
                </span>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#5C564E]">
              25+ years of making custom wooden furniture and complete home &amp; office
              interiors across South India.{' '}
              <span className="italic text-[#2C2A27]">{brand.tagline}.</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D93829]/30 bg-[#F7F2E8] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D93829]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D93829]" />
                25+ Years of Experience
              </div>
              <a
                href={brand.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Shri Kannan Industries Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#14769B]/25 bg-[#F7F2E8] text-[#14769B] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={brand.facebook}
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
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="editorial-link hover:text-[#14769B]">
                    {link.label}
                  </Link>
                </li>
              ))}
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
                <span>{brand.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                  {brand.phones.map((phone, idx) => (
                    <span key={phone} className="inline-flex items-center gap-2">
                      <a
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#14769B]"
                      >
                        {phone}
                      </a>
                      {idx < brand.phones.length - 1 && <span>|</span>}
                    </span>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                <div className="flex flex-col">
                  {brand.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="hover:text-[#14769B]"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#14769B]" />
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#14769B]"
                >
                  {brand.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#2C2A27]/10 pt-6 text-xs text-[#5C564E] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {brand.name} &amp; {brand.interiorUnit}. All rights
            reserved.
          </p>
          <p className="font-serif text-sm italic text-[#0E4F69]">
            “{brand.promise}.”
          </p>
        </div>
      </div>
    </footer>
  );
}
