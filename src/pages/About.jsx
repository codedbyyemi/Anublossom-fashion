import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../assets/images';
import { FaHeart, FaStar, FaUsers } from 'react-icons/fa';

const About = () => {
  const stats = [
    { icon: FaHeart, value: '500+', label: 'Happy Clients' },
    { icon: FaStar, value: '1000+', label: 'Designs Created' },
    { icon: FaUsers, value: '10+', label: 'Expert Designers' },
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We strive for perfection in every stitch, ensuring the highest quality in all our creations.',
    },
    {
      title: 'Creativity',
      description: 'Pushing boundaries and exploring new ideas to create unique and innovative designs.',
    },
    {
      title: 'Integrity',
      description: 'Honest communication and transparent practices in all our client relationships.',
    },
    {
      title: 'Passion',
      description: 'Driven by a genuine love for fashion and dedication to our craft.',
    },
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="heading-primary mb-6">Our Story</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              ANUBLOSSOM Fashion Designs was born from a passion for creating beautiful, 
              timeless pieces that celebrate individuality and style.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="heading-tertiary mb-6">The Journey Begins</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  Founded in 2020, ANUBLOSSOM started as a small atelier with a big dream - 
                  to bring exceptional fashion designs to clients who appreciate quality and creativity.
                </p>
                <p>
                  Our founder, Amara Nwosu, combined her formal training in fashion design 
                  with years of industry experience to create a brand that stands for elegance, 
                  innovation, and personalized service.
                </p>
                <p>
                  Today, we've grown into a team of talented designers and artisans, all sharing 
                  the same vision: to make every client feel beautiful and confident in their own skin.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={images.about.founder}
                alt="Founder"
                className="rounded-lg shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-600 dark:bg-primary-700">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <stat.icon className="text-4xl mx-auto mb-4" />
                <div className="font-display text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-secondary mb-4">Our Core Values</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg"
              >
                <h3 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;