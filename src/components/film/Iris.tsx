import { useId } from "react";
import type { Ref } from "react";
import { BLADES } from "@/lib/film/shutter";

/** Props of the iris overlay. */
interface IrisProps {
  readonly ref: Ref<SVGSVGElement>;
  readonly className?: string | undefined;
}

const INDEXES = Array.from({ length: BLADES }, (_, i) => i);

/**
 * Camera diaphragm drawn over a full-screen scene: curved blades of dark metal, each
 * with its sheen, the shadow of the next blade and a highlight on their shared edge,
 * around an aperture with a bright rim. Hidden until `drawIris` shapes it.
 */
export function Iris({ ref, className }: IrisProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg ref={ref} className={className} style={{ display: "none" }} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        {INDEXES.map((i) => (
          <linearGradient key={`m${i}`} id={`${id}-metal-${i}`} data-metal={i} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0c0d0f" />
            <stop offset="0.16" data-sheen={i} stopColor="#26272b" />
            <stop offset="0.5" stopColor="#121316" />
            <stop offset="1" stopColor="#050506" />
          </linearGradient>
        ))}
        {INDEXES.map((i) => (
          <linearGradient key={`s${i}`} id={`${id}-shade-${i}`} data-shade={i} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#000" stopOpacity="0.75" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        ))}
        <clipPath id={`${id}-blades`}>
          <path data-clip="" clipRule="evenodd" />
        </clipPath>
      </defs>
      {INDEXES.map((i) => (
        <path key={`b${i}`} data-blade={i} fill={`url(#${id}-metal-${i})`} />
      ))}
      <g clipPath={`url(#${id}-blades)`}>
        {INDEXES.map((i) => (
          <path key={`d${i}`} data-shadow={i} fill={`url(#${id}-shade-${i})`} />
        ))}
        <g style={{ opacity: "var(--iris-detail, 1)" }} fill="none">
          {INDEXES.map((i) => (
            <path key={`e${i}`} data-edge={i} stroke="#6b6e75" strokeOpacity="0.55" strokeWidth="1" />
          ))}
        </g>
      </g>
      <g style={{ opacity: "var(--iris-detail, 1)" }} fill="none">
        <path data-rim="" stroke="#000" strokeOpacity="0.6" strokeWidth="5" />
        <path data-rim="" stroke="#8d9098" strokeOpacity="0.85" strokeWidth="1.1" />
      </g>
    </svg>
  );
}
