import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { apiClient, resolveImageUrl, SEED_FOOTER_SETTINGS } from '@kannan/database';

export default function Footer() {
  const [footer, setFooter] = useState(SEED_FOOTER_SETTINGS);

  useEffect(() => {
    let active = true;
    apiClient
      .getFooter()
      .then((data) => {
        if (active && data) setFooter(data);
      })
      .catch(() => {
        // Fallback silently to SEED_FOOTER_SETTINGS
      });
    return () => {
      active = false;
    };
  }, []);

  const activeLinks = (footer.explore_links || [])
    .filter((l) => l.is_active !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const activePhones = (footer.phones || []).filter((p) => p.is_active !== false);
  const activeEmails = (footer.emails || []).filter((e) => e.is_active !== false);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
      <div className="rj-container py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-3.5">
              <img
                src={resolveImageUrl(footer.logo_url || '/images/logo.png')}
                alt={footer.logo_alt_text || footer.brand_title}
                className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col justify-center text-right">
                <span className="font-serif text-2xl sm:text-[28px] font-semibold leading-none tracking-tight text-[#14769B]">
                  {footer.brand_title}
                </span>
                {footer.brand_subtitle && (
                  <span className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase leading-none tracking-[0.2em] text-[#14769B]">
                    {footer.brand_subtitle}
                  </span>
                )}
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#5C564E]">
              {footer.summary_text}{' '}
              {footer.tagline_text && (
                <span className="italic text-[#2C2A27]">{footer.tagline_text}</span>
              )}
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#14769B]">
              {footer.explore_heading || 'Explore'}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#5C564E]">
              {activeLinks.map((link) => (
                <li key={link.id || link.label}>
                  {link.is_external || link.href?.startsWith('http') ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link hover:text-[#14769B]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.href || '/'} className="editorial-link hover:text-[#14769B]">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Factory Contact */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#14769B]">
              {footer.contact_heading || 'Factory & Showroom'}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#5C564E]">
              {footer.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                  <span>{footer.address}</span>
                </li>
              )}
              {activePhones.length > 0 && (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                  <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                    {activePhones.map((phone, idx) => (
                      <span key={phone.id || phone.display} className="inline-flex items-center gap-2">
                        <a
                          href={phone.tel_href || `tel:${phone.display.replace(/\s+/g, '')}`}
                          className="hover:text-[#14769B]"
                        >
                          {phone.display}
                        </a>
                        {idx < activePhones.length - 1 && <span>|</span>}
                      </span>
                    ))}
                  </div>
                </li>
              )}
              {activeEmails.length > 0 && (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#14769B]" />
                  <div className="flex flex-col">
                    {activeEmails.map((email) => (
                      <a
                        key={email.id || email.address}
                        href={`mailto:${email.address}`}
                        className="hover:text-[#14769B]"
                      >
                        {email.address}
                      </a>
                    ))}
                  </div>
                </li>
              )}
              {footer.website_url && (
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-[#14769B]" />
                  <a
                    href={footer.website_url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#14769B]"
                  >
                    {footer.website_label || footer.website_url}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#2C2A27]/10 pt-6 text-xs text-[#5C564E] sm:flex-row sm:items-center">
          <p>{footer.copyright_text}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:ml-auto sm:justify-end">
            {footer.bottom_quote && (
              <p className="font-serif text-sm italic text-[#0E4F69]">
                “{footer.bottom_quote}”
              </p>
            )}
            <p className="text-xs text-[#5C564E]">
              Developed by :{' '}
              <a
                href="https://coimbatore.ai/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#14769B] transition-colors hover:text-[#0E4F69] hover:underline"
              >
                coimbatore.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
