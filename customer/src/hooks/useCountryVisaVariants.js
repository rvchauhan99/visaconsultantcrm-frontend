'use client';

import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { visaProductsApi } from '@/lib/api/visaProducts';

/**
 * Shared React Query hook to fetch, deduplicate, and cache visa variants
 * for a given country code across multiple components on the same page.
 */
export function useCountryVisaVariants(countryCode) {
  const normalizedCode = (countryCode || '').trim().toUpperCase();

  const { data: variants = [], isLoading, error } = useQuery({
    queryKey: ['countryVisaVariants', normalizedCode],
    queryFn: async () => {
      if (!normalizedCode) return [];
      const products = await visaProductsApi.getProductsByCountry(normalizedCode);
      return visaProductsApi.extractUniqueVariants(products);
    },
    enabled: Boolean(normalizedCode),
    staleTime: 1000 * 60 * 15, // 15 minutes
    gcTime: 1000 * 60 * 30,
    retry: 1,
  });

  const defaultVariant = useMemo(() => {
    if (!variants.length) return null;
    return (
      variants.find((v) => v.is_default) ||
      variants.find((v) => (v.label || v.visaType || '').toLowerCase() === 'tourism') ||
      variants[0]
    );
  }, [variants]);

  return {
    variants,
    defaultVariant,
    isLoading,
    error,
  };
}

