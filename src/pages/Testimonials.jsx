import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import WhatsAppFloat from '../components/WhatsAppFloat';

const testimonials = [
  {
    name: 'Adaeze Nwosu',
    role: 'Bride',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    rating: 5,
    text: 'ANUBLOSSOM made my wedding day absolutely magical. The bridal gown was beyond my wildest dreams! Every detail was perfect, and I felt like a princess. The team was professional, attentive, and truly understood my vision.',
  },
  {
    name: 'Chioma Okafor',
    role: 'Corporate Executive',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    rating: 5,
    text: 'The attention to detail and craftsmanship is exceptional. My corporate wardrobe has never looked better. I receive compliments every time I wear their designs. Professional, elegant, and perfectly tailored!',
  },
  {
    name: 'Blessing Eze',
    role: 'Fashion Enthusiast',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    rating: 5,
    text: 'Such creativity and style! Every piece is a work of art. I always get compliments when I wear their designs. ANUBLOSSOM has become my go-to for all my fashion needs. Simply outstanding!',
  },
  {
    name: 'Ngozi Adekunle',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    rating: 5,
    text: 'From consultation to delivery, the experience was seamless. They truly listen to your needs and deliver beyond expectations. The quality is unmatched, and the fit is always perfect.',
  },
  {
    name: 'Funmi Johnson',
    role: 'Event Planner',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200',
    rating: 5,
    text: 'I\'ve recommended ANUBLOSSOM to all my clients. Their bridal collections are stunning, and they always deliver on time. Professional service and breathtaking designs!',
  },
  {
    name: 'Amara Obi',
    role: 'Entrepreneur',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200',
    rating: 5,
    text: 'The custom pieces I ordered exceeded all my expectations. The team is talented, creative, and very accommodating. I felt valued throughout the entire process.',
  },
];

export default function Testimonials() {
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
            Client Testimonials
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience with ANUBLOSSOM
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl relative"
            >
              <Quote className="absolute top-6 right-6 h-12 w-12 text-pink-200 dark:text-pink-900/30" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-pink-200 dark:ring-pink-900/30"
                />
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-300 italic leading-relaxed">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20 bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl p-12 text-white shadow-2xl"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Excellence?</h2>
          <p className="text-pink-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust ANUBLOSSOM for their fashion needs
          </p>
          <a 
            href="https://wa.me/2348000000000?text=Hello%20ANUBLOSSOM,%20I'd%20like%20to%20book%20a%20consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition-all">
              Book Your Consultation
            </button>
          </a>
        </motion.div>
      </div>

      <WhatsAppFloat />
    </div>
  );
}