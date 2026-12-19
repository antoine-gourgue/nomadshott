/** Kinds of project a visitor can pick in the contact form, one at a time. */
export const PROJECT_KINDS = [
  "Photo",
  "Vidéo",
  "Graphisme",
  "Plusieurs",
] as const;

/** One kind of project of {@link PROJECT_KINDS}. */
export type ProjectKind = (typeof PROJECT_KINDS)[number];

/** What a visitor sends through the contact form. */
export interface ContactRequest {
  readonly kind: string;
  readonly name: string;
  readonly email: string;
  readonly company: string;
  readonly place: string;
  readonly dates: string;
  readonly message: string;
}

/** Labels of the fields, in the order they appear in the e-mail. */
const LABELS: Readonly<Record<keyof ContactRequest, string>> = {
  kind: "Type de projet",
  name: "Nom",
  email: "E-mail",
  company: "Entreprise ou marque",
  place: "Lieu",
  dates: "Dates ou échéance",
  message: "Le projet",
};

/** Fields the form cannot be sent without. */
export const REQUIRED_FIELDS = [
  "kind",
  "name",
  "email",
  "message",
] as const satisfies readonly (keyof ContactRequest)[];

/** Label of a field, as shown in the form and in the e-mail. */
export function fieldLabel(field: keyof ContactRequest): string {
  return LABELS[field];
}

/** Subject of the e-mail a request becomes. */
export function requestSubject(request: ContactRequest): string {
  return `Projet ${request.kind.toLowerCase()}, ${request.name}`;
}

/** Body of the e-mail a request becomes: every filled field, then the message. */
export function requestBody(request: ContactRequest): string {
  const lines = (Object.keys(LABELS) as (keyof ContactRequest)[])
    .filter((field) => field !== "message" && request[field].trim() !== "")
    .map((field) => `${LABELS[field]} : ${request[field].trim()}`);
  return `${lines.join("\n")}\n\n${request.message.trim()}\n`;
}

/** `mailto:` link that opens the visitor's mail app with the request written out. */
export function requestMailto(to: string, request: ContactRequest): string {
  return `mailto:${to}?subject=${encodeURIComponent(requestSubject(request))}&body=${encodeURIComponent(requestBody(request))}`;
}
