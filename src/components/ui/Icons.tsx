import type { CSSProperties } from 'react';

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}

/**
 * Five-point gold star used inside guest testimonial cards (15x14.25).
 */
export function StarIcon({ className = '', size = 15, color = '#d4be6e' }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={(size * 14.25) / 15}
      viewBox="0 0 15 14.25"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 7.5 0 L 9.818 4.696 L 15 5.444 L 11.25 9.104 L 12.135 14.265 L 7.5 11.829 L 2.865 14.265 L 3.75 9.104 L 0 5.444 L 5.183 4.696 Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Botanical leaf bullet icon used for therapist credentials (10x20.48).
 */
export function CredentialLeafIcon({
  className = '',
  color = '#8b5524',
}: Omit<IconProps, 'size'>) {
  return (
    <svg
      className={className}
      width={10}
      height={21}
      viewBox="0 0 10 21"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 6.082 1.298 C 5.569 0.371 4.432 0.371 3.919 1.298 C 1.158 6.298 -2.14 14.072 2.262 18.898 C 4.212 21.034 5.792 21.034 7.739 18.898 C 12.141 14.072 8.842 6.298 6.082 1.298 Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Left carousel arrow (30x25) used in the Our Team slider button.
 */
export function ArrowLeftIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width={30}
      height={25}
      viewBox="0 0 30 24.725"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 12.362 0 L 14.872 2.45 L 6.727 10.613 L 30 10.613 L 30 14.113 L 6.727 14.113 L 14.872 22.275 L 12.362 24.725 L 0 12.362 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Right carousel arrow (30x25) used in the Our Team slider button.
 */
export function ArrowRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width={30}
      height={25}
      viewBox="0 0 30 24.725"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 17.638 0 L 15.128 2.45 L 23.273 10.613 L 0 10.613 L 0 14.113 L 23.273 14.113 L 15.128 22.275 L 17.638 24.725 L 30 12.362 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * FAQ accordion chevron glyph matching reference path (rotates smoothly when expanded).
 */
export function FaqChevronIcon({
  isOpen,
  className = '',
}: {
  isOpen: boolean;
  className?: string;
}) {
  const style: CSSProperties = {
    transform: isOpen ? 'rotate(0deg)' : 'rotate(90deg)',
    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return (
    <svg
      className={className}
      style={style}
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 9 4.5 L 16.5 12 L 9 19.5"
        stroke="#473d33"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Editorial small divider dot beneath Why Choose Us stats (8x8).
 */
export function StatDotIcon({
  active = true,
  className = '',
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-block h-2 w-2 rounded-full transition-opacity ${className}`}
      style={{
        backgroundColor: '#8b5524',
        opacity: active ? 1 : 0.28,
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Process step illustration rendered as a crisp CSS mask over #503011
 * so local SVG paths display reliably at their reference dimensions.
 */
export function ProcessIllustration({
  src,
  width,
  height,
  className = '',
}: {
  src: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <div
      className={`shrink-0 ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: '#503011',
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Minimalist serif-tone woman profile mark rendered inside Our Services intro cell.
 */
export function ServicesFaceMark({ className = '' }: { className?: string }) {
  return (
    <img
      src="/icons/services-face.svg"
      alt=""
      aria-hidden="true"
      className={`select-none pointer-events-none object-contain ${className}`}
    />
  );
}

/**
 * LinkedIn social icon for Team member profiles.
 */
export function LinkedInIcon({ className = '' }: { className?: string }) {
  return (
    <img
      src="/icons/linkedin.svg"
      alt=""
      aria-hidden="true"
      width={23}
      height={23}
      className={`block shrink-0 ${className}`}
    />
  );
}

/**
 * Instagram social icon for Team member profiles.
 */
export function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <img
      src="/icons/instagram.svg"
      alt=""
      aria-hidden="true"
      width={23}
      height={23}
      className={`block shrink-0 ${className}`}
    />
  );
}
