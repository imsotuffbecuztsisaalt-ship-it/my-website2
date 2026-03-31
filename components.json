import { useState, useEffect, useRef } from "react";

/**
 * PerimeterLight
 * Renders an SVG that sits absolutely over its parent and animates
 * a glowing light beam travelling around the border perimeter.
 *
 * Usage: place inside a `position: relative` parent.
 */
export default function PerimeterLight({ borderRadius = 20 }) {
  const ref = useRef(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;

    const update = () => {
      setDims({ w: parent.offsetWidth, h: parent.offsetHeight });
    };

    const ro = new ResizeObserver(update);
    ro.observe(parent);
    update();
    return () => ro.disconnect();
  }, []);

  if (!dims.w || !dims.h) {
    return <div ref={ref} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />;
  }

  const W = dims.w;
  const H = dims.h;
  const r = borderRadius;

  // Approximate perimeter length
  const perim = 2 * (W + H) - (8 - 2 * Math.PI) * r;
  const dashLen = perim * 0.07;   // light segment = 7% of perimeter
  const gap = perim - dashLen;
  const speed = `${(perim / 130).toFixed(2)}s`;

  return (
    <div
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 10,
        overflow: "visible",
      }}
    >
      <svg
        width={W}
        height={H}
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        {/* Static dim border */}
        <rect
          x="1" y="1"
          width={W - 2} height={H - 2}
          rx={r} ry={r}
          fill="none"
          stroke="rgba(168,85,247,0.1)"
          strokeWidth="1"
        />

        {/* Primary light beam */}
        <rect
          x="1" y="1"
          width={W - 2} height={H - 2}
          rx={r} ry={r}
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={`${dashLen} ${gap}`}
          className="perimeter-beam-primary"
          style={{ animationDuration: speed, animationDelay: "0s" }}
        />

        {/* Secondary softer beam, offset half a cycle */}
        <rect
          x="1" y="1"
          width={W - 2} height={H - 2}
          rx={r} ry={r}
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={`${dashLen * 0.5} ${gap + dashLen * 0.5}`}
          className="perimeter-beam-secondary"
          style={{
            animationDuration: speed,
            animationDelay: `${(perim / 130 / 2).toFixed(2)}s`,
          }}
        />
      </svg>
    </div>
  );
}
