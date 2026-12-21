import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClass = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-zinc-900 text-zinc-200 p-6 text-center border border-zinc-800 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-md bg-yellow-400/15 text-yellow-400 flex items-center justify-center mb-3">
          <Layers className="w-5 h-5" />
        </div>
        <p className="text-sm font-medium text-zinc-300 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
