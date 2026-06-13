"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  CalendarClock,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useBusiness } from "@/components/BusinessContext";
import { phoneHref, whatsappHref } from "@/lib/contact";

type FormValues = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  service: "",
  message: "",
};

export function Contact() {
  const { business } = useBusiness();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  function validate() {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = business.copy.contact.errors.fullName;
    if (!values.phone.trim()) {
      nextErrors.phone = business.copy.contact.errors.phoneRequired;
    } else if (values.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = business.copy.contact.errors.phoneInvalid;
    }
    if (!values.service) nextErrors.service = business.copy.contact.errors.service;
    if (!values.message.trim()) nextErrors.message = business.copy.contact.errors.message;
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = [
      `Hello ${business.name}, I would like to request a service.`,
      "",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Required service: ${values.service}`,
      `Message: ${values.message.trim()}`,
    ].join("\n");

    window.open(whatsappHref(business.whatsapp, message), "_blank", "noopener,noreferrer");
  }

  const contactItems = [
    {
      icon: Phone,
      label: business.copy.contact.labels.phone,
      value: business.phone,
      href: phoneHref(business.phone),
    },
    {
      icon: MessageCircle,
      label: business.copy.contact.labels.whatsapp,
      value: `+${business.whatsapp}`,
      href: whatsappHref(business.whatsapp, `Hello ${business.name}`),
    },
    {
      icon: Mail,
      label: business.copy.contact.labels.email,
      value: business.email,
      href: `mailto:${business.email}`,
    },
    {
      icon: MapPin,
      label: business.copy.contact.labels.address,
      value: business.address,
    },
    {
      icon: Clock3,
      label: business.copy.contact.labels.workingHours,
      value: business.workingHours,
    },
    {
      icon: CalendarClock,
      label: business.copy.contact.labels.emergency,
      value: business.emergencyAvailability,
    },
  ];

  return (
    <section id="contact" className="section-spacing bg-slate-50">
      <div className="page-container grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12">
        <div className="rounded-[24px] bg-slate-950 p-6 text-white sm:p-8 lg:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/60">{business.copy.contact.infoEyebrow}</p>
          <h2 className="mt-3 text-balance text-3xl font-black tracking-[-0.04em] sm:text-4xl">
            {business.copy.contact.infoTitle}
          </h2>
          <p className="mt-5 text-base leading-7 text-white/65">
            {business.copy.contact.infoDescription}
          </p>

          <div className="mt-8 grid gap-3">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-white">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.12em] text-white/45">{item.label}</span>
                    <span className="mt-1 block text-sm font-bold leading-6 text-white">{item.value}</span>
                  </span>
                </>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "WhatsApp" ? "_blank" : undefined}
                  rel={item.label === "WhatsApp" ? "noreferrer" : undefined}
                  className="flex items-center gap-4 rounded-[18px] bg-white/5 p-4 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="flex items-center gap-4 rounded-[18px] bg-white/5 p-4">
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-6 shadow-xl shadow-slate-900/7 ring-1 ring-slate-200 sm:p-8 lg:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">{business.copy.contact.formEyebrow}</p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">{business.copy.contact.formTitle}</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            {business.copy.contact.formDescription}
          </p>

          <form className="mt-8 grid gap-5" noValidate onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={business.copy.contact.labels.fullName} error={errors.name} errorId="name-error">
                <input
                  id="full-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="form-control"
                  placeholder={business.copy.contact.placeholders.fullName}
                />
              </Field>
              <Field label={business.copy.contact.labels.phoneNumber} error={errors.phone} errorId="phone-error">
                <input
                  id="phone-number"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className="form-control"
                  placeholder={business.copy.contact.placeholders.phoneNumber}
                />
              </Field>
            </div>

            <Field label={business.copy.contact.labels.requiredService} error={errors.service} errorId="service-error">
              <select
                id="required-service"
                name="service"
                value={values.service}
                onChange={(event) => setValues((current) => ({ ...current, service: event.target.value }))}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                className="form-control"
              >
                <option value="">{business.copy.contact.placeholders.service}</option>
                {business.services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={business.copy.contact.labels.customerMessage} error={errors.message} errorId="message-error">
              <textarea
                id="customer-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="form-control resize-y"
                placeholder={business.copy.contact.placeholders.message}
              />
            </Field>

            <button type="submit" className="button-primary w-full justify-center sm:w-fit">
              <Send className="size-5" />
              {business.labels.submitEnquiry}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
  errorId,
}: {
  label: string;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-extrabold text-slate-800">
      {label}
      {children}
      {error ? (
        <span id={errorId} className="text-sm font-semibold text-red-600" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
