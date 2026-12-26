import React from "react";

/** Path for a pointed (mihrab) arch of the given width and height. `shoulder` is where the curve starts. */
export function archPath(w: number, h: number, shoulder: number) {
  const s = shoulder;
  return `M0,${h} V${s} C0,${(s * 0.45).toFixed(0)} ${(w * 0.28).toFixed(0)},${(s * 0.12).toFixed(0)} ${w / 2},0 C${(w * 0.72).toFixed(0)},${(s * 0.12).toFixed(0)} ${w},${(s * 0.45).toFixed(0)} ${w},${s} V${h} Z`;
}

interface ArchProps {
  src: string;
  alt: string;
  /** Intrinsic drawing size; the SVG scales to its container width. */
  width?: number;
  height?: number;
  shoulder?: number;
  /** Gap between the image and the gold outline. */
  gap?: number;
  stroke?: string;
  className?: string;
  priority?: boolean;
}

/**
 * An image clipped to a pointed arch with a thin gold outline around it.
 * Rendered as one SVG so the clip and the outline always stay aligned.
 */
export default function Arch({
  src,
  alt,
  width = 420,
  height = 640,
  shoulder,
  gap = 16,
  stroke = "#c9a15d",
  className = "",
  priority = false,
}: ArchProps) {
  const sh = shoulder ?? Math.round(height * 0.37);
  const W = width + gap * 2;
  const H = height + gap;
  const id = React.useId().replace(/:/g, "");
  const d = archPath(width, height, sh);
  const sx = (W - 2) / width;
  const sy = (H - 1) / height;
  return (
    <svg
      className={className}
      viewBox={`${-gap} ${-gap} ${W} ${H}`}
      role="img"
      aria-label={alt}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <defs>
        <clipPath id={`arch-${id}`}>
          <path d={d} />
        </clipPath>
      </defs>
      <image
        href={src}
        width={width}
        height={height}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#arch-${id})`}
        {...(priority ? { fetchPriority: "high" as const } : {})}
      />
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        transform={`translate(${width / 2},${height}) scale(${sx},${sy}) translate(${-width / 2},${-height})`}
      />
    </svg>
  );
}
