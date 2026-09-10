import React from 'react';
import HeroSlider from '../components/common/HeroSlider';
import ServicesShowcase from '../components/common/ServicesShowcase';
import WhatWeOffer from '../components/common/WhatWeOffer';
import WhyChooseUs from '../components/common/WhyChooseUs';
import StatisticBanner from '../components/common/StatisticBanner';
import ClientReviews from '../components/common/ClientReviews';
import ContactBanner from '../components/common/ContactBanner';

export default function Home({ onOpenContact }) {
  return (
    <div style={{ backgroundColor: '#ffffff' }}>
      {/* 1. HERO SLIDER */}
      <HeroSlider onOpenContact={onOpenContact} />

      {/* 2. OUR MANUFACTURING SHOWCASE */}
      <ServicesShowcase onOpenContact={onOpenContact} />

      {/* 3. WHAT WE MANUFACTURE */}
      <WhatWeOffer onOpenContact={onOpenContact} />

      {/* 4. WHY CHOOSE US */}
      <WhyChooseUs />

      {/* 5. STATISTIC BANNER */}
      <StatisticBanner />

      {/* 6. CLIENT REVIEWS / TESTIMONIALS */}
      <ClientReviews />

      {/* 7. CONTACT US BANNER */}
      <ContactBanner onOpenContact={onOpenContact} />
    </div>
  );
}

