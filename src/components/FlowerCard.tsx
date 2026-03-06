import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface FlowerCardProps {
  id: string;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
}

export default function FlowerCard({ id, name, description, price, imageUrl }: FlowerCardProps) {
  return (
    <motion.div
      className="group relative flex flex-col overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl"
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="block overflow-hidden aspect-[3/4] relative">
        <motion.img
          src={imageUrl}
          alt={name}
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="p-6 flex flex-col flex-grow bg-cream-white">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif text-deep-green">{name}</h3>
          <span className="text-sm font-medium text-accent">{price}</span>
        </div>
        <p className="text-sm text-text-dark/70 leading-relaxed line-clamp-2">{description}</p>
        <div className="mt-4 pt-4 border-t border-rose-pink/20 flex justify-between items-center">
          <Link
            to="/contact"
            className="text-xs uppercase tracking-widest font-semibold text-deep-green hover:text-accent transition-colors"
          >
            Inquire Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
