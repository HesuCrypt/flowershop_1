import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-24 md:pt-32 bg-cream-white overflow-hidden">
      {/* Hero Section */}
      <section className="container mx-auto px-6 md:px-12 py-16 md:py-24 text-center">
        <motion.h1
          className="text-5xl md:text-7xl font-serif text-deep-green mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Our Story
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-text-dark/70 mb-10 font-light tracking-wide max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Flowery was born from a passion for the ephemeral beauty of nature and a desire to bring that elegance into everyday life.
        </motion.p>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32 bg-soft-beige">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="relative aspect-[4/5] rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1558350315-8aa00e8e4590?q=80&w=1000&auto=format&fit=crop"
                alt="Florist at work"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">The Beginning</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-deep-green mb-6 leading-tight">
                Rooted in <br />
                <span className="italic text-rose-pink">Passion</span>
              </h3>
              <p className="text-text-dark/70 leading-relaxed mb-8 text-lg">
                Founded in 2018, Flowery started as a small studio with a big dream: to redefine floral design. We moved away from traditional, stiff arrangements and embraced a more organic, garden-style approach that highlights the natural movement and unique characteristics of each stem.
              </p>
              <p className="text-text-dark/70 leading-relaxed text-lg">
                Our founder, Elara Vance, spent years studying under master florists in Paris and Tokyo before bringing her unique vision back home. Today, Flowery is synonymous with luxury, creativity, and impeccable taste.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Flower Philosophy */}
      <section className="py-24 md:py-32 bg-deep-green text-cream-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="order-2 md:order-1"
            >
              <h2 className="text-sm uppercase tracking-widest text-rose-pink font-semibold mb-4">Our Philosophy</h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                Sustainable <br />
                <span className="italic text-soft-beige">Luxury</span>
              </h3>
              <p className="text-cream-white/70 leading-relaxed mb-8 text-lg">
                We believe that true luxury should not come at the expense of the environment. That's why we are committed to sustainable floristry practices. We prioritize sourcing from local, organic farms whenever possible and have completely eliminated the use of floral foam in our designs.
              </p>
              <p className="text-cream-white/70 leading-relaxed text-lg">
                Every arrangement is a testament to our respect for nature, crafted with care to ensure that its beauty leaves a lasting impression, not a lasting footprint.
              </p>
            </motion.div>
            <motion.div
              className="relative aspect-[4/5] rounded-2xl overflow-hidden order-1 md:order-2"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1457089328109-e5d9bd499191?q=80&w=1000&auto=format&fit=crop"
                alt="Sustainable flowers"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Florist Craftsmanship */}
      <section className="py-24 md:py-32 bg-cream-white text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">The Craft</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-deep-green mb-6">Artistry in Detail</h3>
            <p className="text-text-dark/70 leading-relaxed mb-12 text-lg">
              Each Flowery creation is meticulously crafted by our team of skilled artisans. We treat every stem as a brushstroke, carefully considering color palette, texture, and form to compose a masterpiece that speaks volumes without saying a word.
            </p>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-widest uppercase bg-rose-pink text-cream-white hover:bg-accent transition-colors duration-300"
            >
              View Our Gallery
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
