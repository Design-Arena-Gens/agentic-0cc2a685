import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Locale, isLocale } from "@/lib/i18n/locales";
import { buildLocaleHref } from "@/lib/utils";

interface ImportPageProps {
  params: Promise<{ locale: string }>;
}

export default async function ImportSubstitutionPage({ params }: ImportPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale as Locale);
  const locale = rawLocale as Locale;
  const content = dictionary.import;

  return (
    <PageShell title={content.hero.title} description={content.hero.description}>
      <FadeIn className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900">{content.reasons.title}</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {content.reasons.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </FadeIn>
      <FadeIn className="grid gap-6 md:grid-cols-3">
        {content.offerings.map((offering) => (
          <div key={offering.title} className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">{offering.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{offering.description}</p>
          </div>
        ))}
      </FadeIn>
      <FadeIn className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm text-sm text-slate-600">
          <h3 className="text-base font-semibold text-slate-900">{content.cases.title}</h3>
          <p className="mt-3 leading-relaxed">{content.cases.description}</p>
        </div>
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm text-sm text-slate-600">
          <h3 className="text-base font-semibold text-slate-900">{content.support.title}</h3>
          <p className="mt-3 leading-relaxed">{content.support.description}</p>
        </div>
      </FadeIn>
      <FadeIn className="text-center">
        <Link
          href={buildLocaleHref(locale, content.cta.href)}
          className="inline-flex items-center justify-center rounded-full bg-[#6b2fb3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4d1f87]"
        >
          {content.cta.label}
        </Link>
      </FadeIn>
    </PageShell>
  );
}
