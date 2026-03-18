import { motion } from 'motion/react';
import { Bell } from 'lucide-react';

const newsItems = [
  '🔥 New Dragon Ball Z figures arriving next week!',
  '⚔️ Limited Edition Demon Slayer katanas now available!',
  '📚 Pre-order the latest Jujutsu Kaisen manga volumes!',
  '👕 Exclusive anime t-shirt collection - 20% off this weekend!',
  '🎁 Free shipping on orders over $50!',
  '⭐ Join our loyalty program and earn rewards!',
  '🎉 New arrivals from Attack on Titan series!',
  '💜 Follow us on social media for exclusive deals!',
];

export function NewsBar() {
  return (
    <div className="bg-primary py-2 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-600 to-primary animate-pulse opacity-50" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center gap-4">
          <Bell className="h-5 w-5 text-white flex-shrink-0 animate-bounce" />
          <div className="flex-1 overflow-hidden">
            <motion.div
              animate={{
                x: [0, -2000],
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[...newsItems, ...newsItems].map((item, index) => (
                <span key={index} className="text-white font-medium">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
