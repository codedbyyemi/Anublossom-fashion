import React from 'react';
import HeroSection from '../components/fashion/HeroSection';
import FeaturedDesigns from '../components/fashion/FeaturedDesigns';
import ServicesPreview from '../components/fashion/ServicesPreview';
import TestimonialsSection from '../components/fashion/TestimonialsSection';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedDesigns />
      <ServicesPreview />
      <TestimonialsSection />
      <WhatsAppFloat />
    </div>
  );
}