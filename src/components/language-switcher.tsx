"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, Locale } from "@/lib/i18n/locales";
import { buildLocaleHref } from "@/lib/utils";
import { useLocale } from "./locale-context";

interface LanguageSwitcherProps {
  label: string;
}

export function LanguageSwitcher({ label }: LanguageSwitcherProps) {
  const { locale } = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const [, ...rest] = segments;
  const relativePath = rest.join("/");

  const handleChange = (nextLocale: Locale) => {
    const target = relativePath;
    router.push(buildLocaleHref(nextLocale, target));
  };

  return (
    <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
      <span className="hidden sm:inline">{label}</span>
      <select
        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#A566D8]"
        value={locale}
        onChange={(event) => handleChange(event.target.value as Locale)}
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {item.toUpperCase()}
          </option>
        ))}
      </select>
    </label>
  );
}
