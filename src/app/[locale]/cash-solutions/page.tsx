import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/locales";

interface CashSolutionsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function CashSolutionsPage({ params }: CashSolutionsPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale);
  const cash = dictionary.cash;

  return (
    <PageShell title={cash.hero.title} description={cash.hero.description}>
      <FadeIn className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
        <h3 className="text-base font-semibold text-slate-900">{cash.challenges.title}</h3>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
          {cash.challenges.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          {cash.challenges.list.map((item) => (
            <li key={item} className="relative rounded-2xl bg-[#f7f2ff] px-4 py-3 pl-6">
              <span className="absolute left-2 top-3 h-2 w-2 rounded-full bg-[#6b2fb3]" />
              {item}
            </li>
          ))}
        </ul>
      </FadeIn>
      <FadeIn className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">{cash.improvements.title}</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {cash.improvements.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">{cash.features.title}</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {cash.features.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </FadeIn>
      <FadeIn className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm text-sm text-slate-600">
        {cash.conclusion}
      </FadeIn>
    </PageShell>
  );
}
