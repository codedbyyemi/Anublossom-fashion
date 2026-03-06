import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Location',
      details: ['123 Fashion Street', 'Victoria Island, Lagos', 'Nigeria'],
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: ['+234 800 000 0000', '+234 801 234 5678'],
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: ['info@anublossom.com', 'orders@anublossom.com'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM', 'Sun: Closed'],
    },
  ];

  const socialLinks = [
    { icon: Instagram, name: 'Instagram', url: 'https://instagram.com/anublossom' },
    { icon: Facebook, name: 'Facebook', url: 'https://facebook.com/anublossom' },
    { icon: Twitter, name: 'Twitter', url: 'https://twitter.com/anublossom' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 pt-20">
      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We'd love to hear from you. Reach out to us for enquiries, bookings, or just to say hello!
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <info.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{info.title}</h3>
              {info.details.map((detail, idx) => (
                <p key={idx} className="text-gray-600 dark:text-gray-300">
                  {detail}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl p-12 text-center text-white mb-20 shadow-2xl"
        >
          <MessageCircle className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Chat With Us on WhatsApp</h2>
          <p className="text-pink-100 mb-8 max-w-2xl mx-auto">
            Get instant responses to your enquiries. Our team is ready to help you with consultations, bookings, and any questions you may have.
          </p>
          <a
            href="https://wa.me/2348000000000?text=Hello%20ANUBLOSSOM,%20I'd%20like%20to%20make%20an%20enquiry"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 rounded-full text-lg shadow-lg flex items-center justify-center">
              <MessageCircle className="mr-2 h-5 w-5" />
              Start Chatting
            </button>
          </a>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Follow Us</h3>
          <div className="flex justify-center gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-pink-500 hover:to-purple-500 hover:text-white transition-all duration-300 shadow-lg group"
              >
                <social.icon className="h-6 w-6 text-gray-600 dark:text-gray-300 group-hover:text-white" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <WhatsAppFloat />
    </div>
  );
}