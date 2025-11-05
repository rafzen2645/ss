"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import type { ContactFormInput } from "@/lib/validation/forms";
import { contactFormSchema } from "@/lib/validation/forms";

type Props = {
  locale: string;
};

export default function ContactForm({ locale }: Props) {
  const t = useTranslations("forms");
  const [loading, setLoading] = useState(false);

  const form = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      consent: false,
      locale,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    try {
      const response = await fetch("/api/forms/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const body = await response.json();
        toast.error(body.error ?? t("error"));
        return;
      }

      toast.success(t("successContact"));
      form.reset({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        consent: false,
        locale,
      });
    } catch (error) {
      console.error(error);
      toast.error(t("error"));
    } finally {
      setLoading(false);
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-secondary">
            {t("fullName")}
          </span>
          <input
            type="text"
            {...form.register("fullName")}
            className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          {form.formState.errors.fullName ? (
            <span className="text-xs text-red-500">
              {form.formState.errors.fullName.message}
            </span>
          ) : null}
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-secondary">
            {t("email")}
          </span>
          <input
            type="email"
            {...form.register("email")}
            className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          {form.formState.errors.email ? (
            <span className="text-xs text-red-500">
              {form.formState.errors.email.message}
            </span>
          ) : null}
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-secondary">
            {t("phone")}
          </span>
          <input
            type="tel"
            {...form.register("phone")}
            className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          {form.formState.errors.phone ? (
            <span className="text-xs text-red-500">
              {form.formState.errors.phone.message}
            </span>
          ) : null}
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-secondary">
            {t("company")}
          </span>
          <input
            type="text"
            {...form.register("company")}
            className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-secondary">
          {t("message")}
        </span>
        <textarea
          rows={5}
          {...form.register("message")}
          className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
        />
        {form.formState.errors.message ? (
          <span className="text-xs text-red-500">
            {form.formState.errors.message.message}
          </span>
        ) : null}
      </label>
      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input type="checkbox" {...form.register("consent")} />
        <span>{t("consent")}</span>
      </label>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
