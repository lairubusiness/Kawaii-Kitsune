import { motion } from 'motion/react';
import { Heart, Package, Shield, Sparkles, Users, Star } from 'lucide-react';
import logo from '../../assets/11437a047a77a2957c4cd798fc2e8a732c088d16.png';

export function About() {
  const features = [
    {
      icon: <Heart className="h-12 w-12" />,
      title: 'Passion for Anime',
      description: 'We are true anime fans who understand what collectors want. Every product is carefully selected with love.',
    },
    {
      icon: <Package className="h-12 w-12" />,
      title: 'Premium Quality',
      description: 'Only authentic, high-quality merchandise from official licensors and trusted manufacturers.',
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: 'Secure Shopping',
      description: 'Your data is protected with industry-standard encryption. Shop with confidence and peace of mind.',
    },
    {
      icon: <Sparkles className="h-12 w-12" />,
      title: 'Exclusive Items',
      description: 'Access limited edition collectibles and exclusive merchandise you won\'t find anywhere else.',
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: 'Community Driven',
      description: 'Join thousands of anime fans. Share your collection and connect with fellow enthusiasts.',
    },
    {
      icon: <Star className="h-12 w-12" />,
      title: 'Customer First',
      description: 'Dedicated support team ready to help. Your satisfaction is our top priority.',
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Happy Customers' },
    { number: '500+', label: 'Products' },
    { number: '50+', label: 'Anime Series' },
    { number: '99%', label: 'Satisfaction Rate' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-10 right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-10 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.img
              src={logo}
              alt="Kawaii Kitsune"
              className="h-32 w-auto mx-auto mb-6"
              animate={{
                filter: [
                  'drop-shadow(0 0 10px rgba(131, 19, 229, 0.5))',
                  'drop-shadow(0 0 20px rgba(131, 19, 229, 0.8))',
                  'drop-shadow(0 0 10px rgba(131, 19, 229, 0.5))',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              animate={{
                textShadow: [
                  '0 0 20px #8313e5',
                  '0 0 30px #a040ff',
                  '0 0 20px #8313e5',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              About Kawaii Kitsune
            </motion.h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Your trusted destination for authentic anime merchandise, collectibles, and everything otaku culture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">Our Story</h2>
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                Founded in 2020, Kawaii Kitsune was born from a simple passion: a love for anime and 
                the desire to share that passion with fellow enthusiasts around the world. What started 
                as a small collection of figures has grown into a comprehensive marketplace for all things anime.
              </p>
              <p>
                We believe that anime is more than just entertainment—it's a culture, a lifestyle, and 
                a community. Every product we offer is carefully curated to ensure authenticity and quality. 
                From iconic action figures to replica katanas, from stylish apparel to complete manga collections, 
                we bring the world of anime to your doorstep.
              </p>
              <p>
                Our team consists of dedicated anime fans who understand the importance of getting that 
                perfect collectible or finding that rare merchandise. We work directly with official licensors 
                and trusted manufacturers to ensure you receive only the best.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-xl text-muted-foreground">
              What makes Kawaii Kitsune special
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.05,
                  rotate: 1,
                  boxShadow: '0 0 30px rgba(131, 19, 229, 0.5)',
                }}
                className="bg-card p-8 rounded-lg border-2 border-primary/30 hover:border-primary transition-all"
              >
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Mission</h2>
            <p className="text-xl leading-relaxed mb-8">
              To create the ultimate shopping experience for anime fans worldwide by offering 
              authentic, high-quality merchandise while fostering a vibrant community of enthusiasts 
              who share our passion for Japanese animation and culture.
            </p>
            <div className="inline-flex items-center gap-2 text-2xl text-primary">
              <Heart className="h-8 w-8 fill-primary" />
              <span className="font-bold">Made with love by anime fans, for anime fans</span>
              <Heart className="h-8 w-8 fill-primary" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Join the Kawaii Kitsune Family
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Follow us on social media for exclusive deals and new arrivals
            </p>
            <div className="flex justify-center gap-4 text-white">
              <div className="text-5xl">📱</div>
              <div className="text-5xl">🐦</div>
              <div className="text-5xl">📸</div>
              <div className="text-5xl">💬</div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
