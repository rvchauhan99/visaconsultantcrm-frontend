"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import ApplyPageInner from "./apply-inner";
import EligibilityCheck from "@/components/apply/eligibility-check";
import { Skeleton } from "@/components/ui/card";
import RequireCustomer from "@/components/auth/require-customer";
import { useVisaProduct } from "@/hooks/customer-api";
import { readEligibility, saveEligibility } from "@/lib/eligibility";
import { draftKey } from "@/lib/session";

function Loading() {
  return (
    <div className="max-w-4xl mx-auto px-5 py-10 space-y-4">
      <Skeleton className="h-12" />
      <Skeleton className="h-80" />
    </div>
  );
}

/** Some visas start with an eligibility check, open to everyone; the application itself needs an account. */
function ApplyGate() {
  const { productId } = useParams();
  const searchParams = useSearchParams();
  // A saved application, a phone upload or a return from payment goes straight on
  const resuming = ["draft", "draft_id", "mobile_connect"].some((key) => searchParams.get(key));
  const [started, setStarted] = useState(resuming || null); // null until the browser's storage is read
  const { data: schema, isLoading } = useVisaProduct(productId, searchParams.get("variant"));

  useEffect(() => {
    setStarted((now) => now || Boolean(sessionStorage.getItem(draftKey(productId))) || readEligibility(productId).started);
  }, [productId]);

  if (!started) {
    if (started === null || isLoading) return <Loading />;
    if (schema?.eligibility_questions?.length) {
      const start = () => {
        saveEligibility(productId, { ...readEligibility(productId), started: true });
        setStarted(true);
      };
      return <EligibilityCheck schema={schema} productId={productId} onStart={start} />;
    }
  }
  return (
    <RequireCustomer>
      <ApplyPageInner />
    </RequireCustomer>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ApplyGate />
    </Suspense>
  );
}
