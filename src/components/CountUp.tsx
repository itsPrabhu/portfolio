import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react';

interface CountUpProps {
  value: string;
}

export function CountUp({ value }: CountUpProps) {
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const prefix = match?.[1] ?? '';
  const suffix = match?.[3] ?? '';
  const decimals = match?.[2].split('.')[1]?.length ?? 0;
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -48px 0px' });
  const prefersReducedMotion = useReducedMotion();
  const count = useMotionValue(prefersReducedMotion ? target : 0);
  const display = useTransform(count, (latest) => {
    const formatted = decimals ? latest.toFixed(decimals) : Math.round(latest).toString();
    return `${prefix}${formatted}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      count.set(target);
      return;
    }
    const controls = animate(count, target, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [count, isInView, prefersReducedMotion, target]);

  if (!match) return <span>{value}</span>;

  return (
    <motion.span
      ref={ref}
      aria-label={value}
      aria-live="off"
      className="inline-block"
      style={{ minWidth: `${value.length}ch` }}
    >
      {display}
    </motion.span>
  );
}
