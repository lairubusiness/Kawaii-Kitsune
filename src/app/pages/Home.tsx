import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Sparkles, ArrowRight, Star } from 'lucide-react';
import { ParticleBackground } from '../components/ParticleBackground';
import { ScrollEffect } from '../components/ScrollEffect';
import { JapanesePattern } from '../components/JapanesePattern';
import { FloatingElements } from '../components/FloatingElements';
import logo from '../../assets/9c66320f983c7488880aa3ccca314f255f3161cd.png';

const animeCharacters = [
  {
    name: 'Naruto',
    image: 'https://images.unsplash.com/photo-1740644545217-892da8cce224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXJ1dG8lMjBhbmltZSUyMGNoYXJhY3RlcnxlbnwxfHx8fDE3NzM4MDAzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#ff6b35',
  },
  {
    name: 'Demon Slayer',
    image: 'https://images.unsplash.com/photo-1668293750324-bd77c1f08ca9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW1vbiUyMHNsYXllciUyMGFuaW1lfGVufDF8fHx8MTc3MzcyODE2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#c41e3a',
  },
  {
    name: 'Jujutsu Kaisen',
    image: 'https://images.unsplash.com/photo-1722573783415-a2eda4cfcd0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdWp1dHN1JTIwa2Fpc2VuJTIwZ29qb3xlbnwxfHx8fDE3NzM3NDIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#8313e5',
  },
  {
    name: 'Attack on Titan',
    image: 'https://images.unsplash.com/photo-1647505255737-58752dddae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRhY2slMjBvbiUyMHRpdGFuJTIwZXJlbnxlbnwxfHx8fDE3NzM4MDAzMjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#4a5859',
  },
  {
    name: 'Dragon Ball',
    image: 'https://images.unsplash.com/photo-1659646240684-a405b508c41f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFnb24lMjBiYWxsJTIwZ29rdXxlbnwxfHx8fDE3NzM4MDAzMjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#ff8c00',
  },
  {
    name: 'One Piece',
    image: 'https://images.unsplash.com/photo-1658233427921-ea472627412c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmUlMjBwaWVjZSUyMGx1ZmZ5fGVufDF8fHx8MTc3Mzc0MjEzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#dc143c',
  },
  {
    name: 'My Hero Academia',
    image: 'https://images.unsplash.com/photo-1665042099439-39d93c1117e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteSUyMGhlcm8lMjBhY2FkZW1pYSUyMGRla3V8ZW58MXx8fHwxNzczODAwMzI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#00a651',
  },
  {
    name: 'Death Note',
    image: 'https://images.unsplash.com/photo-1666031570048-ddc0fded099d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWF0aCUyMG5vdGUlMjByeXVrfGVufDF8fHx8MTc3MzgwMDMyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    color: '#1a1a1a',
  },
];

