import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { images } from '../assets/images';
import CollectionCard from '../components/CollectionCard';
import TestimonialCard from '../components/TestimonialCard';

const Home = () => {
  const featuredCollections = [
    {
      title: 'Bridal Collection',
      description: 'Elegant and timeless wedding gowns for your special day.',
      image: images.collections.bridal,
    },
    {
      title: 'Casual Wear',
      description: 'Comfortable and stylish everyday fashion pieces.',
      image: images.collections.casual,
    },
    {
      title: 'Corporate Attire',
      description: 'Professional and sophisticated workwear collection.',
      image: images.collections.corporate,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Bride',
      content: 'ANUBLOSSOM created my dream wedding dress. The attention to detail and craftsmanship is exceptional!',
      rating: 5,
      image: images.testimonials.customer1,
    },
    {
      name: 'Michael Adebayo',
      role: 'Corporate Client',
      content: 'Their corporate wear collection is top-notch. Professional, stylish, and perfect for the modern workplace.',
      rating: 5,
      image: images.testimonials.customer2,
    },
    {
      name: 'Chioma Okafor',
      role: 'Fashion Enthusiast',
      content: 'I love their native wear collection. Each piece is unique and beautifully crafted.',
      rating: 5,
      image: images.testimonials.customer3,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={images.hero}
            alt="Fashion Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-4"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
            ANUBLOSSOM
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Where Elegance Meets Creativity - Discover Your Unique Style
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/collections"
              className="btn-primary inline-flex items-center justify-center space-x-2"
            >
              <span>View Collections</span>
              <FaArrowRight />
            </Link>
            <Link
              to="/contact"
              className="btn-secondary bg-white/10 text-white border-white hover:bg-white/20"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Featured Collections */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-secondary mb-4">Featured Collections</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Explore our most popular design collections, crafted with passion and precision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCollections.map((collection, index) => (
              <CollectionCard key={index} {...collection} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/collections"
              className="inline-flex items-center space-x-2 text-primary-600 dark:text-primary-400 font-medium hover:underline"
            >
              <span>View All Collections</span>
              <FaArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-secondary mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Read testimonials from our satisfied clients who trusted us with their fashion needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 dark:bg-primary-700 py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-secondary text-white mb-4">
              Ready to Create Your Dream Design?
            </h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Let's bring your fashion vision to life. Contact us today to discuss your ideas.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-md font-medium hover:bg-gray-100 transition-colors"
            >
              <span>Get Started</span>
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;