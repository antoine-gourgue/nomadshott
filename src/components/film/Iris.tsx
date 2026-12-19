import { useId } from "react";
import type { Ref } from "react";
import { BLADES, GLASS, LENS } from "@/lib/film/shutter";

/** Props of the lens overlay. */
interface IrisProps {
  readonly ref: Ref<SVGSVGElement>;
  readonly className?: string | undefined;
}

const INDEXES = Array.from({ length: BLADES }, (_, i) => i);

/** Aperture scale engraved on the barrel; the open one is in white. */
const STOPS = ["1.4", "2", "2.8", "4", "5.6", "8", "11", "16"];
const OPEN_STOP = 2;

/** Thin rings of the barrel, in lens units. */
const RINGS = [GLASS * 1.005, LENS * 0.93, LENS * 1.1, LENS * 1.32];

/** Plane covering any screen around the lens, in lens units. */
const FAR = 100000;

/**
 * Camera lens drawn over a full-screen scene, in lens units centred on the glass: barrel
 * with its knurled ring and engraved aperture scale, coated glass, and the nine blades
 * of the iris at the back. Hidden until `drawIris` places and shapes it.
 */
export function Iris({ ref, className }: IrisProps) {
  const id = useId().replace(/:/g, "");
  const glassCircle = `M${GLASS},0 A${GLASS},${GLASS} 0 1 0 ${-GLASS},0 A${GLASS},${GLASS} 0 1 0 ${GLASS},0 Z`;
  return (
    <svg ref={ref} className={className} style={{ display: "none" }} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <clipPath id={`${id}-glass`}>
          <circle r={GLASS} />
        </clipPath>
        <radialGradient id={`${id}-barrel`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={LENS * 1.55}>
          <stop offset="0.55" stopColor="#1b1c1f" />
          <stop offset="0.62" stopColor="#0a0a0b" />
          <stop offset="0.66" stopColor="#232428" />
          <stop offset="0.7" stopColor="#0d0d0e" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <radialGradient id={`${id}-coat`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#7cffc4" stopOpacity="0.16" />
          <stop offset="0.35" stopColor="#8a5cff" stopOpacity="0.12" />
          <stop offset="0.7" stopColor="#ff5ca8" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g data-lens="">
        <path
          d={`M${-FAR},${-FAR} H${FAR} V${FAR} H${-FAR} Z ${glassCircle}`}
          fillRule="evenodd"
          fill={`url(#${id}-barrel)`}
        />
        <circle r={LENS * 1.02} fill="none" stroke="#000" strokeWidth={LENS * 0.14} strokeDasharray="11 22" opacity="0.9" />
        <circle
          r={LENS * 1.02}
          fill="none"
          stroke="#2e3035"
          strokeWidth={LENS * 0.14}
          strokeDasharray="10 23"
          strokeDashoffset="13"
          opacity="0.7"
        />
        {RINGS.map((r, k) => (
          <circle
            key={r}
            r={r}
            fill="none"
            stroke={k ? "#3a3c42" : "#6d7078"}
            strokeWidth={k ? 0.8 : 1.2}
            vectorEffect="non-scaling-stroke"
            opacity="0.8"
          />
        ))}
        {STOPS.map((stop, k) => {
          const angle = -Math.PI / 2 - 0.85 + k * 0.243;
          const x = LENS * 1.21 * Math.cos(angle);
          const y = LENS * 1.21 * Math.sin(angle);
          return (
            <text
              key={stop}
              x={x.toFixed(1)}
              y={y.toFixed(1)}
              fill={k === OPEN_STOP ? "#fff" : "#9a9da5"}
              fontSize={LENS * 0.075}
              fontWeight="600"
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${((angle * 180) / Math.PI + 90).toFixed(2)} ${x.toFixed(1)} ${y.toFixed(1)})`}
            >
              {stop}
            </text>
          );
        })}
        <circle cy={-LENS * 1.12} r={LENS * 0.018} fill="#fff" />
        <g clipPath={`url(#${id}-glass)`}>
          {INDEXES.map((i) => (
            <path key={`b${i}`} data-blade={i} />
          ))}
          {INDEXES.map((i) => (
            <path
              key={`s${i}`}
              data-edge={i}
              stroke="#000"
              strokeOpacity="0.6"
              strokeWidth="4"
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
          ))}
          {INDEXES.map((i) => (
            <path
              key={`e${i}`}
              data-edge={i}
              stroke="#8e929b"
              strokeOpacity="0.5"
              strokeWidth="0.8"
              vectorEffect="non-scaling-stroke"
              fill="none"
            />
          ))}
          <path
            data-rim=""
            fill="none"
            stroke="#b9bdc6"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            style={{ opacity: "var(--iris-detail, 1)" }}
          />
        </g>
        <circle r={GLASS} fill={`url(#${id}-coat)`} style={{ mixBlendMode: "screen", opacity: "var(--lens-framing, 1)" }} />
        <path
          d={`M${-GLASS * 0.7},${-GLASS * 0.35} A${GLASS * 0.85},${GLASS * 0.85} 0 0 1 ${GLASS * 0.1},${-GLASS * 0.78}`}
          stroke="#fff"
          strokeOpacity="0.22"
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
          fill="none"
          strokeLinecap="round"
          style={{ opacity: "var(--lens-framing, 1)" }}
        />
      </g>
    </svg>
  );
}
