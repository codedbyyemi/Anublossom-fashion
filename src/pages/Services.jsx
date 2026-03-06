import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Package, Settings, Clock, Award, Users, MessageCircle } from 'lucide-react';
import WhatsAppFloat from '../components/WhatsAppFloat';

const services = [
  {
    icon: Scissors,
    title: 'Custom Tailoring',
    description: 'Bespoke designs crafted to your exact measurements and style preferences. Every stitch tells your unique story.',
    features: ['Personal consultation', 'Premium fabrics', 'Perfect fit guarantee', 'Multiple fittings'],
    price: 'Starting from ₦50,000',
  },
  {
    icon: Sparkles,
    title: 'Bridal Wear',
    description: 'Stunning wedding gowns and bridal party attire for your special day. Make memories in exquisite designs.',
    features: ['Wedding gowns', 'Bridal party dresses', 'Accessories coordination', 'Preservation service'],
    price: 'Starting from ₦200,000',
  },
  {
    icon: Package,
    title: 'Ready-to-Wear',
    description: 'Curated collection of stylish pieces ready for immediate purchase. Fashion that fits your lifestyle.',
    features: ['Seasonal collections', 'Various sizes available', 'Immediate delivery', 'Exchange policy'],
    price: 'From ₦15,000',
  },
  {
    icon: Settings,
    title: 'Alterations & Repairs',
    description: 'Expert alterations and adjustments for the perfect fit. Breathe new life into your wardrobe.',
    features: ['Hem adjustments', 'Size alterations', 'Design modifications', 'Quick turnaround'],
    price: 'From ₦5,000',
  },
];

const process = [
  { step: 1, title: 'Consultation', description: 'Discuss your vision and preferences' },
  { step: 2, title: 'Design', description: 'Create your unique design concept' },
  { step: 3, title: 'Measurement', description: 'Take precise measurements' },
  { step: 4, title: 'Creation', description: 'Craft your bespoke piece' },
  { step: 5, title: 'Fitting', description: 'Ensure perfect fit' },
  { step: 6, title: 'Delivery', description: 'Receive your masterpiece' },
];

export default function Services() {
  const handleWhatsAppService = (serviceName) => {
    const message = `Hello ANUBLOSSOM, I'm interested in your ${serviceName} service. Can we discuss details?`;
    window.open(`https://wa.me/2348000000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 pt-20">
      {/* Hero */}
      <div className="container mx-auto px-4 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Our Services
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Comprehensive fashion solutions tailored to meet your every need
        </motion.p>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
                <service.icon className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">{service.description}</p>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">What's Included:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-6 border-t">
                <p className="text-xl font-bold text-pink-600 dark:text-pink-400">{service.price}</p>
                <button
                  onClick={() => handleWhatsAppService(service.title)}
                  className="bg-green-500 hover:bg-green-600 text-white rounded-full px-4 py-2 flex items-center"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-xl mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Our Process</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  {step.step}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">{step.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: Users, value: '500+', label: 'Happy Clients' },
            { icon: Award, value: '1000+', label: 'Designs Created' },
            { icon: Clock, value: '10+', label: 'Years Experience' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl"
            >
              <stat.icon className="h-12 w-12 text-pink-600 dark:text-pink-400 mx-auto mb-4" />
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</p>
              <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <WhatsAppFloat />
    </div>
  );
}