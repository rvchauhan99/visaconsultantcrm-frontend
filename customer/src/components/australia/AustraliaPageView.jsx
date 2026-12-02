"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import Hero from "./Hero.jsx";
import StickyTabs from "./StickyTabs.jsx";
import VisaInfoSection from "./VisaInfoSection.jsx";
import DocumentsSection from "./DocumentsSection.jsx";
import { OnTimeBanner, NoChargeBanner } from "./GuaranteeBanners.jsx";
import VisaProcessSection from "./VisaProcessSection.jsx";
import ComparisonSection from "./ComparisonSection.jsx";
import ReviewsSection from "./ReviewsSection.jsx";
import FaqSection from "./FaqSection.jsx";
import FloatingExpertWidget from "./FloatingExpertWidget.jsx";
const EligibilityModal = dynamic(() => import("./EligibilityModal.jsx"), { ssr: false });
import ResumeModal from "./ResumeModal.jsx";

export function AustraliaPageView() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("visa-info");
  const [isHeroExpanded, setIsHeroExpanded] = useState(false);
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Check if an existing application was started
  useEffect(() => {
    try {
      const activeApp = localStorage.getItem("amaravisa_active_app_AU");
      if (activeApp) {
        setIsHeroExpanded(true);
      }
    } catch (e) {}

    // Fetch Australia fees from backend & log response
    (async () => {
      try {
        const { visaProductsApi } = await import("@/lib/api/visaProducts");
        const products = await visaProductsApi.getProductsByCountry("AU");
        console.log("[Australia Fees] Backend response:", products);
      } catch (e) {
        console.warn("[Australia Fees] Fetch error:", e);
      }
    })();
  }, []);

  // Scroll detection to update active tab on Australia page
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "visa-info",
        "documents",
        "visa-process",
        "reviews",
        "faqs",
      ];
      let current = activeTab;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 120) {
            current = sectionId;
            break;
          }
        }
      }
      if (current && current !== activeTab) {
        setActiveTab(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      const yOffset = -70;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleCheckEligibility = () => {
    setIsHeroExpanded(true);
    setIsEligibilityOpen(true);
  };

  const handleStartApplication = () => {
    setIsEligibilityOpen(false);
    router.push("/australia/apply");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-16 selection:bg-[#4a44f2] selection:text-white">
      {/* 1. Main Hero Card with In-Place Action Buttons */}
      <Hero
        isExpanded={isHeroExpanded}
        onToggleExpand={() => setIsHeroExpanded(true)}
        onStartNewApplication={() => setIsEligibilityOpen(true)}
        onResumeApplication={() => setIsResumeOpen(true)}
      />

      {/* 2. Sticky Tab Bar */}
      <StickyTabs
        activeTab={activeTab}
        onTabClick={handleTabClick}
        onCheckEligibility={handleCheckEligibility}
      />

      {/* 3. Visa Info & Pricing Section */}
      <VisaInfoSection onCheckEligibility={handleCheckEligibility} />

      {/* 4. Documents Section */}
      <DocumentsSection onCheckEligibility={handleCheckEligibility} />

      {/* 5. On-Time Delivery Guarantee Dark Banner */}
      <OnTimeBanner />

      {/* 6. Visa Process Roadmap Section */}
      <VisaProcessSection onCheckEligibility={handleCheckEligibility} />

      {/* 7. amaravisa vs Others Comparison Table */}
      <ComparisonSection />

      {/* 8. No Charge Guarantee Dark Banner */}
      <NoChargeBanner />

      {/* 9. Reviews & Ratings Section */}
      <ReviewsSection />

      {/* 10. FAQs Section */}
      <FaqSection />

      {/* Regulatory Compliance / Disclaimer Banner */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "60px auto 0 auto",
          padding: "24px 32px",
          borderTop: "1px solid #eef0f4",
          textAlign: "center",
          color: "#9ca3af",
          fontSize: "12.5px",
          lineHeight: 1.6,
        }}
      >
        amaravisa is a private technology platform assisting travelers with visa
        applications. We are not affiliated with the Australian Government or
        Department of Home Affairs.
      </div>

      {/* Floating Expert Call Support Widget */}
      <FloatingExpertWidget />

      {/* Interactive Eligibility Questionnaire Modal */}
      <EligibilityModal
        isOpen={isEligibilityOpen}
        onClose={() => setIsEligibilityOpen(false)}
        onStartApplication={handleStartApplication}
      />

      {/* Resume Application Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default AustraliaPageView;
