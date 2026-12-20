import { useState } from 'react';
import { Droplets } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackVariant?: 'logo' | 'photo';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackVariant = 'photo',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (fallbackVariant === 'logo') {
      return (
        <div
          className={`inline-flex items-center justify-center rounded-lg bg-primary text-on-primary ${className}`}
          aria-label={alt}
        >
          <Droplets className="w-5 h-5 text-secondary" />
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-container-soft via-surface-container-low to-secondary-fixed/40 text-primary p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-2xl bg-white/90 flex items-center justify-center shadow-sm">
          <Droplets className="w-7 h-7 text-secondary" />
        </div>
        <div className="max-w-xs">
          <p className="font-display font-bold text-sm text-primary">
            {fallbackLabel || 'FIRA Fibre Water'}
          </p>
          <p className="text-xs text-on-surface-variant mt-1">
            7.5g Soluble Fibre · 0g Sugar · 500ml
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
