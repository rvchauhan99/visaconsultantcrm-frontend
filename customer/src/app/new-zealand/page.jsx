import React from 'react';
import { NewZealandPageView } from '@/components/new-zealand/NewZealandPageView';

export const metadata = {
  title: 'New Zealand Visa for Indians | amaravisa',
  description: 'Official New Zealand Tourist E-Visa for Indians. Fast processing, guaranteed delivery by 03 Nov 2026. 100% paperless application with transparent pricing, 98.2% approval rate, and expert consultation.',
  keywords: 'New Zealand visa, NZ tourist visa, Indian passport New Zealand visa, amaravisa New Zealand, New Zealand visitor e-visa',
  alternates: { canonical: 'https://www.amaravisa.com/new-zealand' },
  openGraph: {
    title: 'New Zealand Visa for Indians | amaravisa',
    description: 'Apply for New Zealand Tourist E-Visa online. Guaranteed processing by 03 Nov 2026. Transparent fees and expert support.',
    url: 'https://www.amaravisa.com/new-zealand',
    siteName: 'amaravisa',
    images: [{ url: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&h=630&q=85', width: 1200, height: 630, alt: 'New Zealand Visa Application' }],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'New Zealand Visa for Indians | amaravisa',
    description: 'Apply for New Zealand Tourist E-Visa online. Guaranteed delivery by 03 Nov 2026.',
    images: ['https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&h=630&q=85']
  }
};

export default function NewZealandPage() {
  return <NewZealandPageView />;
}
