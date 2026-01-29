import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface AnimatedButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function AnimatedButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
}: AnimatedButtonProps) {
  const baseClasses =
    variant === 'primary'
      ? 'bg-yellow-400 hover:bg-yellow-500 text-black'
      : 'bg-black hover:bg-gray-900 text-white border border-white';

  return (
    <motion.button
      onClick={onClick}
      className={`px-8 py-4 rounded-md font-semibold transition-all shadow-lg ${baseClasses} ${className}`}
      whileHover={{
        scale: 1.05,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.button>
  );
}
