import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import WhatsAppFloat from '../components/WhatsAppFloat';

const collections = [
  {
    category: 'Bridal',
    items: [
      { id: 1, image: 'https://images.unsplash.com/photo-1591998955557-54ed5a6e4e87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', title: 'Classic White Gown' },
      { id: 2, image: 'https://images.unsplash.com/photo-1594552072238-52df4b41b5ff?w=600', title: 'Elegant Mermaid' },
      { id: 3, image: 'https://images.unsplash.com/photo-1519657337289-077653f724ed?w=600', title: 'Ball Gown Princess' },
      { id: 4, image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600', title: 'Modern Minimalist' },
    ],
  },
  {
    category: 'Corporate',
    items: [
      { id: 5, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600', title: 'Power Suit' },
      { id: 6, image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600', title: 'Executive Dress' },
      { id: 7, image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600', title: 'Business Casual' },
      { id: 8, image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600', title: 'Professional Attire' },
    ],
  },
  {
    category: 'Native',
    items: [
      { id: 9, image: 'https://images.unsplash.com/photo-1617138786033-e35da3cd0eb8?w=600', title: 'Traditional Ankara' },
      { id: 10, image: 'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=600', title: 'Cultural Elegance' },
      { id: 11, image: 'https://images.unsplash.com/photo-1544957992-20514f595d6f?w=600', title: 'Modern Native' },
      { id: 12, image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?w=600', title: 'Festival Wear' },
    ],
  },
  {
    category: 'Casual',
    items: [
      { id: 13, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600', title: 'Everyday Chic' },
      { id: 14, image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600', title: 'Weekend Style' },
      { id: 15, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600', title: 'Comfort Wear' },
      { id: 16, image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600', title: 'Street Fashion' },
    ],
  },
  {
    category: 'Custom',
    items: [
      { id: 17, image: 'https://images.unsplash.com/photo-1558769132-cb1aea3c5b0c?w=600', title: 'Bespoke Design 1' },
      { id: 18, image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600', title: 'Bespoke Design 2' },
      { id: 19, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600', title: 'Custom Creation 1' },
      { id: 20, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600', title: 'Custom Creation 2' },
    ],
  },
];

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState('Bridal');

  const handleWhatsAppEnquiry = (itemTitle, category) => {
    const message = `Hello ANUBLOSSOM, I'm interested in "${itemTitle}" from your ${category} collection. Can you provide more details?`;
    window.open(`https://wa.me/2348000000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 pt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Our Collections
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-300"
          >
            Explore our diverse range of fashion styles
          </motion.p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {collections.map((collection) => (
            <button
              key={collection.category}
              onClick={() => setActiveCategory(collection.category)}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${activeCategory === collection.category
                  ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:shadow-md'
                }`}
            >
              {collection.category}
            </button>
          ))}
        </div>

        {/* Collection Grid */}
        {collections.map((collection) => (
          activeCategory === collection.category && (
            <motion.div
              key={collection.category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {collection.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                      <button
                        onClick={() => handleWhatsAppEnquiry(item.title, collection.category)}
                        className="bg-green-500 hover:bg-green-600 text-white rounded-full px-4 py-2 flex items-center justify-center"
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Enquire Now
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{collection.category} Collection</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )
        ))}
      </div>
      <WhatsAppFloat />
    </div>
  );
}