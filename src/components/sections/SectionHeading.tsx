import { SectionLabel } from "./SectionLabel";

/** Props of {@link SectionHeading}. */
export interface SectionHeadingProps {
  /** Two-digit section number. */
  readonly number: string;
  /** Short overline label. */
  readonly label: string;
  readonly title: string;
  /** Id of the title, referenced by the section's `aria-labelledby`. */
  readonly titleId: string;
  /** One factual sentence next to the title. */
  readonly line: string;
}

/**
 * Head of a home section: numbered overline, big title and one sentence beside it.
 */
export function SectionHeading({ number, label, title, titleId, line }: SectionHeadingProps) {
  return (
    <>
      <SectionLabel number={number} label={label} />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id={titleId} className="m-0 text-[clamp(40px,5.6vw,80px)] leading-none font-semibold tracking-[-0.03em]">
          {title}
        </h2>
        <p className="m-0 max-w-[40ch] text-[19px] text-fg-muted">{line}</p>
      </div>
    </>
  );
}
