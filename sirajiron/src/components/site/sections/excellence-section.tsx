"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Leaf, FlaskConical, Award } from "lucide-react";

type ExcellenceItem = {
  title?: string;
  description?: string;
  icon?: string;
};

type Props = {
  data: {
    title?: string;
    items?: ExcellenceItem[];
  } | undefined;
};

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  "shield-check": ShieldCheck,
  leaf: Leaf,
  "flask-conical": FlaskConical,
};

export default function ExcellenceSection({ data }: Props) {
  if (!data) return null;

  return (
    <section id="excellence" className="bg-muted/40 py-16 lg:py-24">
      <div className="container space-y-10">
        <div className="flex flex-col gap-3 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl font-semibold text-secondary"
          >
            {data.title ?? "Siraj Iron Excellence"}
          </motion.h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {data.items?.map((item, index) => {
            const Icon = iconMap[item.icon ?? ""] ?? Award;
            return (
              <motion.div
                key={`${item.title}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="rounded-2xl bg-white p-8 shadow-card"
              >
                <Icon className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-secondary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
