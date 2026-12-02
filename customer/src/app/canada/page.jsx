import React from 'react';
import { CanadaPageView } from '@/components/canada/CanadaPageView';

export const metadata = {
  title: 'Canada Visa for Indians | amaravisa',
  description: 'Official Canada Sticker Visa for Indians. Fast processing, guaranteed delivery by 22 Jan 2027. Apply online with transparent pricing, 96.3% approval rate, and expert consultation.',
  keywords: 'Canada visa, Canada sticker visa, Indian passport Canada visa, amaravisa Canada, Canada visitor visa',
  alternates: { canonical: 'https://www.amaravisa.com/canada' },
  openGraph: {
    title: 'Canada Visa for Indians | amaravisa',
    description: 'Apply for Canada Sticker Visa online. Guaranteed processing by 22 Jan 2027. Transparent fees and expert support.',
    url: 'https://www.amaravisa.com/canada',
    siteName: 'amaravisa',
    images: [{ url: '/images/destinations/canada-hero.jpg', width: 1200, height: 630, alt: 'Canada Visa Application' }],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canada Visa for Indians | amaravisa',
    description: 'Apply for Canada Sticker Visa online. Guaranteed delivery by 22 Jan 2027.',
    images: ['/images/destinations/canada-hero.jpg']
  }
};

export default function CanadaPage() {
  return <CanadaPageView />;
}

