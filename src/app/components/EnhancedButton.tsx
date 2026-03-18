import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface EnhancedButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export function EnhancedButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
}: EnhancedButtonProps) {
  const baseStyles = 'px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300';
  const variantStyles =
    variant === 'primary'
      ? 'bg-primary text-white hover:bg-primary/90'
      : 'bg-secondary text-white hover:bg-secondary/90';

  return (
    <motion.button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
      whileHover={{
        scale: 1.05,
        boxShadow: '0 0 20px rgba(131, 19, 229, 0.6)',
      }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: [
          '0 0 0px rgba(131, 19, 229, 0)',
          '0 0 10px rgba(131, 19, 229, 0.3)',
          '0 0 0px rgba(131, 19, 229, 0)',
        ],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
    >
      {children}
    </motion.button>
  );
}
