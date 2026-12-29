"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";

export function useVisaProducts(params = {}) {
  return useQuery({
    queryKey: queryKeys.visaProducts(params),
    queryFn: async () => {
      const r = await api.get("/visa-products", { params });
      return Array.isArray(r.data) ? r.data : [];
    },
  });
}

export function useVisaProduct(productId, variantId = null) {
  return useQuery({
    queryKey: queryKeys.visaProduct(productId, variantId || null),
    queryFn: async () => {
      const params = {};
      if (variantId) params.variant_id = variantId;
      const r = await api.get(`/visa-products/${productId}`, { params });
      return r.data;
    },
    enabled: Boolean(productId),
    // 404 (visa gone) and 400 (plan gone) will not change on a second try
    retry: (count, err) => ([400, 404].includes(err?.response?.status) ? false : count < 1),
  });
}

export function useFeeChangeLog(search) {
  const q = (search || "").trim();
  return useQuery({
    queryKey: queryKeys.feeChangeLog(q),
    queryFn: async () => {
      const r = await api.get("/visa-products/fee-change-log", {
        params: { search: q },
      });
      return r.data || { country: null, items: [] };
    },
    enabled: Boolean(q),
  });
}

export function useCountries(q = "", { enabled = true, limit = 50 } = {}) {
  const query = (q || "").trim();
  return useQuery({
    queryKey: queryKeys.countries(`${query}|${limit}`),
    queryFn: async () => {
      const params = { limit };
      if (query) params.q = query;
      const r = await api.get("/visa-products/countries", { params });
      const data = r.data;
      if (Array.isArray(data)) return data;
      return data?.items || [];
    },
    enabled,
  });
}

export function useCustomerMe(enabled = true) {
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: async () => (await api.get("/customers/me")).data,
    enabled,
  });
}

export function useUpdateCustomerMe() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body) => (await api.patch("/customers/me", body)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.me }),
  });
}

export function useNotifications(enabled = true) {
  return useQuery({
    queryKey: queryKeys.notifications,
    queryFn: async () => (await api.get("/customers/me/notifications")).data || [],
    enabled,
    refetchInterval: 30_000,
  });
}

export function useMarkNotificationsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => (await api.post("/customers/me/notifications/mark-all-read", {})).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.notifications }),
  });
}

export function useTravelerProfiles(enabled = true) {
  return useQuery({
    queryKey: queryKeys.travelers,
    queryFn: async () => (await api.get("/customers/me/traveler-profiles")).data || [],
    enabled,
  });
}

export function useTravelerProfile(id) {
  return useQuery({
    queryKey: queryKeys.traveler(id),
    queryFn: async () => (await api.get(`/customers/me/traveler-profiles/${id}`)).data,
    enabled: Boolean(id),
  });
}

export function useVaultByKey(docKey, enabled = true) {
  return useQuery({
    queryKey: queryKeys.vaultByKey(docKey),
    queryFn: async () => (await api.get(`/customers/me/document-vault/by-key/${docKey}`)).data || [],
    enabled: Boolean(docKey) && enabled,
  });
}

export function useMyCases(enabled = true) {
  return useQuery({
    queryKey: queryKeys.myCases,
    queryFn: async () => (await api.get("/cases/my")).data || [],
    enabled,
  });
}

export function useDrafts(enabled = true) {
  return useQuery({
    queryKey: queryKeys.drafts,
    queryFn: async () => {
      const raw = (await api.get("/cases/drafts")).data || [];
      const enriched = await Promise.all(
        raw.map(async (d) => {
          try {
            const p = await api.get(`/visa-products/${d.visa_product_id}`);
            return { ...d, product: p.data };
          } catch {
            return { ...d, product: null };
          }
        }),
      );
      return enriched.filter((d) => d.product);
    },
    enabled,
  });
}

export function useDraft(draftId) {
  return useQuery({
    queryKey: queryKeys.draft(draftId),
    queryFn: async () => (await api.get(`/cases/drafts/${draftId}`)).data,
    enabled: Boolean(draftId),
  });
}

export function useCaseStatus(caseId, { poll = true } = {}) {
  return useQuery({
    queryKey: queryKeys.caseStatus(caseId),
    queryFn: async () => (await api.get(`/cases/${caseId}/status`)).data,
    enabled: Boolean(caseId),
    refetchInterval: poll ? 15_000 : false,
  });
}
