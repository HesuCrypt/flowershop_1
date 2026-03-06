import { motion } from 'motion/react';
import FlowerCard from '../components/FlowerCard';

const ALL_BOUQUETS = [
  {
    id: '1',
    name: 'The Parisian Peony',
    description: 'A lush arrangement of soft pink peonies, accented with delicate white lisianthus and eucalyptus.',
    price: '$120',
    imageUrl: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Midnight Rose',
    description: 'Deep crimson roses paired with dark foliage for a dramatic, romantic statement.',
    price: '$150',
    imageUrl: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Spring Awakening',
    description: 'A vibrant mix of tulips, ranunculus, and sweet peas in soft pastel hues.',
    price: '$95',
    imageUrl: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Golden Hour',
    description: 'Warm tones of yellow, orange, and peach featuring sunflowers and marigolds.',
    price: '$110',
    imageUrl: 'https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'White Elegance',
    description: 'A sophisticated all-white arrangement of lilies, roses, and hydrangeas.',
    price: '$135',
    imageUrl: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Wildflower Dream',
    description: 'An organic, loose arrangement of seasonal wildflowers and textured greens.',
    price: '$85',
    imageUrl: 'https://images.unsplash.com/photo-1558350315-8aa00e8e4590?q=80&w=1000&auto=format&fit=crop',
  },
];

export default function Flowers() {
  return (
    <div className="pt-24 md:pt-32 bg-cream-white overflow-hidden">
      <section className="container mx-auto px-6 md:px-12 py-16 md:py-24 text-center">
        <motion.h1
          className="text-5xl md:text-7xl font-serif text-deep-green mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Our Collections
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-text-dark/70 mb-10 font-light tracking-wide max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Explore our signature arrangements, crafted with the finest seasonal blooms.
        </motion.p>
      </section>

      <section className="py-12 md:py-24 bg-soft-beige">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {ALL_BOUQUETS.map((bouquet, index) => (
              <motion.div
                key={bouquet.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <FlowerCard {...bouquet} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
