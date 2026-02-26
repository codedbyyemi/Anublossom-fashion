import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { images } from '../assets/images';
import CollectionCard from '../components/CollectionCard';

const Collections = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Collections' },
    { id: 'bridal', name: 'Bridal' },
    { id: 'casual', name: 'Casual' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'native', name: 'Native Wear' },
    { id: 'custom', name: 'Custom Designs' },
  ];

  const collections = [
    {
      id: 1,
      title: 'Eternal Elegance Bridal',
      description: 'Timeless wedding gowns with intricate lace details and flowing silhouettes.',
      image: images.collections.bridal,
      category: 'bridal',
    },
    {
      id: 2,
      title: 'Urban Chic Casual',
      description: 'Modern casual wear for the fashion-forward individual.',
      image: images.collections.casual,
      category: 'casual',
    },
    {
      id: 3,
      title: 'Executive Excellence',
      description: 'Sophisticated corporate attire for the modern professional.',
      image: images.collections.corporate,
      category: 'corporate',
    },
    {
      id: 4,
      title: 'Cultural Heritage',
      description: 'Beautiful native wear celebrating African traditions.',
      image: images.collections.native,
      category: 'native',
    },
    {
      id: 5,
      title: 'Bespoke Creations',
      description: 'Custom designs tailored to your unique vision.',
      image: images.collections.custom,
      category: 'custom',
    },
    {
      id: 6,
      title: 'Modern Bridal',
      description: 'Contemporary wedding dresses for the modern bride.',
      image: images.collections.bridal,
      category: 'bridal',
    },
    {
      id: 7,
      title: 'Weekend Comfort',
      description: 'Relaxed and stylish pieces for your casual days.',
      image: images.collections.casual,
      category: 'casual',
    },
    {
      id: 8,
      title: 'Power Dressing',
      description: 'Make a statement with our powerful corporate collection.',
      image: images.collections.corporate,
      category: 'corporate',
    },
    {
      id: 9,
      title: 'Ankara Fusion',
      description: 'Modern designs incorporating traditional African prints.',
      image: images.collections.native,
      category: 'native',
    },
  ];

  const filteredCollections = activeCategory === 'all'
    ? collections
    : collections.filter(item => item.category === activeCategory);

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="heading-primary mb-4">Our Collections</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Explore our diverse range of fashion collections, each telling a unique story
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredCollections.map((collection, index) => (
                <CollectionCard key={collection.id} {...collection} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredCollections.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-600 dark:text-gray-400">
                No collections found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Collections;