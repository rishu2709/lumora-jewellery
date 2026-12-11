"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Clock } from "lucide-react";

const INITIAL_VALUES = {
  fullName: "",
  email: "",
  phone: "",
  category: "",
  message: "",
};

const ENQUIRY_CATEGORIES = [
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Bespoke Consultation",
];

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter at least 2 characters.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address (e.g. name@example.com).";
  }

  const normalizedPhone = values.phone.replace(/[\s-]/g, "");
  const indianMobilePattern = /^[6-9]\d{9}$/;
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!indianMobilePattern.test(normalizedPhone)) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number starting with 6–9.";
  }

  if (!values.category) {
    errors.category = "Please select a jewellery category.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter a brief message about your enquiry.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submittedRecord) {
      setSubmittedRecord(null);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedRecord(null);
      return;
    }

    setErrors({});
    setSubmittedRecord({
      name: values.fullName.trim(),
      category: values.category,
    });
    setValues(INITIAL_VALUES);
  }

  function fieldClassName(hasError) {
    return `min-h-12 w-full border px-4 py-3 text-sm text-[#111111] placeholder:text-[#111111]/40 transition-colors focus:outline-none ${
      hasError
        ? "border-red-600 bg-red-50/50 focus:border-red-700"
        : "border-[#111111]/20 bg-[#F5F5F2] focus:border-[#111111] focus:bg-white"
    }`;
  }

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111111]/60">
            Private Concierge
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
            Let&apos;s Find Your Perfect Piece.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#111111]/75">
            Schedule a private viewing at our Kala Ghoda salon or speak with a
            LUMORA specialist for sizing, custom orders, and gift curation.
          </p>

          <dl className="mt-8 space-y-5 border-t border-[#111111]/10 pt-8 text-sm">
            <div className="flex items-start gap-3.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                aria-hidden="true"
              />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111111]/55">
                  Mumbai Flagship Studio
                </dt>
                <dd className="mt-1 font-medium text-[#111111]">
                  14 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                aria-hidden="true"
              />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111111]/55">
                  Email Concierge
                </dt>
                <dd className="mt-1">
                  <a
                    href="mailto:concierge@lumorastudio.in"
                    className="font-medium text-[#111111] underline decoration-[#B7F000] decoration-2 underline-offset-4 hover:text-[#111111]/75"
                  >
                    concierge@lumorastudio.in
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                aria-hidden="true"
              />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111111]/55">
                  Studio Desk
                </dt>
                <dd className="mt-1">
                  <a
                    href="tel:+912248907310"
                    className="font-medium text-[#111111] hover:underline"
                  >
                    +91 22 4890 7310
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                aria-hidden="true"
              />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111111]/55">
                  Hours
                </dt>
                <dd className="mt-1 font-medium text-[#111111]">
                  Tuesday – Sunday · 11:00 AM – 7:30 PM IST
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 flex items-center gap-4 border-t border-[#111111]/10 pt-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#111111]/55">
              Follow Studio
            </span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#111111]/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#B7F000]"
            >
              Instagram
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#111111]/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#B7F000]"
            >
              Pinterest
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-[#111111]/15 bg-white p-6 sm:p-8 lg:p-10">
            {submittedRecord && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 flex items-start gap-3 border border-[#111111] bg-[#B7F000]/30 p-4 text-sm text-[#111111]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">
                    Thank you, {submittedRecord.name}. Your enquiry has been
                    received.
                  </p>
                  <p className="mt-1 text-xs text-[#111111]/80">
                    A LUMORA stylist specializing in{" "}
                    <span className="font-semibold">
                      {submittedRecord.category}
                    </span>{" "}
                    will respond within one studio day. (Demonstration only — no
                    data was transmitted externally.)
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-fullName"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(event) =>
                      handleChange("fullName", event.target.value)
                    }
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "enquiry-fullName-error" : undefined
                    }
                    placeholder="Ananya Sharma"
                    className={fieldClassName(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p
                      id="enquiry-fullName-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "enquiry-email-error" : undefined
                    }
                    placeholder="ananya@example.com"
                    className={fieldClassName(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p
                      id="enquiry-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]"
                  >
                    Phone Number (India) <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    value={values.phone}
                    onChange={(event) =>
                      handleChange("phone", event.target.value)
                    }
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "enquiry-phone-error" : "enquiry-phone-hint"
                    }
                    placeholder="9876543210"
                    className={fieldClassName(Boolean(errors.phone))}
                  />
                  {errors.phone ? (
                    <p
                      id="enquiry-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.phone}
                    </p>
                  ) : (
                    <p
                      id="enquiry-phone-hint"
                      className="mt-1.5 text-xs text-[#111111]/55"
                    >
                      10-digit Indian mobile number
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-category"
                    className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]"
                  >
                    Jewellery Category <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="enquiry-category"
                    name="category"
                    required
                    value={values.category}
                    onChange={(event) =>
                      handleChange("category", event.target.value)
                    }
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={
                      errors.category ? "enquiry-category-error" : undefined
                    }
                    className={fieldClassName(Boolean(errors.category))}
                  >
                    <option value="">Select a category</option>
                    {ENQUIRY_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p
                      id="enquiry-category-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.category}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(event) =>
                    handleChange("message", event.target.value)
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "enquiry-message-error" : undefined
                  }
                  placeholder="Share preferred ring sizes, occasion dates, or specific LUMORA pieces you would like to view..."
                  className={fieldClassName(Boolean(errors.message))}
                />
                {errors.message && (
                  <p
                    id="enquiry-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center border border-[#111111] bg-[#111111] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#B7F000] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:w-auto"
              >
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
