"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Dictionary } from "@/lib/i18n/types";
import { Locale } from "@/lib/i18n/locales";
import { buildLocaleHref } from "@/lib/utils";

interface HomePageProps {
  dictionary: Dictionary;
  locale: Locale;
}

const heroVisual = "https://finbridge.uz/wp-content/uploads/2024/08/one.gif";

export function HomePage({ dictionary, locale }: HomePageProps) {
  const { hero, pillars, why, flow, trust, clients } = dictionary.home;
  const clientProfiles = dictionary.shared.clients;

  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#f2e8ff] via-white to-white" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <span className="inline-flex rounded-full border border-[#A566D8]/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#6b2fb3] shadow-sm">
              {hero.highlight}
            </span>
            <h1 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
              {hero.title}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600">{hero.description}</p>
            <p className="max-w-xl text-sm leading-relaxed text-slate-500">{hero.extended}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={buildLocaleHref(locale, hero.primaryCta.href)}
                className="inline-flex items-center justify-center rounded-full bg-[#6b2fb3] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#a566d855] transition hover:bg-[#4d1f87]"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={buildLocaleHref(locale, hero.secondaryCta.href)}
                className="inline-flex items-center justify-center rounded-full border border-[#6b2fb3] px-6 py-3 text-sm font-semibold text-[#6b2fb3] transition hover:bg-[#6b2fb3] hover:text-white"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative flex justify-center"
          >
            <div className="relative h-72 w-full max-w-md rounded-3xl bg-gradient-to-br from-[#6b2fb3] via-[#a566d8] to-[#f1e5ff] p-1 shadow-xl">
              <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-white/90">
                <Image
                  src={heroVisual}
                  alt={hero.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 400px, 320px"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
        <div id="download" className="absolute -bottom-28 left-1/2 hidden h-0 w-0 -translate-x-1/2 md:block" aria-hidden="true" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="group relative overflow-hidden rounded-3xl border border-purple-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#A566D8]/10 blur-3xl transition group-hover:bg-[#6b2fb3]/20" />
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#A566D8]/10 text-sm font-semibold text-[#6b2fb3]">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-slate-900">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              <Link
                href={buildLocaleHref(locale, pillar.href ?? "solutions")}
                className="mt-6 inline-flex items-center text-sm font-semibold text-[#6b2fb3] transition hover:text-[#4d1f87]"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
          className="space-y-5"
        >
          <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{why.title}</h2>
          <p className="text-base leading-relaxed text-slate-600">{why.description}</p>
          <p className="text-sm leading-relaxed text-slate-500">{why.closing}</p>
          <Link
            href={buildLocaleHref(locale, hero.downloadCta.href)}
            className="inline-flex items-center justify-center rounded-full border border-dashed border-[#6b2fb3] px-6 py-2 text-sm font-semibold text-[#6b2fb3] transition hover:bg-[#6b2fb3] hover:text-white"
          >
            {hero.downloadCta.label}
          </Link>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="grid gap-6 rounded-3xl border border-purple-100 bg-white p-8 shadow-sm md:grid-cols-2"
        >
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{flow.title}</h2>
            <p className="text-sm leading-relaxed text-slate-600">{flow.subtitle}</p>
          </div>
          <div className="space-y-6">
            {flow.steps.map((step) => (
              <div key={step.title} className="flex gap-4">
                <span className="mt-1 h-8 w-8 flex-none rounded-full bg-[#A566D8]/10 text-center text-sm font-semibold text-[#6b2fb3] leading-8">
                  {flow.steps.indexOf(step) + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
          className="rounded-3xl bg-gradient-to-br from-[#41177a] via-[#6b2fb3] to-[#a566d8] p-1 shadow-lg"
        >
          <div className="grid gap-6 rounded-[22px] bg-white/95 p-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-slate-900">{trust.title}</h2>
              <p className="text-sm leading-relaxed text-slate-600">{trust.intro}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {trust.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm"
                >
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-8"
        >
          <div className="space-y-3 text-center">
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{clients.title}</h2>
            <p className="text-sm text-slate-600">{clients.subtitle}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {clientProfiles.map((client) => (
              <div key={client.name} className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="relative h-14 w-36">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      className="object-contain"
                      sizes="144px"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">{client.name}</h3>
                    <p className="text-sm text-slate-600">{client.description}</p>
                    <p className="text-sm text-slate-500">{client.highlight}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href={buildLocaleHref(locale, clients.cta.href)}
              className="inline-flex items-center justify-center rounded-full bg-[#6b2fb3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4d1f87]"
            >
              {clients.cta.label}
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
