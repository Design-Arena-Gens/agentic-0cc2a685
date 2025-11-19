import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Locale, isLocale } from "@/lib/i18n/locales";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocaleHome({ params }: PageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale as Locale;
  const dictionary = getDictionary(locale);

  return <HomePage dictionary={dictionary} locale={locale} />;
}
