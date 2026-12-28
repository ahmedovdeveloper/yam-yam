import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkSurface?: boolean;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  darkSurface = false,
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-8 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#231f1b] to-[#14120f] text-[#e7e5e0]/70'
            : 'bg-gradient-to-br from-[#f2f1ec] to-[#e5e2dc] text-[#57534e]'
        } ${className}`}
      >
        <Utensils className="h-8 w-8 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="max-w-xs text-sm font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
