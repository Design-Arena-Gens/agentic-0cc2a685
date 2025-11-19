import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/locales";

interface AdmPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AdmPage({ params }: AdmPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale);
  const adm = dictionary.adm;

  return (
    <PageShell title={adm.title} description={adm.description}>
      <FadeIn className="text-center">
        <Link
          href={adm.button.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#6b2fb3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4d1f87]"
        >
          {adm.button.label}
        </Link>
      </FadeIn>
    </PageShell>
  );
}
