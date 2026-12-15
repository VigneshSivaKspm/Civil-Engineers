import { useState } from 'react';

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  fallbackLabel = 'Conceptual Engineering Visual',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-blueprint-pale-grid border border-[#D4DEE8] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#2457F5]">
          {fallbackLabel}
        </span>
        <span className="mt-2 text-[13px] text-[#586779] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
