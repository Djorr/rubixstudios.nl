import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] will-change-[opacity]">
      {children}
    </motion.span>
  );
}

/**
 * Editorial scroll-scrubbed word illumination:
 * Each word gently brightens from muted slate to crisp white as the visitor scrolls past.
 */
export default function ScrollRevealText({ text, as: Tag = 'p', className }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.86', 'end 0.42'],
  });

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');
  return (
    <Tag ref={ref} className={cn('relative', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => {
          const start = idx / words.length;
          const end = Math.min(1, start + 1.8 / words.length);
          return (
            <Word key={`${word}-${idx}`} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          );
        })}
      </span>
    </Tag>
  );
}
