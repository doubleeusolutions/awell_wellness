import type { CSSProperties, MouseEventHandler } from 'react';

type PillButtonVariant = 'primary-light' | 'outline-gold' | 'primary-white';

interface RollingButtonProps {
  label: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  variant?: PillButtonVariant;
  className?: string;
  type?: 'button' | 'submit';
  fullWidthMobile?: boolean;
}

/**
 * Reference Framer pill CTA button featuring expanding background fill
 * on hover and vertically rolling uppercase Lato labels.
 */
export function RollingButton({
  label,
  href,
  onClick,
  variant = 'primary-light',
  className = '',
  type = 'button',
  fullWidthMobile = true,
}: RollingButtonProps) {
  const isOutlineGold = variant === 'outline-gold';
  const isWhite = variant === 'primary-white';

  const containerStyle: CSSProperties = isOutlineGold
    ? {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(5px)',
        WebkitBackdropFilter: 'blur(5px)',
        border: '2px solid #d4be6e',
      }
    : isWhite
      ? {
          backgroundColor: '#ffffff',
          border: '2px solid transparent',
        }
      : {
          backgroundColor: '#fff9f2',
          border: '2px solid transparent',
        };

  const fillColor = isOutlineGold ? '#d4be6e' : '#503011';
  const defaultTextColor = isOutlineGold ? '#fff9f2' : '#473d33';
  const hoverTextColor = isOutlineGold ? '#473d33' : '#d9c9b8';

  const widthClasses = fullWidthMobile ? 'w-full min-[810px]:w-auto' : '';

  const innerContent = (
    <>
      <span
        className="luxy-btn-fill"
        style={{ backgroundColor: fillColor }}
        aria-hidden="true"
      />
      <span className="luxy-btn-label-wrap">
        <span className="luxy-btn-label-track">
          <span className="luxy-btn-label" style={{ color: defaultTextColor }}>
            {label}
          </span>
          <span
            className="luxy-btn-label"
            style={{ color: hoverTextColor }}
            aria-hidden="true"
          >
            {label}
          </span>
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        style={containerStyle}
        className={`luxy-pill-btn ${widthClasses} ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      style={containerStyle}
      className={`luxy-pill-btn ${widthClasses} ${className}`}
    >
      {innerContent}
    </button>
  );
}
