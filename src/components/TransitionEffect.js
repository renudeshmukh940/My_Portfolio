import { motion, useReducedMotion } from 'framer-motion';

export default function TransitionEffect() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="site-route-indicator"
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: 1, opacity: 0 }}
      transition={{ scaleX: { duration: 0.32 }, opacity: { delay: 0.27, duration: 0.18 } }}
    />
  );
}
