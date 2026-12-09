import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { LUXY_EASE } from '../../animations/variants';

interface AnimatedHeadingProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2';
  immediate?: boolean;
  delayStart?: number;
}

/**
 * Staggered word-by-word masked reveal observing the outer heading
 * element rather than clipped spans so IntersectionObserver triggers
 * reliably at all viewport sizes and scroll speeds.
 */
export function AnimatedHeading({
  lines,
  className = '',
  as = 'h2',
  immediate = false,
  delayStart = 0.04,
}: AnimatedHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(headingRef, { once: true, amount: 0.01 });
  const visible = immediate || inView;

  const tokenizedLines: { word: string; index: number; isLast: boolean }[][] = [];
  let cursor = 0;
  for (const line of lines) {
    const words = line.split(' ');
    tokenizedLines.push(
      words.map((word, wIdx) => ({
        word,
        index: cursor++,
        isLast: wIdx === words.length - 1,
      }))
    );
  }

  const Tag = as;

  return (
    <Tag ref={headingRef} className={className}>
      {tokenizedLines.map((tokens, lineIdx) => (
        <span key={lineIdx} className="block">
          {tokens.map((token, wordIdx) => (
            <span
              key={`${lineIdx}-${wordIdx}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <motion.span
                className="inline-block"
                initial={{ y: '105%', opacity: 0 }}
                animate={
                  visible
                    ? { y: '0%', opacity: 1 }
                    : { y: '105%', opacity: 0 }
                }
                transition={{
                  duration: 0.68,
                  delay: delayStart + token.index * 0.045,
                  ease: LUXY_EASE,
                }}
              >
                {token.word}
                {!token.isLast ? '\u00A0' : ''}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
