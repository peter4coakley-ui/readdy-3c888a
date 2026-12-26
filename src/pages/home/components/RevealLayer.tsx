import type { MutableRefObject } from 'react';

interface RevealLayerProps {
  imageUrl: string;
  imperativeRef: MutableRefObject<HTMLDivElement | null>;
}

/**
 * Pure presentational layer. The mask-image is updated imperatively
 * inside the parent's RAF loop via `imperativeRef`, so this component
 * never re-renders during cursor movement.
 */
export default function RevealLayer({ imageUrl, imperativeRef }: RevealLayerProps) {
  return (
    <div
      ref={imperativeRef}
      className="absolute inset-0 bg-center bg-cover bg-no-repeat pointer-events-none"
      style={{
        backgroundImage: `url(${imageUrl})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        willChange: 'mask-image',
      }}
      aria-hidden="true"
    />
  );
}