'use client';

import React, { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import CountryApprovedPerksView from '@/components/destinations/CountryApprovedPerksView';

function PerksContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const countryParam = (searchParams.get('country') || 'AU').toUpperCase();

  // Guard condition: only accessible after successful payment!
  const hasPaidParam = searchParams.get('paid') === 'true';
  const hasLocalStoragePaid =
    typeof window !== 'undefined' &&
    (localStorage.getItem('amaravisa_paid_' + countryParam) === 'true' ||
      localStorage.getItem('amaravisa_paid_app_' + countryParam));

  const isPaymentValid = hasPaidParam || hasLocalStoragePaid;

  React.useEffect(() => {
    if (!isPaymentValid) {
      // Payment not completed or failed - redirect by default back to payment stage!
      const routeMap = {
        AU: '/australia/apply',
        CA: '/canada/apply',
        NZ: '/new-zealand/apply',
        UK: '/uk/apply',
        GB: '/uk/apply',
        TH: '/thailand',
        MY: '/malaysia',
      };
      const redirectUrl = routeMap[countryParam] || '/australia/apply';
      router.replace(redirectUrl);
    }
  }, [isPaymentValid, countryParam, router]);

  if (!isPaymentValid) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-slate-800 text-xs">
        Redirecting to payment...
      </div>
    );
  }

  const countryNameMap = {
    AU: 'Australia',
    CA: 'Canada',
    NZ: 'New Zealand',
    UK: 'United Kingdom',
    GB: 'United Kingdom',
    TH: 'Thailand',
    MY: 'Malaysia',
  };

  return (
    <CountryApprovedPerksView
      countryCode={countryParam}
      countryName={countryNameMap[countryParam] || 'Australia'}
      onBackToDashboard={() => router.push('/')}
    />
  );
}

export default function PerksPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <PerksContent />
    </Suspense>
  );
}
