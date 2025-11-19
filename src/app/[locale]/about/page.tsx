import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/locales";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale;
  const dictionary = getDictionary(rawLocale);
  const about = dictionary.about;

  return (
    <PageShell title={about.hero.title} description={about.hero.intro}>
      <FadeIn className="space-y-4">
        {about.focus.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-slate-600">
            {paragraph}
          </p>
        ))}
      </FadeIn>
      <FadeIn className="grid gap-6 sm:grid-cols-3">
        {about.values.items.map((item) => (
          <div key={item.title} className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </FadeIn>
      <FadeIn className="space-y-4 rounded-3xl bg-[#f7f2ff] p-8">
        <h3 className="text-lg font-semibold text-[#6b2fb3]">{about.mission.title}</h3>
        {about.mission.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-slate-600">
            {paragraph}
          </p>
        ))}
      </FadeIn>
    </PageShell>
  );
}
