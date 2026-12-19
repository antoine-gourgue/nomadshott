/** Props of {@link SectionLabel}. */
export interface SectionLabelProps {
  /** Two-digit section number. */
  readonly number: string;
  readonly label: string;
}

/**
 * Section overline: number, short rule and label. Never animated.
 */
export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <p className="m-0 flex items-center gap-4 text-[12px] font-bold uppercase tracking-[0.14em] text-fg-muted">
      <span className="tabular-nums text-fg">{number}</span>
      <span aria-hidden="true" className="h-px w-10 bg-line" />
      {label}
    </p>
  );
}
