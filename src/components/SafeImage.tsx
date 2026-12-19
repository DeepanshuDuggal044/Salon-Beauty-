import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6EAE7] via-[#F3ECE4] to-[#E8DCD0] text-[#6B5D55] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#B08952] mb-2" aria-hidden="true" />
        <span className="font-serif text-base text-[#261E1B]">
          {fallbackLabel || 'LUMIÈRE BEAUTY STUDIO'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
