import { motion } from 'motion/react';

export function FloatingElements() {
  const symbols = ['⚡', '🔥', '💜', '⭐', '✨', '🌸', '🎌', '🗡️'];

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {symbols.map((symbol, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: index * 0.5,
            ease: 'easeInOut',
          }}
        >
          {symbol}
        </motion.div>
      ))}
    </div>
  );
}
