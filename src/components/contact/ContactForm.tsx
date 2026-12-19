"use client";

import { useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  PROJECT_KINDS,
  REQUIRED_FIELDS,
  fieldLabel,
  requestMailto,
} from "@/lib/content/contact";
import type { ContactRequest } from "@/lib/content/contact";

/** Props of {@link ContactForm}. */
export interface ContactFormProps {
  /** Address the requests go to, and the one the mail app opens on. */
  readonly email: string;
  /** Usual reply delay, given once a request is sent. */
  readonly replyDelay: string;
  /**
   * Form service or server function that receives the request as JSON. Without one, the
   * visitor's mail app opens with the request written out: never a confirmation of a
   * request that was not sent.
   */
  readonly endpoint?: string | undefined;
}

type Field = keyof ContactRequest;

type Status =
  | { readonly kind: "idle" }
  | { readonly kind: "invalid"; readonly fields: readonly Field[] }
  | { readonly kind: "sending" }
  | { readonly kind: "sent" }
  | { readonly kind: "mail" }
  | { readonly kind: "error" };

const INPUT =
  "w-full border-0 border-b border-line bg-transparent py-3 text-[19px] text-fg outline-none transition-colors duration-200 placeholder:text-fg-dim focus:border-fg aria-invalid:border-fg";

/** Reads the request out of the form, every value as typed. */
function readRequest(form: HTMLFormElement): ContactRequest {
  const data = new FormData(form);
  const value = (field: Field): string => {
    const raw = data.get(field);
    return typeof raw === "string" ? raw : "";
  };
  return {
    kind: value("kind"),
    name: value("name"),
    email: value("email"),
    company: value("company"),
    place: value("place"),
    dates: value("dates"),
    message: value("message"),
  };
}

/** Required fields left empty, and the e-mail if it is not one. */
function missingFields(
  form: HTMLFormElement,
  request: ContactRequest,
): Field[] {
  const missing: Field[] = REQUIRED_FIELDS.filter(
    (field) => request[field].trim() === "",
  );
  const email = form.elements.namedItem("email");
  if (
    !missing.includes("email") &&
    email instanceof HTMLInputElement &&
    !email.validity.valid
  )
    missing.push("email");
  return missing;
}

/**
 * Contact form: kind of project as a single choice, name, e-mail, company, place, dates
 * and the project in a few lines. Empty required fields are named before anything is
 * sent; the button says when the request is on its way, and only a positive answer of
 * the endpoint is acknowledged.
 */
export function ContactForm({ email, replyDelay, endpoint }: ContactFormProps) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const statusRef = useRef<HTMLParagraphElement>(null);
  const invalid = (field: Field): boolean =>
    status.kind === "invalid" && status.fields.includes(field);

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const form = event.currentTarget;
    const request = readRequest(form);
    const missing = missingFields(form, request);
    if (missing.length > 0) {
      setStatus({ kind: "invalid", fields: missing });
      const first = form.querySelector<HTMLElement>(`[name="${missing[0]}"]`);
      first?.focus();
      return;
    }
    if (!endpoint) {
      setStatus({ kind: "mail" });
      window.location.href = requestMailto(email, request);
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(request),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus({ kind: "sent" });
      form.reset();
    } catch {
      setStatus({ kind: "error" });
    }
    statusRef.current?.focus();
  };

  const message = ((): ReactNode => {
    switch (status.kind) {
      case "invalid":
        return `Il manque : ${status.fields.map((field) => (field === "email" ? "un e-mail valide" : fieldLabel(field).toLowerCase())).join(", ")}.`;
      case "mail":
        return (
          <>
            Votre messagerie s&apos;ouvre avec votre demande. Si rien ne
            s&apos;ouvre, écrivez à{" "}
            <a
              href={`mailto:${email}`}
              className="text-fg underline underline-offset-4"
            >
              {email}
            </a>
            .
          </>
        );
      case "sent":
        return `Demande envoyée. Réponse sous ${replyDelay}.`;
      case "error":
        return (
          <>
            L&apos;envoi n&apos;a pas abouti. Réessayez, ou écrivez à{" "}
            <a
              href={`mailto:${email}`}
              className="text-fg underline underline-offset-4"
            >
              {email}
            </a>
            .
          </>
        );
      default:
        return null;
    }
  })();

  const label = (field: Field, optional = false): ReactNode => (
    <span className="flex items-baseline justify-between gap-4 text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase">
      {fieldLabel(field)}
      {invalid(field) ? (
        <span className="tracking-normal text-fg normal-case">
          {field === "email" ? "E-mail à vérifier" : "À remplir"}
        </span>
      ) : optional ? (
        <span className="font-normal tracking-normal normal-case">
          Facultatif
        </span>
      ) : null}
    </span>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-10">
      <fieldset
        className="m-0 border-0 p-0"
        aria-invalid={invalid("kind") || undefined}
      >
        <legend className="mb-4 w-full p-0">{label("kind")}</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PROJECT_KINDS.map((kind) => (
            <label
              key={kind}
              className="flex h-[52px] cursor-pointer items-center justify-center border border-line text-[15px] font-semibold transition-colors duration-200 hover:border-fg-muted has-checked:border-fg has-checked:bg-fg has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-fg"
            >
              <input
                type="radio"
                name="kind"
                value={kind}
                className="sr-only"
              />
              {kind}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-10 sm:grid-cols-2">
        <label className="block">
          {label("name")}
          <input
            name="name"
            autoComplete="name"
            required
            aria-invalid={invalid("name") || undefined}
            className={INPUT}
          />
        </label>
        <label className="block">
          {label("email")}
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            aria-invalid={invalid("email") || undefined}
            className={INPUT}
          />
        </label>
        <label className="block">
          {label("company", true)}
          <input name="company" autoComplete="organization" className={INPUT} />
        </label>
        <label className="block">
          {label("place", true)}
          <input
            name="place"
            placeholder="Biarritz, Bordeaux, à l'étranger…"
            className={INPUT}
          />
        </label>
      </div>
      <label className="block">
        {label("dates", true)}
        <input
          name="dates"
          placeholder="Juin 2027, un week-end, dès que possible…"
          className={INPUT}
        />
      </label>
      <label className="block">
        {label("message")}
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Ce que vous voulez montrer, pour qui, et où ce sera publié."
          aria-invalid={invalid("message") || undefined}
          className={`${INPUT} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="inline-flex h-[52px] cursor-pointer items-center bg-fg px-7 text-[13px] font-bold tracking-[0.08em] text-black uppercase transition-colors duration-200 hover:bg-white disabled:cursor-wait disabled:opacity-60"
        >
          {status.kind === "sending" ? "Envoi en cours…" : "Envoyer la demande"}
        </button>
        <p
          ref={statusRef}
          tabIndex={-1}
          role="status"
          className="m-0 max-w-[52ch] text-[15px] text-fg-muted outline-none"
        >
          {message}
        </p>
      </div>
    </form>
  );
}
