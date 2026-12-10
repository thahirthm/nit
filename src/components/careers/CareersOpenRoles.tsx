"use client";

import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { CAREERS_PORTAL_URL } from "@/lib/careers";

// Briefcase with a clasp, drawn in the brand navy (matches the "Now hiring" box design).
const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="52" viewBox="0 0 64 52" fill="none" aria-hidden="true">
    <path d="M22 10V5.5C22 3.567 23.567 2 25.5 2H38.5C40.433 2 42 3.567 42 5.5V10" stroke="#2E368F" strokeWidth="1.6" />
    <rect x="2" y="10" width="60" height="40" rx="3" stroke="#2E368F" strokeWidth="1.6" />
    <path d="M2 27H28M36 27H62" stroke="#2E368F" strokeWidth="1.6" />
    <rect x="28" y="23.5" width="8" height="7" rx="1" stroke="#2E368F" strokeWidth="1.6" />
  </svg>
);

/**
 * "Now hiring" box above "Why work with us": sends visitors to the external careers platform,
 * which replaced the on-site application form.
 */
export function CareersOpenRoles() {
  const { language } = useLanguage();
  const isAr = language === "ar";

  return (
    <section className={`w-full bg-white pt-[60px] lg:pt-[100px] ${isAr ? "font-arabic" : "font-[family-name:var(--font-futura)]"}`}>
      <div className="w-full px-6 lg:site-gutter">
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="border border-[#2E368F]/70 px-5 py-6 sm:px-8 lg:px-10 lg:py-7 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10"
        >
          {/* Icon + divider + text */}
          <div className="flex items-center gap-6 sm:gap-9 flex-1 min-w-0">
            <div className="hidden sm:block shrink-0">
              <BriefcaseIcon />
            </div>
            <div className="hidden sm:block w-px self-stretch bg-[#2E368F]/40" />
            <div className="min-w-0">
              <span className="block text-[14px] sm:text-[15px] font-medium tracking-wide uppercase text-[#2E368F]">
                {isAr ? "نوظّف الآن" : "Now hiring"}
              </span>
              <h2 className="mt-0.5 text-gray-900 text-[28px] sm:text-[34px] leading-[1.15] font-extralight tracking-tight">
                {isAr ? "وظائف شاغرة في نسما للبنية التحتية والتقنية." : "Open roles in NIT."}
              </h2>
              <p className="mt-1 text-gray-500 text-[16px] sm:text-[18px] leading-snug font-normal">
                {isAr
                  ? "اكتشف فرصًا مهنية مميزة وكن جزءًا من مسيرتنا."
                  : "Explore exciting career opportunities and be part of our journey."}
              </p>
            </div>
          </div>

          <Button href={CAREERS_PORTAL_URL} variant="primary" className="self-start lg:self-auto shrink-0">
            {isAr ? "استكشف الفرص الوظيفية" : "Explore opportunities"}
          </Button>
        </div>
      </div>
    </section>
  );
}
