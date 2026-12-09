interface BrandLogoProps {
  variant?: 'white' | 'black';
  className?: string;
  alt?: string;
}

/**
 * Renders the tightly cropped Awell brand logo image from public/images
 * using inline maxWidth: none so global img reset rules never clamp the crop.
 */
export function BrandLogo({
  variant = 'white',
  className = '',
  alt = 'Awell Wellness Hospital',
}: BrandLogoProps) {
  const src =
    variant === 'black'
      ? '/images/awell-logo-4k-transparent.png'
      : '/images/awell-logo-4k-transparent.png';

  return (
    <span
      className={`relative block overflow-hidden select-none ${className}`}
      style={{ aspectRatio: '357 / 148' }}
    >
      <img
        src={src}
        alt={alt}
        className="pointer-events-none absolute block select-none"
        style={{
          maxWidth: 'none',
          maxHeight: 'none',
          width: '315.126%',
          height: '456.081%',
          left: '-107.563%',
          top: '-176.351%',
        }}
      />
    </span>
  );
}
