import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/locales";

interface SoftwarePageProps {
  params: Promise<{ locale: string }>;
}

export default async function SoftwareDevelopmentPage({ params }: SoftwarePageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale);
  const software = dictionary.software;

  return (
    <PageShell title={software.hero.title} description={software.hero.description} kicker={software.hero.tagline}>
      <FadeIn className="grid gap-6 md:grid-cols-3">
        {software.strengths.map((item) => (
          <div key={item.title} className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </FadeIn>
      <FadeIn className="rounded-3xl bg-[#f7f2ff] p-8">
        <h3 className="text-lg font-semibold text-[#6b2fb3]">{software.services.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{software.services.intro}</p>
        <ul className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
          {software.services.items.map((item) => (
            <li key={item} className="rounded-2xl bg-white/70 px-4 py-3 shadow-sm">
              {item}
            </li>
          ))}
        </ul>
      </FadeIn>
      <FadeIn className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">{software.technologies.title}</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {software.technologies.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">{software.modernization.title}</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {software.modernization.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </FadeIn>
      <FadeIn className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm text-sm text-slate-600">
        {software.closing}
      </FadeIn>
    </PageShell>
  );
}
