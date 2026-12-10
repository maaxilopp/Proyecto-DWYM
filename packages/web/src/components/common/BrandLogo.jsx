// Logo de la app (una mira). Es el mismo que se dibuja en mobile.
export default function BrandLogo({ size = 40, className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="20" x2="40" y2="20" stroke="var(--px-accent)" strokeWidth="1.5" />
      <line x1="20" y1="0" x2="20" y2="40" stroke="var(--px-accent)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="13.25" fill="none" stroke="var(--px-ink)" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="3.25" fill="#fff" stroke="var(--px-ink)" strokeWidth="1.5" />
    </svg>
  );
}