export function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % animeCharacters.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const currentCharacter = animeCharacters[currentIndex];

  return (
    <div className="min-h-screen relative">
      {/* Japanese Pattern Background */}
      <JapanesePattern />

      {/* Floating Elements */}
      <FloatingElements />

      {/* Scroll-based Anime Effects */}
      <ScrollEffect />

      {/* Hero Section with Animated Background */}
      <section className="relative h-screen overflow-hidden">
        <ParticleBackground />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${currentCharacter.image})`,
              }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${currentCharacter.color}40 0%, #231f2090 50%, #231f20 100%)`,
              }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="inline-block mb-4"
            >
              <Sparkles className="h-12 w-12 text-primary" />
            </motion.div>

            <div className="flex items-center gap-8 mb-6 flex-wrap">
              <motion.h1
                className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl relative"
                animate={{
                  textShadow: [
                    '0 0 20px #8313e5, 0 0 40px #8313e5, 0 0 60px #a040ff',
                    '0 0 30px #a040ff, 0 0 50px #8313e5, 0 0 70px #8313e5',
                    '0 0 20px #8313e5, 0 0 40px #8313e5, 0 0 60px #a040ff',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                Kawaii Kitsune
              </motion.h1>

              {/* Logo with Light Effect */}
              <div className="relative">
                {/* Animated Light Glow Behind Logo */}
                <motion.div
                  className="absolute inset-0 blur-3xl"
                  animate={{
                    background: [
                      'radial-gradient(circle, rgba(131, 19, 229, 0.6) 0%, rgba(160, 64, 255, 0.4) 50%, transparent 70%)',
                      'radial-gradient(circle, rgba(160, 64, 255, 0.8) 0%, rgba(131, 19, 229, 0.6) 50%, transparent 70%)',
                      'radial-gradient(circle, rgba(131, 19, 229, 0.6) 0%, rgba(160, 64, 255, 0.4) 50%, transparent 70%)',
                    ],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Pulsing Ring Behind Logo */}
                <motion.div
                  className="absolute -inset-4 rounded-full border-4 border-primary/30"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                    borderColor: [
                      'rgba(131, 19, 229, 0.3)',
                      'rgba(160, 64, 255, 0.6)',
                      'rgba(131, 19, 229, 0.3)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Logo Image */}
                <motion.img
                  src={logo}
                  alt="Kawaii Kitsune Logo"
                  className="relative h-32 md:h-40 w-auto"
                  animate={{
                    filter: [
                      'drop-shadow(0 0 20px rgba(131, 19, 229, 0.8)) drop-shadow(0 0 40px rgba(160, 64, 255, 0.6))',
                      'drop-shadow(0 0 30px rgba(160, 64, 255, 0.9)) drop-shadow(0 0 50px rgba(131, 19, 229, 0.7))',
                      'drop-shadow(0 0 20px rgba(131, 19, 229, 0.8)) drop-shadow(0 0 40px rgba(160, 64, 255, 0.6))',
                    ],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={{
                    scale: 1.1,
                    rotate: 360,
                    transition: { duration: 0.6 },
                  }}
                />

                {/* Additional Light Rays */}
                <motion.div
                  className="absolute inset-0 opacity-50"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent rotate-90" />
                </motion.div>
              </div>
            </div>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-200 drop-shadow-lg">
              Your Ultimate Destination for Premium Anime Collectibles, Apparel, and Merchandise
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/shop">
                <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-white text-white hover:bg-white/20">
                  Learn More
                </Button>
              </Link>
            </motion.div>

            {/* Character Name Display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-12 flex items-center gap-2"
              >
                <Star className="h-6 w-6 text-primary fill-primary" />
                <span className="text-2xl font-bold text-white drop-shadow-lg">
                  Now Featuring: {currentCharacter.name}
                </span>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.h2
              className="text-5xl font-bold mb-4"
              animate={{
                textShadow: [
                  '0 0 10px #8313e5',
                  '0 0 20px #a040ff',
                  '0 0 10px #8313e5',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              Featured Collections
            </motion.h2>
            <p className="text-xl text-muted-foreground">
              Explore our curated selection of anime treasures
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Action Figures', emoji: '🎭' },
              { name: 'Katanas', emoji: '⚔️' },
              { name: 'T-Shirts', emoji: '👕' },
              { name: 'Manga Books', emoji: '📚' },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  rotate: 2,
                  boxShadow: '0 0 30px rgba(131, 19, 229, 0.5)',
                }}
                className="bg-card p-8 rounded-lg border-2 border-primary/30 hover:border-primary transition-all cursor-pointer"
              >
                <motion.div
                  className="text-6xl mb-4 text-center"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {category.emoji}
                </motion.div>
                <h3 className="text-2xl font-bold text-center">{category.name}</h3>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/shop">
              <Button size="lg" className="text-lg px-8 py-6">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* News Alert Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 bg-primary relative overflow-hidden"
      >
        <motion.div
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">
            🎉 New Arrivals Every Week! 🎉
          </h2>
          <p className="text-xl text-white/90">
            Stay tuned for exclusive merchandise from your favorite anime series
          </p>
        </div>
      </motion.section>
    </div>
  );
}