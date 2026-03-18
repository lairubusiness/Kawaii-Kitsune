import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

export function ScrollEffect() {
  const { scrollYProgress } = useScroll();
  const [particles, setParticles] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  // Create random particles
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  const purpleFlameOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const energyBeamScale = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <>
      {/* Purple Fire Effect */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-30"
        style={{ opacity: purpleFlameOpacity }}
      >
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute bottom-0 w-2 h-20 bg-gradient-to-t from-[#8313e5] via-[#a040ff] to-transparent rounded-full blur-sm"
              style={{ left: `${particle.x}%` }}
              animate={{
                y: [0, -100, -200, -300],
                opacity: [0, 1, 0.5, 0],
                scale: [0.5, 1, 1.5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: particle.delay,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Energy Beam Effect (Naruto-style) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-screen pointer-events-none z-30"
        style={{ scale: energyBeamScale }}
      >
        <div className="relative w-full h-full">
          {/* Diagonal energy beams */}
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute h-1 bg-gradient-to-r from-transparent via-[#8313e5] to-transparent"
              style={{
                width: '150%',
                top: `${20 + i * 20}%`,
                left: '-25%',
                transform: 'rotate(-15deg)',
                filter: 'blur(2px)',
              }}
              animate={{
                opacity: [0, 1, 0],
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Water Ripple Effect */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-30"
        style={{ opacity: purpleFlameOpacity }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 border-2 border-[#8313e5] rounded-full"
            style={{
              width: '100px',
              height: '100px',
              marginLeft: '-50px',
              marginTop: '-50px',
            }}
            animate={{
              scale: [1, 4, 6],
              opacity: [0.6, 0.3, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 1,
              ease: 'easeOut',
            }}
          />
        ))}
      </motion.div>
    </>
  );
}
