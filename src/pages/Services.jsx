import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../assets/images';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const services = [
    {
      title: 'Custom Tailoring',
      description: 'Get perfectly fitted garments tailored to your measurements and style preferences.',
      image: images.services.tailoring,
    },
    {
      title: 'Bridal Wear',
      description: 'Dream wedding dresses and bridal party attire created with love and attention to detail.',
      image: images.services.bridal,
    },
    {
      title: 'Ready-to-Wear',
      description: 'Explore our curated collection of ready-to-wear pieces for immediate purchase.',
      image: images.services.readyToWear,
    },
    {
      title: 'Alterations',
      description: 'Professional alteration services to ensure your favorite pieces fit perfectly.',
      image: images.services.alterations,
    },
    {
      title: 'Consultation',
      description: 'One-on-one style consultation to help you define and achieve your fashion goals.',
      image: images.services.consultation,
    },
    {
      title: 'Bulk Orders',
      description: 'Special rates and services for corporate uniforms, events, and group orders.',
      image: images.services.readyToWear,
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We discuss your vision, preferences, and requirements.',
    },
    {
      step: '02',
      title: 'Design',
      description: 'We create sketches and select materials for your approval.',
    },
    {
      step: '03',
      title: 'Creation',
      description: 'Our skilled artisans bring your design to life.',
    },
    {
      step: '04',
      title: 'Fitting',
      description: 'We ensure the perfect fit through careful adjustments.',
    },
    {
      step: '05',
      title: 'Delivery',
      description: 'Your finished piece is delivered with care and attention.',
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
            <h1 className="heading-primary mb-4">Our Services</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive fashion services tailored to meet your unique needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-secondary mb-4">Our Process</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              How we bring your fashion vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-display font-bold text-primary-600 dark:text-primary-400 mb-3">
                  {item.step}
                </div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;