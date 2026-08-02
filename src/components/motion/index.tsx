'use client';

import type { ReactNode } from 'react';
import {
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;
const transition = { duration: 0.72, ease };

const motionTags = {
  div: m.div,
  section: m.section,
  article: m.article,
  aside: m.aside,
  header: m.header,
  footer: m.footer,
  span: m.span,
};

type MotionTag = keyof typeof motionTags;

type MotionPrimitiveProps = {
  as?: MotionTag;
  children: ReactNode;
  className?: string;
};

type RevealProps = MotionPrimitiveProps & {
  amount?: number;
  delay?: number;
  mode?: 'up' | 'fade' | 'hero';
};

function StaticTag({
  as = 'div',
  children,
  className,
}: MotionPrimitiveProps) {
  const Tag = as;

  return <Tag className={className}>{children}</Tag>;
}

export function Reveal({
  as = 'div',
  children,
  className,
}: RevealProps) {
  return (
    <StaticTag as={as} className={className}>
      {children}
    </StaticTag>
  );
}

type StaggerGroupProps = MotionPrimitiveProps & {
  amount?: number;
  delay?: number;
};

export function StaggerGroup({
  as = 'div',
  children,
  className,
}: StaggerGroupProps) {
  return (
    <StaticTag as={as} className={className}>
      {children}
    </StaticTag>
  );
}

type StaggerItemProps = MotionPrimitiveProps & {
  hover?: 'none' | 'lift' | 'image';
};

export function StaggerItem({
  as = 'div',
  children,
  className,
  hover = 'none',
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <StaticTag as={as} className={className}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag = motionTags[as];

  return (
    <LazyMotion features={domAnimation}>
      <MotionTag
        className={className}
        variants={{
          hidden: { opacity: 0, y: 22, scale: hover === 'lift' ? 0.985 : 1 },
          visible: { opacity: 1, y: 0, scale: 1 },
        }}
        whileHover={
          hover === 'lift'
            ? { y: -6, scale: 1.01 }
            : hover === 'image'
              ? { y: -4 }
              : undefined
        }
        transition={transition}
      >
        {children}
      </MotionTag>
    </LazyMotion>
  );
}

export function Magnetic({ children, className }: MotionPrimitiveProps) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.4 });

  if (shouldReduceMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.span
        className={className}
        style={{ x: springX, y: springY }}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const offsetX = event.clientX - rect.left - rect.width / 2;
          const offsetY = event.clientY - rect.top - rect.height / 2;

          x.set(Math.max(-6, Math.min(6, offsetX * 0.08)));
          y.set(Math.max(-4, Math.min(4, offsetY * 0.08)));
        }}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
      >
        {children}
      </m.span>
    </LazyMotion>
  );
}
