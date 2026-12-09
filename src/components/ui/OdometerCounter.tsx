import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { LUXY_EASE } from '../../animations/variants';

interface OdometerCounterProps {
  digits: number[];
  suffix?: string;
  fontSize?: number;
  lineHeight?: number;
  color?: string;
  fontWeight?: number;
  letterSpacing?: string;
  triggerOnMount?: boolean;
  className?: string;
}

const DIGIT_STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Vertical rolling odometer digit counter using extra cell stride inside
 * each strip so Playfair Display glyphs never bleed from adjacent rows.
 */
export function OdometerCounter({
  digits,
  suffix = '+',
  fontSize = 45,
  lineHeight = 45,
  color = '#000000',
  fontWeight = 500,
  letterSpacing = '-0.02em',
  triggerOnMount = false,
  className = '',
}: OdometerCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const shouldAnimate = triggerOnMount || inView;

  const clipHeight = Math.ceil(lineHeight * 1.18);
  const stepHeight = Math.ceil(fontSize * 1.6);
  const centerPad = (stepHeight - clipHeight) / 2;

  return (
    <div
      ref={ref}
      className={`inline-flex items-center select-none ${className}`}
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize: `${fontSize}px`,
        fontWeight,
        lineHeight: `${lineHeight}px`,
        letterSpacing,
        color,
      }}
      aria-label={`${digits.join('')}${suffix}`}
    >
      {digits.map((targetDigit, index) => {
        const rollsFrom = index % 2 === 0 ? 0 : 9;
        const targetY = -(targetDigit * stepHeight + centerPad);
        const initialY = -(rollsFrom * stepHeight + centerPad);

        return (
          <span
            key={index}
            className="relative inline-block overflow-hidden"
            style={{ height: `${clipHeight}px`, width: '0.52em' }}
            aria-hidden="true"
          >
            <motion.span
              className="flex flex-col items-center"
              initial={{ y: initialY }}
              animate={{ y: shouldAnimate ? targetY : initialY }}
              transition={{
                duration: 1.05 + index * 0.14,
                delay: triggerOnMount ? 0.15 + index * 0.06 : 0.08 * index,
                ease: LUXY_EASE,
              }}
            >
              {DIGIT_STRIP.map((d) => (
                <span
                  key={d}
                  className="flex items-center justify-center overflow-hidden"
                  style={{ height: `${stepHeight}px`, lineHeight: `${fontSize}px` }}
                >
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
      {suffix && (
        <span
          className="inline-flex items-center"
          style={{ height: `${clipHeight}px`, lineHeight: `${lineHeight}px` }}
          aria-hidden="true"
        >
          {suffix}
        </span>
      )}
    </div>
  );
}
