import { motion } from 'motion/react';

export function LoadingAnimation() {
  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
      <div className="text-center">
        <motion.div
          className="inline-block"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full" />
        </motion.div>
        <motion.h2
          className="text-3xl font-bold mt-6"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          Loading Kawaii Kitsune...
        </motion.h2>
      </div>
    </div>
  );
}
