import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: 'Visit Us',
      details: ['123 Fashion Avenue', 'Lagos, Nigeria'],
    },
    {
      icon: FaPhone,
      title: 'Call Us',
      details: ['+234 123 456 7890', '+234 123 456 7891'],
    },
    {
      icon: FaEnvelope,
      title: 'Email Us',
      details: ['info@anublossom.com', 'bookings@anublossom.com'],
    },
    {
      icon: FaClock,
      title: 'Working Hours',
      details: ['Monday - Saturday: 9am - 6pm', 'Sunday: Closed'],
    },
  ];

  const whatsappMessages = [
    {
      title: 'General Inquiry',
      message: "Hello, I'd like to learn more about your fashion services.",
    },
    {
      title: 'Bridal Consultation',
      message: "Hello, I'm interested in scheduling a bridal consultation.",
    },
    {
      title: 'Custom Design',
      message: "Hello, I'd like to discuss a custom design project.",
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
            <h1 className="heading-primary mb-4">Contact Us</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Get in touch with us to discuss your fashion needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full mb-4">
                  <item.icon className="text-2xl text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                {item.details.map((detail, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-400 text-sm">
                    {detail}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* WhatsApp Quick Messages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="heading-tertiary text-center mb-8">
              Quick WhatsApp Messages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {whatsappMessages.map((item, index) => (
                <motion.a
                  key={index}
                  href={`https://wa.me/2341234567890?text=${encodeURIComponent(item.message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors group"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaWhatsapp className="text-3xl text-green-600 dark:text-green-400 mb-3" />
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                    Click to chat on WhatsApp
                  </p>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-600 dark:text-gray-400">
                Interactive Map - Location: Lagos, Nigeria
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;