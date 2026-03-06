import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const designs = [
  {
    title: 'Bridal Collection',
    image: 'https://images.unsplash.com/photo-1591998955557-54ed5a6e4e87?w=600',
    description: 'Elegant wedding gowns for your special day',
  },
  {
    title: 'Corporate Wear',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600',
    description: 'Professional attire that commands respect',
  },
  {
    title: 'Native Wear',
    image: 'https://images.unsplash.com/photo-1617138786033-e35da3cd0eb8?w=600',
    description: 'Traditional styles with a modern twist',
  },
  {
    title: 'Casual Elegance',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
    description: 'Comfortable yet stylish everyday wear',
  },
];

export default function FeaturedDesigns() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-pink-600 dark:text-pink-400 font-semibold mb-2"
          >
            Featured Collections
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
          >
            Exquisite Designs For Every Occasion
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {designs.map((design, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-3xl mb-4">
                <img
                  src={design.image}
                  alt={design.title}
                  className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white">{design.description}</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {design.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Button */}
        <div className="text-center mt-12">
          <Link to="/collections">
            <button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-4 rounded-full text-lg inline-flex items-center gap-2 shadow-lg transition duration-300">
              View All Collections
              <ArrowRight className="h-5 w-5" />
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}