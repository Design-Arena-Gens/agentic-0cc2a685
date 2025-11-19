import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Locale, isLocale } from "@/lib/i18n/locales";
import { buildLocaleHref } from "@/lib/utils";

interface PartnersPageProps {
  params: Promise<{ locale: string }>;
}

export default async function PartnersPage({ params }: PartnersPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale as Locale);
  const locale = rawLocale as Locale;
  const partners = dictionary.partners;

  return (
    <PageShell title={partners.title} description={partners.description}>
      <FadeIn className="rounded-3xl border border-purple-100 bg-white p-8 text-center text-sm text-slate-600">
        <p>{dictionary.shared.contact.heading}</p>
        <Link
          href={buildLocaleHref(locale, "contact")}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#6b2fb3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4d1f87]"
        >
          {dictionary.home.hero.primaryCta.label}
        </Link>
      </FadeIn>
    </PageShell>
  );
}
