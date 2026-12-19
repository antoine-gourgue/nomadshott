import type { Ref } from "react";

/** Props of the iris overlay. */
interface IrisProps {
  readonly ref: Ref<SVGSVGElement>;
  readonly className?: string | undefined;
}

/**
 * Camera iris drawn over a full-screen scene: a black plate pierced by the aperture and
 * the edges of its blades. Hidden until `drawIris` shapes it.
 */
export function Iris({ ref, className }: IrisProps) {
  return (
    <svg ref={ref} className={className} style={{ display: "none" }} aria-hidden="true" preserveAspectRatio="none">
      <path data-part="plate" fill="#0b0b0c" fillRule="evenodd" />
      <path data-part="blades" fill="none" stroke="#34353a" strokeWidth="1.2" />
    </svg>
  );
}
