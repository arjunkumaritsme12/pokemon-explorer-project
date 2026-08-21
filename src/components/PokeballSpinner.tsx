export function PokeballSpinner({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="status"
      aria-label="Loading"
      className="animate-spin"
      style={{ animationDuration: '1s' }}
    >
      <circle cx="20" cy="20" r="17.5" fill="var(--color-shell-2)" stroke="var(--color-amber)" strokeWidth="2.5" />
      <path
        d="M2.5 20a17.5 17.5 0 0 1 35 0"
        fill="var(--color-amber)"
        stroke="var(--color-amber)"
        strokeWidth="2.5"
      />
      <line x1="2.5" y1="20" x2="37.5" y2="20" stroke="var(--color-shell)" strokeWidth="2.5" />
      <circle cx="20" cy="20" r="5.5" fill="var(--color-shell-2)" stroke="var(--color-shell)" strokeWidth="2.5" />
    </svg>
  );
}
