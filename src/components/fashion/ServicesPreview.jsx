import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Package, Settings } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Custom Tailoring',
    description: 'Bespoke designs crafted to your exact measurements and style preferences',
  },
  {
    icon: Sparkles,
    title: 'Bridal Wear',
    description: 'Stunning wedding gowns and bridal party attire for your special day',
  },
  {
    icon: Package,
    title: 'Ready-to-Wear',
    description: 'Curated collection of stylish pieces ready for immediate purchase',
  },
  {
    icon: Settings,
    title: 'Alterations',
    description: 'Expert alterations and adjustments for the perfect fit',
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-800 dark:to-purple-900/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-pink-600 dark:text-pink-400 font-semibold mb-2"
          >
            Our Services
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
          >
            Comprehensive Fashion Solutions
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}