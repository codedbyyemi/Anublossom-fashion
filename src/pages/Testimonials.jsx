import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../assets/images';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Bride',
      content: 'ANUBLOSSOM created my dream wedding dress. The attention to detail and craftsmanship is exceptional! They listened to every detail I wanted and brought it to life perfectly.',
      rating: 5,
      image: images.testimonials.customer1,
    },
    {
      name: 'Michael Adebayo',
      role: 'Corporate Client',
      content: 'Their corporate wear collection is top-notch. Professional, stylish, and perfect for the modern workplace. Ive received countless compliments on my custom suits.',
      rating: 5,
      image: images.testimonials.customer2,
    },
    {
      name: 'Chioma Okafor',
      role: 'Fashion Enthusiast',
      content: 'I love their native wear collection. Each piece is unique and beautifully crafted. The quality of their work is outstanding, and their attention to cultural details is impressive.',
      rating: 5,
      image: images.testimonials.customer3,
    },
    {
      name: 'David Williams',
      role: 'Groom',
      content: 'Amazing service and quality! My wedding suit was perfect. The team went above and beyond to ensure everything fit perfectly. Highly recommended!',
      rating: 5,
      image: images.testimonials.customer1,
    },
    {
      name: 'Amara Nnamdi',
      role: 'Regular Client',
      content: 'Ive been a client for over two years now, and every piece Ive ordered has been exceptional. Their consistency in quality and service is remarkable.',
      rating: 5,
      image: images.testimonials.customer2,
    },
    {
      name: 'Tunde Bakare',
      role: 'Business Executive',
      content: 'Professional, creative, and reliable. Their corporate wear has helped elevate my professional image. The fit is always perfect.',
      rating: 5,
      image: images.testimonials.customer3,
    },
  ];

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
            <h1 className="heading-primary mb-4">Client Testimonials</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Hear what our clients have to say about their experience with ANUBLOSSOM
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;