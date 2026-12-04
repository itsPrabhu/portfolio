import type { PointerEvent, ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface InteractiveTiltProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function InteractiveTilt({ children, className, maxTilt = 5 }: InteractiveTiltProps) {
  const prefersReducedMotion = useReducedMotion();
  const targetRotateX = useMotionValue(0);
  const targetRotateY = useMotionValue(0);
  const rotateX = useSpring(targetRotateX, { stiffness: 220, damping: 24, mass: 0.55 });
  const rotateY = useSpring(targetRotateY, { stiffness: 220, damping: 24, mass: 0.55 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    targetRotateX.set((0.5 - y) * maxTilt * 2);
    targetRotateY.set((x - 0.5) * maxTilt * 2);
  };

  const resetTilt = () => {
    targetRotateX.set(0);
    targetRotateY.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ perspective: 900, rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      {children}
    </motion.div>
  );
}
