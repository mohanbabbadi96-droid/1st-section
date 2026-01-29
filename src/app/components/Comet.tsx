import { motion } from 'motion/react';

interface CometProps {
  delay?: number;
  duration?: number;
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
}

export function Comet({
  delay = 0,
  duration = 2,
  startX = -10,
  startY = Math.random() * 100,
  endX = 110,
  endY = Math.random() * 100,
}: CometProps) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      initial={{ x: `${startX}vw`, y: `${startY}vh`, opacity: 0 }}
      animate={{
        x: `${endX}vw`,
        y: `${endY}vh`,
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: 3,
        ease: 'easeInOut',
      }}
    >
      <div className="relative">
        {/* Comet head */}
        <div className="w-3 h-3 bg-yellow-300 rounded-full shadow-[0_0_10px_#fde047,0_0_20px_#fde047]" />
        {/* Comet tail */}
        <div
          className="absolute top-1 right-3 h-1 bg-gradient-to-r from-yellow-300 to-transparent"
          style={{ width: '60px' }}
        />
      </div>
    </motion.div>
  );
}
