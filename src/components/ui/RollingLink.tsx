import type { MouseEventHandler } from 'react';

interface RollingLinkProps {
  label: string;
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  defaultColor?: string;
  hoverColor?: string;
  className?: string;
}

/**
 * Vertically rolling 48px Playfair Display link used inside the navigation
 * menu overlay and footer navigation list.
 */
export function RollingLink({
  label,
  href,
  onClick,
  defaultColor = '#473d33',
  hoverColor = '#8b5524',
  className = '',
}: RollingLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`luxy-roll-link ${className}`}
    >
      <span className="luxy-roll-link-track">
        <span className="luxy-roll-link-item" style={{ color: defaultColor }}>
          {label}
        </span>
        <span
          className="luxy-roll-link-item"
          style={{ color: hoverColor }}
          aria-hidden="true"
        >
          {label}
        </span>
      </span>
    </a>
  );
}
