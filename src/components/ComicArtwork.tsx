import React, { useState } from 'react';
import { Eye } from 'lucide-react';

interface ComicArtworkProps {
  src: string;
  alt: string;
  aspectClass?: string;
  caption?: string;
  captionTitle?: string;
  className?: string;
  priority?: boolean;
}

export const ComicArtwork: React.FC<ComicArtworkProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  caption,
  captionTitle,
  className = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative comic-panel overflow-hidden bg-[#122340] ${className}`}>
      <div className={`relative w-full h-full ${aspectClass} overflow-hidden`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover object-center block"
          />
        ) : (
          <div className="w-full h-full bg-[#122340] halftone-navy flex flex-col items-center justify-center p-6 text-center text-[#F7F3E9]">
            <div className="w-16 h-16 border-2 border-[#F4B41A] bg-[#D92323]/20 flex items-center justify-center mb-3">
              <Eye className="w-8 h-8 text-[#D92323]" aria-hidden="true" />
            </div>
            <p className="font-comic-display text-xl tracking-wide uppercase text-[#F4B41A]">
              {captionTitle || 'Visual Plate Unavailable'}
            </p>
            <p className="text-xs text-[#F7F3E9]/80 max-w-xs mt-1">{alt}</p>
          </div>
        )}

        {caption && (
          <figcaption className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md comic-caption px-3.5 py-2.5 text-xs sm:text-sm leading-snug">
            {captionTitle && (
              <span className="block font-comic-display text-sm tracking-wide uppercase text-[#D92323] mb-0.5">
                {captionTitle}
              </span>
            )}
            <span className="font-medium text-[#14171F]">{caption}</span>
          </figcaption>
        )}
      </div>
    </figure>
  );
};
