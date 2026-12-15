export default function BlueprintGrid({ dark = false, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${
        dark ? 'bg-blueprint-dark' : 'bg-blueprint-grid'
      } ${className}`}
    />
  );
}
