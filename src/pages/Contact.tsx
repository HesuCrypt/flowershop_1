import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';

export default function Contact() {
  return (
    <div className="pt-24 md:pt-32 bg-cream-white overflow-hidden">
      <section className="container mx-auto px-6 md:px-12 py-16 md:py-24 text-center">
        <motion.h1
          className="text-5xl md:text-7xl font-serif text-deep-green mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Get in Touch
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-text-dark/70 mb-10 font-light tracking-wide max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          We would love to hear from you. Whether it's a custom order, an event inquiry, or just to say hello.
        </motion.p>
      </section>

      <section className="py-12 md:py-24 bg-soft-beige">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 md:p-12 rounded-2xl shadow-sm"
            >
              <h2 className="text-3xl font-serif text-deep-green mb-8">Send a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm uppercase tracking-widest font-medium text-text-dark/70">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 bg-cream-white border border-rose-pink/20 rounded-lg focus:outline-none focus:border-rose-pink focus:ring-1 focus:ring-rose-pink transition-colors"
                      placeholder="Jane"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm uppercase tracking-widest font-medium text-text-dark/70">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 bg-cream-white border border-rose-pink/20 rounded-lg focus:outline-none focus:border-rose-pink focus:ring-1 focus:ring-rose-pink transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm uppercase tracking-widest font-medium text-text-dark/70">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-cream-white border border-rose-pink/20 rounded-lg focus:outline-none focus:border-rose-pink focus:ring-1 focus:ring-rose-pink transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="inquiryType" className="text-sm uppercase tracking-widest font-medium text-text-dark/70">Inquiry Type</label>
                  <select
                    id="inquiryType"
                    className="w-full px-4 py-3 bg-cream-white border border-rose-pink/20 rounded-lg focus:outline-none focus:border-rose-pink focus:ring-1 focus:ring-rose-pink transition-colors appearance-none"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="custom">Custom Arrangement</option>
                    <option value="wedding">Wedding & Events</option>
                    <option value="corporate">Corporate Gifting</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm uppercase tracking-widest font-medium text-text-dark/70">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-cream-white border border-rose-pink/20 rounded-lg focus:outline-none focus:border-rose-pink focus:ring-1 focus:ring-rose-pink transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <AnimatedButton type="submit" variant="primary" className="w-full">
                  Submit Inquiry
                </AnimatedButton>
              </form>
            </motion.div>

            {/* Store Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="flex flex-col justify-between"
            >
              <div>
                <h2 className="text-3xl font-serif text-deep-green mb-8">Visit Our Boutique</h2>
                <div className="space-y-8 mb-12">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white rounded-full text-rose-pink shadow-sm">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm uppercase tracking-widest font-semibold text-deep-green mb-1">Address</h4>
                      <p className="text-text-dark/70 leading-relaxed">
                        123 Floral Avenue<br />
                        New York, NY 10001
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white rounded-full text-rose-pink shadow-sm">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm uppercase tracking-widest font-semibold text-deep-green mb-1">Phone</h4>
                      <p className="text-text-dark/70 leading-relaxed">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white rounded-full text-rose-pink shadow-sm">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm uppercase tracking-widest font-semibold text-deep-green mb-1">Email</h4>
                      <p className="text-text-dark/70 leading-relaxed">hello@flowery.com</p>
                    </div>
                  </div>
                </div>

                <div className="mb-12">
                  <h4 className="text-sm uppercase tracking-widest font-semibold text-deep-green mb-4">Store Hours</h4>
                  <ul className="space-y-2 text-text-dark/70">
                    <li className="flex justify-between border-b border-rose-pink/20 pb-2">
                      <span>Monday - Friday</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between border-b border-rose-pink/20 pb-2">
                      <span>Saturday</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </li>
                    <li className="flex justify-between pb-2">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm uppercase tracking-widest font-semibold text-deep-green mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="p-3 bg-white rounded-full text-deep-green hover:text-rose-pink hover:shadow-md transition-all duration-300">
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="p-3 bg-white rounded-full text-deep-green hover:text-rose-pink hover:shadow-md transition-all duration-300">
                      <Facebook size={20} />
                    </a>
                    <a href="#" className="p-3 bg-white rounded-full text-deep-green hover:text-rose-pink hover:shadow-md transition-all duration-300">
                      <Twitter size={20} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-12 w-full h-64 bg-gray-200 rounded-2xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop"
                  alt="Map location"
                  className="w-full h-full object-cover opacity-60 grayscale"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg flex items-center space-x-2 text-deep-green font-medium text-sm tracking-wide">
                    <MapPin size={16} className="text-rose-pink" />
                    <span>View on Google Maps</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
