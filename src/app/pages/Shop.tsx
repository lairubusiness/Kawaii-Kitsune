import { useState } from 'react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Filter } from 'lucide-react';

const products: Product[] = [
  {
    id: 1,
    name: 'Naruto Uzumaki Premium Figure',
    price: 89.99,
    category: 'Action Figures',
    description: 'Highly detailed collectible figure with authentic design',
    image: 'https://images.unsplash.com/photo-1761129386720-82a53e04d9b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGFjdGlvbiUyMGZpZ3VyZSUyMGNvbGxlY3RpYmxlfGVufDF8fHx8MTc3MzgwMDMyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    name: 'Demon Slayer Nichirin Katana',
    price: 149.99,
    category: 'Katanas',
    description: 'Replica katana with detailed craftsmanship and display stand',
    image: 'https://images.unsplash.com/photo-1671015522549-e7aa41ded44f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGthdGFuYSUyMHN3b3JkfGVufDF8fHx8MTc3MzgwMDMyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    name: 'Anime Character Graphic Tee',
    price: 29.99,
    category: 'T-Shirts',
    description: 'Premium quality cotton tee with vibrant anime artwork',
    image: 'https://images.unsplash.com/photo-1678625526896-16a1b7d87801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMHRzaGlydCUyMGdyYXBoaWN8ZW58MXx8fHwxNzczODAwMzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    name: 'Attack on Titan Manga Box Set',
    price: 199.99,
    category: 'Manga Books',
    description: 'Complete manga series with exclusive collectible box',
    image: 'https://images.unsplash.com/photo-1772225027406-00bda64076b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGJvb2slMjBjb3ZlcnxlbnwxfHx8fDE3NzM4MDAzMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    name: 'One Piece Wanted Poster Set',
    price: 34.99,
    category: 'Posters',
    description: 'Premium quality posters featuring iconic wanted posters',
    image: 'https://images.unsplash.com/photo-1643560413634-edc1135c7e4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMHBvc3RlciUyMHdhbGwlMjBhcnR8ZW58MXx8fHwxNzczNzc0MTM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    name: 'Kawaii Anime Plushie',
    price: 24.99,
    category: 'Plushies',
    description: 'Soft and cuddly anime character plushie',
    image: 'https://images.unsplash.com/photo-1771804359771-3e0598eb4c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMHBsdXNoaWUlMjB0b3l8ZW58MXx8fHwxNzczODAwMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 7,
    name: 'Goku Super Saiyan Figure',
    price: 119.99,
    category: 'Action Figures',
    description: 'Limited edition Dragon Ball Z collectible figure',
    image: 'https://images.unsplash.com/photo-1761129386720-82a53e04d9b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGFjdGlvbiUyMGZpZ3VyZSUyMGNvbGxlY3RpYmxlfGVufDF8fHx8MTc3MzgwMDMyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 8,
    name: 'Jujutsu Kaisen Cursed Tee',
    price: 34.99,
    category: 'T-Shirts',
    description: 'Exclusive design featuring Gojo and cursed techniques',
    image: 'https://images.unsplash.com/photo-1678625526896-16a1b7d87801?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMHRzaGlydCUyMGdyYXBoaWN8ZW58MXx8fHwxNzczODAwMzI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 9,
    name: 'Samurai Katana Display Set',
    price: 279.99,
    category: 'Katanas',
    description: 'Triple katana display with authentic Japanese styling',
    image: 'https://images.unsplash.com/photo-1671015522549-e7aa41ded44f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGthdGFuYSUyMHN3b3JkfGVufDF8fHx8MTc3MzgwMDMyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 10,
    name: 'My Hero Academia Manga Vol. 1-10',
    price: 89.99,
    category: 'Manga Books',
    description: 'First ten volumes in pristine condition',
    image: 'https://images.unsplash.com/photo-1772225027406-00bda64076b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGJvb2slMjBjb3ZlcnxlbnwxfHx8fDE3NzM4MDAzMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 11,
    name: 'Death Note Light & L Figure Set',
    price: 159.99,
    category: 'Action Figures',
    description: 'Dual character set with diorama base',
    image: 'https://images.unsplash.com/photo-1761129386720-82a53e04d9b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGFjdGlvbiUyMGZpZ3VyZSUyMGNvbGxlY3RpYmxlfGVufDF8fHx8MTc3MzgwMDMyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 12,
    name: 'Anime Poster Collection',
    price: 44.99,
    category: 'Posters',
    description: 'Set of 6 premium posters from popular series',
    image: 'https://images.unsplash.com/photo-1643560413634-edc1135c7e4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMHBvc3RlciUyMHdhbGwlMjBhcnR8ZW58MXx8fHwxNzczNzc0MTM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const categories = ['All', 'Action Figures', 'Katanas', 'T-Shirts', 'Manga Books', 'Posters', 'Plushies'];

export function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-4"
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
            Anime Shop
          </motion.h1>
          <p className="text-xl text-muted-foreground">
            Discover amazing anime merchandise and collectibles
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Filter by Category</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <motion.div key={category} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                  className="transition-all duration-200"
                >
                  {category}
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-muted-foreground">
              No products found in this category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
