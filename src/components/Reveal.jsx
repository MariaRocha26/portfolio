import { motion, useReducedMotion } from 'framer-motion';

/**
 * Fade + slide-up on scroll into view. Honors prefers-reduced-motion
 * (renders statically with no transform when motion is reduced).
 */
export default function Reveal({ children, className, delay = 0, as = 'div' }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
