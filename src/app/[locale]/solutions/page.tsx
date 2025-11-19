import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Locale, isLocale } from "@/lib/i18n/locales";
import { buildLocaleHref } from "@/lib/utils";

interface SolutionsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function SolutionsPage({ params }: SolutionsPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale as Locale);
  const locale = rawLocale as Locale;
  const solutions = dictionary.solutions;

  return (
    <PageShell title={solutions.hero.title} description={solutions.hero.description}>
      <FadeIn className="grid gap-6 md:grid-cols-2">
        {solutions.categories.map((category, index) => (
          <div
            key={category.title}
            className="group relative overflow-hidden rounded-3xl border border-purple-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#A566D8]/5 blur-3xl transition group-hover:bg-[#6b2fb3]/20" />
            <div className="relative space-y-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#A566D8]/10 text-sm font-semibold text-[#6b2fb3]">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-slate-900">{category.title}</h3>
              <p className="text-sm text-slate-600">{category.description}</p>
              <Link
                href={buildLocaleHref(locale, category.href ?? "")}
                className="inline-flex items-center text-sm font-semibold text-[#6b2fb3] transition hover:text-[#4d1f87]"
              >
                {dictionary.home.hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        ))}
      </FadeIn>
    </PageShell>
  );
}
