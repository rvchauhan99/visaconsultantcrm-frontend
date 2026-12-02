import React from 'react';
import { AustraliaPageView } from '@/components/australia/AustraliaPageView';

export const metadata = {
  title: 'Australia Visa for Indians | amaravisa',
  description: 'Official Australia Tourist Visitor Visa (Subclass 600) for Indians. Fast digital processing, guaranteed delivery by 5th Dec, 100% paperless application with transparent pricing, 96.5% approval rate, and expert consultation.',
  keywords: 'Australia visa, Australia visitor visa, subclass 600, Indian passport Australia visa, amaravisa Australia, Australia tourist visa',
  alternates: { canonical: 'https://www.amaravisa.com/australia' },
  openGraph: {
    title: 'Australia Visa for Indians | amaravisa',
    description: 'Apply for Australia Visitor Visa online. Guaranteed delivery by 5th Dec. Transparent fees and expert support.',
    url: 'https://www.amaravisa.com/australia',
    siteName: 'amaravisa',
    images: [{ url: '/images/australia_hero_bg.jpg', width: 1200, height: 630, alt: 'Australia Visa Application' }],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Australia Visa for Indians | amaravisa',
    description: 'Apply for Australia Visitor Visa online with 100% on-time delivery guarantee.',
    images: ['/images/australia_hero_bg.jpg']
  }
};

export default function AustraliaPage() {
  return <AustraliaPageView />;
}
