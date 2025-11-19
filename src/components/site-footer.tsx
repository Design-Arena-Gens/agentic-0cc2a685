"use client";

import Link from "next/link";
import { useLocale } from "./locale-context";
import { buildLocaleHref } from "@/lib/utils";

export function SiteFooter() {
  const { locale, dictionary } = useLocale();
  const contact = dictionary.shared.contact;

  return (
    <footer className="mt-24 border-t border-purple-100/60 bg-gradient-to-b from-white via-white to-[#f7f2ff]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md space-y-4">
          <h2 className="text-lg font-semibold text-[#6b2fb3]">FinBridge</h2>
          <p className="text-sm leading-relaxed text-slate-600">{dictionary.shared.tagline}</p>
          <p className="text-sm leading-relaxed text-slate-600">{dictionary.footer.rights}</p>
        </div>
        <div className="grid gap-6 text-sm text-slate-600 sm:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#6b2fb3]">{contact.heading}</h3>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {contact.addressLabel}
              </span>
              <span className="block text-sm text-slate-600">{contact.address}</span>
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {contact.emailLabel}
              </span>
              <Link
                href={`mailto:${contact.email}`}
                className="text-[#6b2fb3] transition hover:text-[#4d1f87]"
              >
                {contact.email}
              </Link>
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {contact.phoneLabel}
              </span>
              <ul className="space-y-1">
                {contact.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="text-[#6b2fb3] transition hover:text-[#4d1f87]"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#6b2fb3]">FinBridge</h3>
            <ul className="space-y-2">
              {dictionary.navigation.slice(0, 5).map((item) => (
                <li key={`footer-${item.slug || "home"}`}>
                  <Link
                    href={buildLocaleHref(locale, item.slug)}
                    className="transition hover:text-[#6b2fb3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={buildLocaleHref(locale, "contact")}
              className="inline-flex rounded-full border border-[#6b2fb3] px-4 py-2 text-sm font-semibold text-[#6b2fb3] transition hover:bg-[#6b2fb3] hover:text-white"
            >
              {dictionary.home.hero.primaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
