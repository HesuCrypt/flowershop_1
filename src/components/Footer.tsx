import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-deep-green text-cream-white py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-serif mb-6 text-rose-pink">Flowery</h2>
          <p className="text-sm text-cream-white/70 max-w-sm leading-relaxed mb-8">
            Elevating everyday moments with luxury floral arrangements. Crafted with passion, delivered with elegance.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-cream-white hover:text-rose-pink transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-cream-white hover:text-rose-pink transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-cream-white hover:text-rose-pink transition-colors">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-widest font-semibold mb-6 text-soft-beige">Explore</h3>
          <ul className="space-y-4 text-sm text-cream-white/70">
            <li><Link to="/" className="hover:text-rose-pink transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-rose-pink transition-colors">Our Story</Link></li>
            <li><Link to="/flowers" className="hover:text-rose-pink transition-colors">Collections</Link></li>
            <li><Link to="/gallery" className="hover:text-rose-pink transition-colors">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-widest font-semibold mb-6 text-soft-beige">Contact</h3>
          <ul className="space-y-4 text-sm text-cream-white/70">
            <li>123 Floral Avenue, NY 10001</li>
            <li>hello@flowery.com</li>
            <li>+1 (555) 123-4567</li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-cream-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-cream-white/50">
        <p>&copy; {new Date().getFullYear()} Flowery. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-cream-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cream-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
