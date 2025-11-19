import { notFound } from "next/navigation";
import Image from "next/image";
import { PageShell } from "@/components/page-shell";
import { FadeIn } from "@/components/fade-in";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/locales";

interface ClientsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function ClientsPage({ params }: ClientsPageProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const dictionary = getDictionary(rawLocale);
  const clientsPage = dictionary.clientsPage;
  const clients = dictionary.shared.clients;

  return (
    <PageShell title={clientsPage.hero.title} description={clientsPage.hero.description}>
      <FadeIn className="grid gap-6 md:grid-cols-2">
        {clients.map((client) => (
          <div key={client.name} className="flex flex-col gap-4 rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
            <div className="relative h-16 w-40">
              <Image
                src={client.logo}
                alt={client.name}
                fill
                className="object-contain"
                sizes="160px"
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-slate-900">{client.name}</h3>
              <p className="text-sm text-slate-600">{client.description}</p>
              <p className="text-sm text-slate-500">{client.highlight}</p>
            </div>
          </div>
        ))}
      </FadeIn>
    </PageShell>
  );
}
