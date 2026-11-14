import { Metadata } from "next";
import CommonBanner from "@/components/about-us/CommonBanner";
import React from "react";
import { FiMail, FiPhone, FiClock } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Kodetri Technologies",
  description: "Learn about Kodetri Technologies refund, return, and cancellation policies for custom software, web design, and mobile app development services.",
  keywords: [
    "Kodetri Technologies Refund Policy",
    "Cancellation Policy Kodetri",
    "Software Development Refund Terms",
    "Web Design Cancellation Policy India"
  ],
  alternates: {
    canonical: "/refund-&-return-policy",
  },
  openGraph: {
    title: "Refund & Cancellation Policy | Kodetri Technologies",
    description: "Clear and transparent terms regarding project milestones, cancellations, and refund eligibility for digital services at Kodetri Technologies.",
    url: "https://www.kodetri.com/refund-&-return-policy",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies Refund Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund & Cancellation Policy | Kodetri Technologies",
    description: "Clear and transparent terms regarding project milestones, cancellations, and refund eligibility at Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const RefundPolicy = () => {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Refund & Cancellation Policy | Kodetri Technologies",
    "url": "https://www.kodetri.com/refund-&-return-policy",
    "description": "Learn about Kodetri Technologies refund, return, and cancellation policies for custom software, web design, and mobile app development services.",
    "publisher": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com",
      "logo": "https://www.kodetri.com/sublogo.webp"
    },
    "datePublished": "2024-01-15",
    "dateModified": "2026-11-01"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kodetri.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Refund Policy",
        "item": "https://www.kodetri.com/refund-&-return-policy"
      }
    ]
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <CommonBanner
        title="Refund & Cancellation Policy"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        subtitle="Clear and transparent guidelines regarding project milestones, cancellations, and refund eligibility for our digital services."
      />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          
          {/* Header with date */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-5 mb-8">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#064268]">
              Refund & Cancellation Policy
            </h1>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              <FiClock size={13} className="text-[#064268]" />
              Last Updated: November 1, 2026
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed text-base mb-8">
            At <strong className="text-[#064268]">Kodetri Technologies</strong>, we aim to maintain complete transparency and fairness in all our business practices. Because our services involve customized software engineering, UI/UX design, and dedicated developer resources, this Refund Policy explains the circumstances under which refunds may be requested, evaluated, and processed.
          </p>

          <div className="space-y-8 text-base leading-relaxed text-gray-600">
            {/* 1 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                1. Nature of Services
              </h2>
              <p>
                Kodetri Technologies provides customized digital services including website development, mobile application development, and bespoke software solutions. Due to the personalized nature of our deliverables, each project involves dedicated hours and infrastructure costs, and refunds are evaluated on a case-by-case basis.
              </p>
            </div>

            {/* 2 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                2. Eligibility for Refund
              </h2>
              <p className="mb-3">
                Refund requests may be considered under the following circumstances:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>If a written cancellation request is received prior to the initiation of any design, architecture, or development work. In such cases, advance payments may be refunded minus any applicable administrative or onboarding fees (up to 10%).</li>
                <li>If delivered milestones deviate significantly from the mutually signed project scope (Statement of Work) and cannot be resolved within a reasonable remediation period.</li>
                <li>Accidental duplicate payments or billing calculation errors, which are refunded immediately in full.</li>
              </ul>
            </div>

            {/* 3 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                3. Non-Refundable Cases
              </h2>
              <p className="mb-3">
                Refunds are not applicable in the following situations:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Once project milestones, wireframes, or source code deliverables have been reviewed and approved by the client.</li>
                <li>Payments made for technical discovery, consultation hours, domain registrations, third-party server hosting, or API licenses already purchased.</li>
                <li>Project delays resulting from lack of feedback, delayed asset delivery, or inactivity from the client side.</li>
                <li>Change of mind, business redirection, or internal decisions made after work has commenced.</li>
              </ul>
            </div>

            {/* 4 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                4. Refund Review Process
              </h2>
              <p>
                All refund requests must be formally submitted via email to <a href="mailto:kodetritechnologies@gmail.com" className="text-[#064268] font-semibold underline">kodetritechnologies@gmail.com</a> with the subject line <em>&quot;Refund Request – [Project / Invoice ID]&quot;</em>, including supporting details. Our project review team will examine the deliverables and communicate a resolution within 5 business days.
              </p>
            </div>

            {/* 5 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                5. Refund Method & Timeline (5–7 Business Days)
              </h2>
              <p>
                Approved refunds will be processed using the original payment method (Bank Transfer, Credit/Debit Card, or UPI). Funds typically reflect in your account within <strong>5 to 7 business days</strong> from approval, subject to your banking institution or payment gateway processing cycles.
              </p>
            </div>

            {/* 6 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                6. Policy Updates
              </h2>
              <p>
                Kodetri Technologies reserves the right to update or modify this Refund Policy at any time. Any changes will be reflected directly on this page with the updated date at the top.
              </p>
            </div>

            {/* 7 */}
            <div>
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                7. Contact Information
              </h2>
              <p className="mb-4">
                If you have any questions or wish to discuss an invoice or refund request, please contact us using the details below:
              </p>

              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2 text-sm font-medium text-gray-800">
                <p className="flex items-center gap-2">
                  <FiMail className="text-[#064268]" size={17} />
                  <span>Email:</span>
                  <a href="mailto:kodetritechnologies@gmail.com" className="text-[#064268] underline font-semibold">
                    kodetritechnologies@gmail.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <FiPhone className="text-[#064268]" size={17} />
                  <span>Phone:</span>
                  <a href="tel:+918817854361" className="text-[#064268] underline font-semibold">
                    +91 88178-54361
                  </a>
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;
