"use client";

import { motion } from "framer-motion";

type AboutData = {
  title?: string;
  body?: string;
  stats?: Array<{ label: string; value: string }>;
};

type Props = {
  data: AboutData | undefined;
};

export default function AboutSection({ data }: Props) {
  if (!data) return null;

  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="container grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl font-semibold text-secondary"
          >
            {data.title ?? "About Siraj Iron"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base leading-relaxed text-muted-foreground"
          >
            {data.body}
          </motion.p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {data.stats?.map((stat, index) => (
            <motion.div
              key={`${stat.label}-${index}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="rounded-2xl border border-muted bg-muted/30 p-6 text-center shadow-subtle"
            >
              <div className="font-display text-3xl font-semibold text-primary">
                {stat.value}
              </div>
              <div className="text-xs font-medium uppercase tracking-widest text-secondary/70">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
