import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, Users, Sparkles } from 'lucide-react';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 pt-20">
      {/* Hero */}
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About ANUBLOSSOM
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Where elegance meets creativity, and every design tells a story
          </p>
        </motion.div>

        {/* Brand Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                ANUBLOSSOM Fashion Designs was born from a passion for creating exceptional fashion that celebrates individuality and elegance. What started as a dream has blossomed into a trusted name in Nigerian fashion.
              </p>
              <p>
                We believe that fashion is more than just clothing—it's an expression of personality, culture, and dreams. Every piece we create is crafted with meticulous attention to detail, ensuring that our clients not only look stunning but feel confident and empowered.
              </p>
              <p>
                From bridal gowns that make wedding dreams come true to corporate wear that commands respect, from traditional native wear with a modern twist to everyday casual elegance, we bring creativity and craftsmanship together in perfect harmony.
              </p>
              <p>
                Our journey is defined by the smiles of satisfied clients, the beauty of our creations, and our unwavering commitment to excellence in every stitch.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900"
              alt="Fashion Design"
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8s bg-gradient-to-br from-pink-600 to-purple-600 text-white p-8 rounded-3xl shadow-xl">
              <p className="text-5xl font-bold">10+</p>
              <p className="text-pink-100">Years of Excellence</p>
            </div>
          </motion.div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              description: 'To provide exceptional fashion designs that celebrate individuality, empower confidence, and create lasting memories through quality craftsmanship and personalized service.',
            },
            {
              icon: Eye,
              title: 'Our Vision',
              description: 'To become Nigeria\'s most trusted and celebrated fashion brand, known for innovation, elegance, and the ability to turn fashion dreams into reality.',
            },
            {
              icon: Heart,
              title: 'Our Values',
              description: 'Excellence in craftsmanship, integrity in business, creativity in design, respect for our clients, and passion for fashion that inspires and transforms.',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <item.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-xl mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Why Choose ANUBLOSSOM</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Premium Quality', description: 'Only the finest fabrics and materials' },
              { icon: Users, title: 'Expert Craftsmanship', description: 'Skilled artisans with years of experience' },
              { icon: Sparkles, title: 'Unique Designs', description: 'Original creations tailored to you' },
              { icon: Heart, title: 'Personalized Service', description: 'Attention to every detail' },
              { icon: Target, title: 'Perfect Fit', description: 'Precise measurements and multiple fittings' },
              { icon: Eye, title: 'Fashion Forward', description: 'Stay ahead with the latest trends' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-pink-600 dark:text-pink-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[
            { value: '500+', label: 'Happy Clients' },
            { value: '1000+', label: 'Designs Created' },
            { value: '50+', label: 'Bridal Gowns' },
            { value: '10+', label: 'Years Experience' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <p className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <WhatsAppFloat />
    </div>
  );
}