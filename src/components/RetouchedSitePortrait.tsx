type Props = { className?: string };

const PHOTO = "/noemi-tomassetti.png";

/**
 * Non-destructive retouch of the original site photograph.
 * Original file, identity, hair, background and clothing stay unchanged.
 */
export function RetouchedSitePortrait({ className }: Props) {
  return (
    <svg
      viewBox="0 0 1254 1254"
      width="1254"
      height="1254"
      preserveAspectRatio="xMidYMin slice"
      role="img"
      aria-label="Noemi Tomassetti, Assistente Virtuale"
      className={className}
    >
      <defs>
        <filter id="photo-face-feather" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter id="photo-eye-feather" x="-35%" y="-50%" width="170%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="photo-face-light">
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.035" intercept="0.013" />
            <feFuncG type="linear" slope="1.035" intercept="0.013" />
            <feFuncB type="linear" slope="1.035" intercept="0.013" />
          </feComponentTransfer>
        </filter>
        <filter id="photo-eye-light">
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.045" intercept="0.007" />
            <feFuncG type="linear" slope="1.045" intercept="0.007" />
            <feFuncB type="linear" slope="1.045" intercept="0.007" />
          </feComponentTransfer>
        </filter>
        <mask id="photo-face-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
          <ellipse cx="615" cy="560" rx="226" ry="263" fill="white" filter="url(#photo-face-feather)" />
        </mask>
        <mask id="photo-eye-left" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
          <ellipse cx="504" cy="503" rx="43" ry="17" fill="white" filter="url(#photo-eye-feather)" />
        </mask>
        <mask id="photo-eye-right" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
          <ellipse cx="656" cy="460" rx="43" ry="17" fill="white" filter="url(#photo-eye-feather)" />
        </mask>
      </defs>
      <image href={PHOTO} x={0} y={0} width={1254} height={1254} />
      <image href={PHOTO} x={0} y={0} width={1254} height={1254}
        mask="url(#photo-face-mask)" filter="url(#photo-face-light)" opacity={0.72} />
      <image href={PHOTO} x={0} y={0} width={1254} height={1254}
        mask="url(#photo-eye-left)" filter="url(#photo-eye-light)"
        transform="translate(0,-29) scale(1,1.058)" opacity={0.7} />
      <image href={PHOTO} x={0} y={0} width={1254} height={1254}
        mask="url(#photo-eye-right)" filter="url(#photo-eye-light)"
        transform="translate(0,-26.7) scale(1,1.058)" opacity={0.7} />
    </svg>
  );
}
