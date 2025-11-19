"use client";

import { motion } from "framer-motion";

interface PageShellProps {
  title: string;
  description?: string;
  kicker?: string;
  children?: React.ReactNode;
}

export function PageShell({ title, description, kicker, children }: PageShellProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4 text-center"
      >
        {kicker ? (
          <span className="inline-flex rounded-full border border-[#A566D8]/30 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#6b2fb3]">
            {kicker}
          </span>
        ) : null}
        <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">{title}</h1>
        {description ? (
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600">
            {description}
          </p>
        ) : null}
      </motion.div>
      {children ? <div className="mt-12 space-y-10">{children}</div> : null}
    </section>
  );
}
