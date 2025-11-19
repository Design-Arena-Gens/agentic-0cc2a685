import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/locales";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale);
  const contact = dictionary.shared.contact;

  return (
    <PageShell title={dictionary.contact.hero.title} description={dictionary.contact.hero.description}>
      <FadeIn className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#6b2fb3]">
            {contact.addressLabel}
          </h3>
          <p className="mt-3 text-sm text-slate-600">{contact.address}</p>
        </div>
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#6b2fb3]">
            {contact.emailLabel}
          </h3>
          <Link
            href={`mailto:${contact.email}`}
            className="mt-3 inline-flex text-sm font-semibold text-[#6b2fb3] transition hover:text-[#4d1f87]"
          >
            {contact.email}
          </Link>
        </div>
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#6b2fb3]">
            {contact.phoneLabel}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {contact.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                  className="font-semibold text-[#6b2fb3] transition hover:text-[#4d1f87]"
                >
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
      <FadeIn className="rounded-3xl border border-purple-100 bg-white p-6 text-sm text-slate-600 shadow-sm">
        {dictionary.contact.formNote}
      </FadeIn>
    </PageShell>
  );
}
