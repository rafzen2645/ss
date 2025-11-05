"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import type { QuoteFormInput } from "@/lib/validation/forms";
import { quoteFormSchema } from "@/lib/validation/forms";

type Props = {
  locale: string;
};

export default function QuoteForm({ locale }: Props) {
  const t = useTranslations("forms");
  const [loading, setLoading] = useState(false);

  const form = useForm<QuoteFormInput>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      productSpecs: "",
      quantity: "",
      deliveryDate: "",
      additionalNotes: "",
      consent: false,
      locale,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    try {
      const response = await fetch("/api/forms/quote", {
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

      toast.success(t("successQuote"));
      form.reset({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        productSpecs: "",
        quantity: "",
        deliveryDate: "",
        additionalNotes: "",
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
          {form.formState.errors.company ? (
            <span className="text-xs text-red-500">
              {form.formState.errors.company.message}
            </span>
          ) : null}
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-secondary">
          {t("productSpecs")}
        </span>
        <textarea
          rows={4}
          {...form.register("productSpecs")}
          className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
        />
        {form.formState.errors.productSpecs ? (
          <span className="text-xs text-red-500">
            {form.formState.errors.productSpecs.message}
          </span>
        ) : null}
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-secondary">
            {t("quantity")}
          </span>
          <input
            type="text"
            {...form.register("quantity")}
            className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          {form.formState.errors.quantity ? (
            <span className="text-xs text-red-500">
              {form.formState.errors.quantity.message}
            </span>
          ) : null}
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-secondary">
            {t("deliveryDate")}
          </span>
          <input
            type="date"
            {...form.register("deliveryDate")}
            className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-secondary">
          {t("additionalNotes")}
        </span>
        <textarea
          rows={4}
          {...form.register("additionalNotes")}
          className="rounded-lg border border-muted bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
        />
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
