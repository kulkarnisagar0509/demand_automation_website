// The supplied Demand Automation lockup (assets-src/logos), with only its white background removed.
// Its black lettering needs a white or light surface, so it is never placed directly on charcoal.
const LOGO_RATIO = 2010 / 317;

export default function Logo({ height = 38, className = '', priority = false }) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet="/brand/da-logo-horizontal-56.webp 1x, /brand/da-logo-horizontal-112.webp 2x, /brand/da-logo-horizontal-168.webp 3x"
      />
      <img
        className={className}
        src="/brand/da-logo-horizontal-112.png"
        alt="Demand Automation"
        width={Math.round(height * LOGO_RATIO)}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}
