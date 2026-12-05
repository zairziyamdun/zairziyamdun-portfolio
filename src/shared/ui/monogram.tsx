/** Временный знак до утверждения персонального логотипа. */
export function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="relative grid size-8 place-items-center rounded-sm border border-fg font-mono text-xs font-medium"
    >
      ZZ
      <span className="absolute -top-px -right-px size-1.5 bg-signal" />
    </span>
  );
}
