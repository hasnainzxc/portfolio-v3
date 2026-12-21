/**
 * Fixed background layer (behind everything): three soft blurred blobs.
 * Static by default; slow drift only ≥768px with no reduced-motion preference (see globals.css).
 * Also renders the SVG filter used by `.glass-refract` (Chromium-only nav refraction).
 */
export function Backdrop() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="backdrop-blob backdrop-blob--apricot" />
        <div className="backdrop-blob backdrop-blob--sand" />
        <div className="backdrop-blob backdrop-blob--rose" />
      </div>
      <svg
        aria-hidden="true"
        focusable="false"
        width="0"
        height="0"
        className="pointer-events-none absolute size-0 overflow-hidden"
      >
        <filter
          id="lg-refract"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.018"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="soft"
            scale="24"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </>
  );
}

/** 24px dot grid with a radial fade — hero only. Place inside a `relative isolate` section. */
export function HeroDots() {
  return (
    <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 -z-10" />
  );
}
