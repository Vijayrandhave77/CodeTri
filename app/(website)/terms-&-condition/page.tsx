import { Metadata } from "next";
import Link from "next/link";
import CommonBanner from "@/components/about-us/CommonBanner";
import React from "react";
import { FiMail, FiPhone, FiClock, FiMapPin, FiGlobe } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Terms & Conditions | Kodetri Technologies Indore, India",
  description:
    "Review the terms and conditions governing the use of Kodetri Technologies website, IT services, web development, and software solutions in Indore, India.",
  keywords: [
    "Kodetri Technologies Terms and Conditions",
    "Terms of Service Kodetri",
    "Software Development Terms Indore",
    "Web Design Agreement India",
    "IT Company Indore Terms",
  ],
  alternates: {
    canonical: "/terms-&-condition",
  },
  openGraph: {
    title: "Terms & Conditions | Kodetri Technologies Indore",
    description:
      "Review the terms and conditions governing the use of Kodetri Technologies website, IT services, and software solutions.",
    url: "https://www.kodetri.com/terms-&-condition",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies Terms & Conditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Kodetri Technologies",
    description:
      "Terms and conditions for Kodetri Technologies software and web development services.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const TermsAndConditions = () => {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms & Conditions | Kodetri Technologies",
    "url": "https://www.kodetri.com/terms-&-condition",
    "description":
      "Official terms and conditions governing digital services, software development, and website design provided by Kodetri Technologies.",
    "publisher": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com",
      "logo": "https://www.kodetri.com/sublogo.webp",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Indore",
        "addressLocality": "Indore",
        "addressRegion": "Madhya Pradesh",
        "postalCode": "452001",
        "addressCountry": "IN",
      },
    },
    "datePublished": "2024-01-15",
    "dateModified": "2026-11-01",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kodetri.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Terms & Conditions",
        "item": "https://www.kodetri.com/terms-&-condition",
      },
    ],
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
        title="Terms & Conditions"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        subtitle="Clear and transparent legal guidelines governing our website, software engineering, and digital services."
      />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Header with date */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-5 mb-8">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#064268]">
              Terms & Conditions
            </h1>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              <FiClock size={13} className="text-[#064268]" />
              Last Updated: November 1, 2026
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed text-base mb-8">
            Welcome to <strong className="text-[#064268]">Kodetri Technologies</strong>.
            By accessing or using our website, digital solutions, and services, you agree to comply
            with and be bound by the following terms and conditions. Please read them carefully
            before engaging our services or using our platform. If you disagree with any portion of
            these terms, please discontinue using our site and services.
          </p>

          <div className="space-y-8 text-base leading-relaxed text-gray-600">
            {/* 1 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                1. Use of Website
              </h2>
              <p>
                The content provided on this website is for general informational purposes only.
                You agree to use the website in a lawful manner and not engage in any activity that
                may harm, disrupt, or misuse our services, servers, or connected network systems.
              </p>
            </div>

            {/* 2 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                2. Services & Project Scope
              </h2>
              <p>
                Kodetri Technologies offers premier IT services including{" "}
                <Link
                  href="/website-development-company-in-indore"
                  className="text-[#064268] underline font-semibold hover:text-blue-700"
                >
                  website development in Indore
                </Link>
                ,{" "}
                <Link
                  href="/mobile-app"
                  className="text-[#064268] underline font-semibold hover:text-blue-700"
                >
                  mobile application development
                </Link>
                , dynamic web applications, and{" "}
                <Link
                  href="/services"
                  className="text-[#064268] underline font-semibold hover:text-blue-700"
                >
                  custom software solutions
                </Link>
                . The precise scope, deliverables, project milestones, pricing, and timelines of
                services are defined through formalized written agreements and mutual proposals with
                clients.
              </p>
            </div>

            {/* 3 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                3. Intellectual Property Rights
              </h2>
              <p>
                All content, website architecture, designs, logos, custom source code, graphics,
                and documentation displayed on this website are the proprietary intellectual
                property of Kodetri Technologies unless otherwise agreed upon in writing.
                Unauthorized reproduction, distribution, scraping, or commercial exploitation is
                strictly prohibited.
              </p>
            </div>

            {/* 4 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                4. Client Responsibilities
              </h2>
              <p>
                Clients are responsible for providing accurate project requirements, brand assets,
                and prompt feedback necessary for timely project completion. Kodetri Technologies
                shall not be held liable for project delays resulting from incomplete inputs or
                deferred approvals from the client side.
              </p>
            </div>

            {/* 5 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                5. Payments and Billing Terms
              </h2>
              <p>
                Payment milestones, terms, and invoice schedules are explicitly communicated and
                agreed upon prior to project commencement. Failure to fulfill payments as per the
                agreed schedule may result in the temporary suspension of active development,
                hosting, or support services.
              </p>
            </div>

            {/* 6 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                6. Limitation of Liability
              </h2>
              <p>
                Kodetri Technologies shall not be held liable for any indirect, incidental, or
                consequential damages arising out of the use of our website or software products. All
                digital deliverables and development services are provided on an &ldquo;as-is&rdquo;
                basis unless expressly specified in a written contract.
              </p>
            </div>

            {/* 7 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                7. Termination of Services
              </h2>
              <p>
                We reserve the right to suspend or terminate service access or project agreements
                with immediate effect if these terms are violated, or if fraudulent or unlawful
                activities are detected.
              </p>
            </div>

            {/* 8 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                8. Third-Party Links & Integrations
              </h2>
              <p>
                Our platform may contain links or integrations with external third-party tools and
                services. Kodetri Technologies does not endorse and is not responsible for the
                content, privacy standards, or terms of any external third-party websites.
              </p>
            </div>

            {/* 9 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                9. Changes to Terms
              </h2>
              <p>
                Kodetri Technologies reserves the right to revise or update these Terms and
                Conditions at any time without prior individual notice. Continued use of our website
                or digital services after modifications constitutes full acceptance of the updated
                terms.
              </p>
            </div>

            {/* 10 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                10. Governing Law & Jurisdiction (Indore, India)
              </h2>
              <p>
                These terms shall be governed by, construed, and enforced in accordance with the laws
                of the Republic of India. Any dispute, legal controversy, or claim arising out of or
                related to these terms or our services shall fall under the exclusive jurisdiction of
                the competent courts situated in{" "}
                <strong className="text-[#064268]">Indore, Madhya Pradesh, India</strong>.
              </p>
            </div>

            {/* 11 */}
            <div>
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                11. Contact Information
              </h2>
              <p className="mb-4">
                If you have questions regarding these terms, our legal policies, or wish to get in touch, please contact us using the details below:
              </p>

              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2.5 text-sm font-medium text-gray-800">
                <p className="flex items-center gap-2">
                  <FiMapPin className="text-[#064268] shrink-0" size={17} />
                  <span>Office:</span>
                  <span className="text-[#064268] font-semibold">
                    Indore, Madhya Pradesh - 452001, India
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <FiMail className="text-[#064268] shrink-0" size={17} />
                  <span>Email:</span>
                  <a
                    href="mailto:kodetritechnologies@gmail.com"
                    className="text-[#064268] underline font-semibold"
                  >
                    kodetritechnologies@gmail.com
                  </a>
                  <span className="text-gray-400">|</span>
                  <a
                    href="mailto:info@kodetri.com"
                    className="text-[#064268] underline font-semibold"
                  >
                    info@kodetri.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <FiPhone className="text-[#064268] shrink-0" size={17} />
                  <span>Phone:</span>
                  <a
                    href="tel:+918817854361"
                    className="text-[#064268] underline font-semibold"
                  >
                    +91 88178-54361
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <FiGlobe className="text-[#064268] shrink-0" size={17} />
                  <span>Customer Support:</span>
                  <Link
                    href="/contact"
                    className="text-[#064268] underline font-semibold hover:text-blue-700"
                  >
                    Contact Kodetri Team
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsAndConditions;
