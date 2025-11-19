import { Locale } from "@/lib/i18n/locales";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function buildLocaleHref(locale: Locale, target: string) {
  if (!target) {
    return `/${locale}`;
  }

  if (target.startsWith("http")) {
    return target;
  }

  if (target.startsWith("#")) {
    return `/${locale}/${target}`;
  }

  const [path, hash] = target.split("#");
  const normalizedPath = path.replace(/^\/+/, "");
  const url = normalizedPath ? `/${locale}/${normalizedPath}` : `/${locale}`;
  return hash ? `${url}#${hash}` : url;
}
