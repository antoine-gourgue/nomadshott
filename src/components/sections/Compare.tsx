"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { MediaFrame } from "@/components/media/MediaFrame";
import type { CompareSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

const TAG =
  "pointer-events-none absolute top-4 bg-black/60 px-2.5 py-1 text-[11px] font-bold tracking-[0.14em] uppercase";

/** Props of {@link Compare}. */
export interface CompareProps {
  readonly section: CompareSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Before and after: the raw photo and the finished one in the same frame, split by a
 * line the visitor drags (or moves with the arrow keys through the range input).
 */
export function Compare({ section, number }: CompareProps) {
  const [split, setSplit] = useState(50);
  const { before, after } = section.comparison;

  return (
    <section
      id={section.anchor}
      aria-labelledby={`${section.key}-title`}
      className="px-(--gutter) py-[clamp(96px,14vh,160px)]"
    >
      <SectionHeading
        number={number}
        label={section.texts.label}
        title={section.texts.title}
        titleId={`${section.key}-title`}
        line={section.texts.line}
      />

      <div
        className="relative mt-12 w-full overflow-hidden bg-black select-none"
        style={
          {
            aspectRatio: `${after.width} / ${after.height}`,
            "--split": `${split}%`,
          } as CSSProperties
        }
      >
        <MediaFrame photo={after} sizes="100vw" label="Après" />
        <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--split))_0_0)]">
          <MediaFrame photo={before} sizes="100vw" label="Avant" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-(--split) w-px -translate-x-1/2 bg-fg"
        >
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-1/2 items-center justify-center bg-fg">
            <span className="h-3 w-3 rotate-45 border-b-2 border-l-2 border-black" />
            <span className="h-3 w-3 -rotate-[135deg] border-b-2 border-l-2 border-black" />
          </span>
        </div>
        <span className={`${TAG} left-4`}>Avant</span>
        <span className={`${TAG} right-4`}>Après</span>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          aria-label="Part de la photo avant retouche"
          className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none opacity-0"
        />
      </div>
    </section>
  );
}
