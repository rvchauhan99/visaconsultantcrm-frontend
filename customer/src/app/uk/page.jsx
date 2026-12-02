import React from 'react';
import { UkPageView } from '@/components/uk/UkPageView';

export const metadata = {
  title: 'UK Visa for Indians | amaravisa',
  description: 'Official UK Standard Visitor Visa for Indians. Guaranteed delivery by 24 Nov 2026. 100% paperless filing, 7-day appointment detector guarantee, express priority option, and expert consultation.',
  keywords: 'UK visa, UK visa for Indians, UK tourist visa, amaravisa UK, UK standard visitor visa, UK e-visa, VFS UK appointment',
  alternates: { canonical: 'https://www.amaravisa.com/uk' },
  openGraph: {
    title: 'UK Visa for Indians | amaravisa',
    description: 'Apply for UK Standard Visitor Visa online. Guaranteed processing by 24 Nov 2026. Transparent fees and expert support.',
    url: 'https://www.amaravisa.com/uk',
    siteName: 'amaravisa',
    images: [{ url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&h=630&q=85', width: 1200, height: 630, alt: 'UK Visa Application' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UK Visa for Indians | amaravisa',
    description: 'Apply for UK Standard Visitor Visa online. Guaranteed delivery by 24 Nov 2026.',
    images: ['https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&h=630&q=85'],
  },
};

export default function UkPage() {
  return <UkPageView />;
}
