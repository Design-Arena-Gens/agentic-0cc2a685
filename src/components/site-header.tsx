"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "./locale-context";
import { buildLocaleHref, cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";

const logoSrc = "https://finbridge.uz/wp-content/uploads/2024/06/%D0%BB%D0%BE%D0%B3%D0%BE-%D0%BC%D0%B0%D1%88%D0%B8%D0%BD%D0%BA%D0%B02-300x168.png";

export function SiteHeader() {
  const { locale, dictionary } = useLocale();
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const [, ...rest] = segments;
  const currentSlug = rest[0] ?? "";

  return (
    <header className="sticky top-0 z-50 border-b border-purple-100/60 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link href={buildLocaleHref(locale, "")} className="flex items-center gap-3">
          <div className="relative h-10 w-28 sm:h-12 sm:w-36">
            <Image src={logoSrc} alt="FinBridge" fill className="object-contain" sizes="144px" />
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#6b2fb3]">FinBridge</span>
            <span className="text-xs text-slate-500">{dictionary.shared.tagline}</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-4 text-sm font-medium sm:flex">
          {dictionary.navigation.map((item) => {
            const base = item.slug.split("#")[0];
            const isActive = base ? currentSlug.startsWith(base) : rest.length === 0;
            const href = buildLocaleHref(locale, item.slug);
            return (
              <Link
                key={item.slug || "home"}
                href={href}
                className={cn(
                  "rounded-full px-4 py-2 transition",
                  isActive
                    ? "bg-[#A566D8]/10 text-[#6b2fb3]"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher label={dictionary.localeSwitcher} />
        </div>
      </div>
      <nav className="sm:hidden">
        <div className="flex snap-x gap-2 overflow-x-auto px-4 pb-3">
          {dictionary.navigation.map((item) => {
            const base = item.slug.split("#")[0];
            const isActive = base ? currentSlug.startsWith(base) : rest.length === 0;
            const href = buildLocaleHref(locale, item.slug);
            return (
              <Link
                key={item.slug || "home-mobile"}
                href={href}
                className={cn(
                  "snap-start whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition",
                  isActive ? "bg-[#A566D8]/10 text-[#6b2fb3]" : "bg-white text-slate-600 shadow-sm"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
