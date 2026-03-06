import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedButton from '../components/AnimatedButton';
import FlowerCard from '../components/FlowerCard';

const FEATURED_BOUQUETS = [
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
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <img
            src="https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury red roses floral arrangement"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-cream-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Artistry in <br />
            <span className="italic font-light text-rose-pink">Every Petal</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-cream-white/90 mb-10 font-light tracking-wide max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Bespoke floral designs for life's most beautiful moments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <AnimatedButton to="/flowers" variant="primary">
              Explore Collections
            </AnimatedButton>
          </motion.div>
        </div>
      </section>

      {/* Brand Story Preview */}
      <section className="py-24 md:py-32 bg-cream-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Our Philosophy</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-deep-green mb-6 leading-tight">
                More than flowers. <br />
                <span className="italic text-rose-pink">An experience.</span>
              </h3>
              <p className="text-text-dark/70 leading-relaxed mb-8 text-lg">
                At Flowery, we believe that every arrangement tells a story. We source only the finest, most exquisite blooms from sustainable farms around the world to create designs that evoke emotion and elevate any space.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center text-sm uppercase tracking-widest font-semibold text-deep-green hover:text-accent transition-colors group"
              >
                Discover Our Story
                <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              className="relative aspect-[4/5] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?q=80&w=1000&auto=format&fit=crop"
                alt="Florist arranging flowers"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Bouquets */}
      <section className="py-24 md:py-32 bg-soft-beige">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Curated Selection</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-deep-green">Signature Bouquets</h3>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 md:mt-0"
            >
              <Link
                to="/flowers"
                className="inline-flex items-center text-sm uppercase tracking-widest font-semibold text-deep-green hover:text-accent transition-colors group"
              >
                View All
                <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {FEATURED_BOUQUETS.map((bouquet, index) => (
              <motion.div
                key={bouquet.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <FlowerCard {...bouquet} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Slider (Simplified for MVP) */}
      <section className="py-24 md:py-32 bg-deep-green text-cream-white text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-rose-pink font-semibold mb-12">Client Love</h2>
            <p className="text-2xl md:text-4xl font-serif italic leading-relaxed mb-8">
              "The most breathtaking arrangement I have ever received. The attention to detail and the quality of the blooms were simply unmatched. Flowery is my new go-to for every special occasion."
            </p>
            <p className="text-sm uppercase tracking-widest font-semibold text-soft-beige">— Eleanor R.</p>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 md:py-32 bg-cream-white text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-deep-green mb-6">Ready to elevate your space?</h2>
            <p className="text-text-dark/70 mb-10 text-lg">
              Let us create something beautiful just for you. Contact us for custom arrangements or event styling.
            </p>
            <AnimatedButton to="/contact" variant="primary">
              Get in Touch
            </AnimatedButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
