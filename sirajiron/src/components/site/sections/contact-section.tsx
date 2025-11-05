"use client";

import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "@/components/site/forms/contact-form";

type ContactInfo = {
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
  mapEmbedUrl?: string;
};

type Props = {
  locale: string;
  contact: ContactInfo | null;
};

export default function ContactSection({ locale, contact }: Props) {
  const tContact = useTranslations("contact");
  const tForms = useTranslations("forms");

  return (
    <section id="contact" className="bg-muted/30 py-16 lg:py-24">
      <div className="container grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className="font-display text-3xl font-semibold text-secondary">
            {tForms("contactTitle")}
          </h2>
          <p className="text-base text-muted-foreground">
            {tForms("contactSubtitle")}
          </p>
          <div className="space-y-4 text-sm text-secondary">
            {contact?.address ? (
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-primary" />
                <div>
                  <div className="font-semibold">{tContact("visitUs")}</div>
                  <p>{contact.address}</p>
                </div>
              </div>
            ) : null}
            {contact?.phone ? (
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href={`tel:${contact.phone}`} className="font-semibold text-primary">
                  {contact.phone}
                </a>
              </div>
            ) : null}
            {contact?.email ? (
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href={`mailto:${contact.email}`}
                  className="font-semibold text-primary"
                >
                  {contact.email}
                </a>
              </div>
            ) : null}
            {contact?.hours ? (
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-primary" />
                <span>{contact.hours}</span>
              </div>
            ) : null}
          </div>
          {contact?.mapEmbedUrl ? (
            <div className="overflow-hidden rounded-2xl border border-muted">
              <iframe
                title={tContact("mapTitle")}
                src={contact.mapEmbedUrl}
                width="100%"
                height="260"
                className="w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : null}
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-card">
          <ContactForm locale={locale} />
        </div>
      </div>
    </section>
  );
}
