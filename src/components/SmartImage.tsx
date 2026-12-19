import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-navy text-white/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-8 w-8 text-amber-gold-light mb-2" strokeWidth={1.5} />
        <span className="text-xs max-w-xs leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
