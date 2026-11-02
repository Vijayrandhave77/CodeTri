import { Metadata } from "next";
import Link from "next/link";
import CommonBanner from "@/components/about-us/CommonBanner";
import React from "react";
import { FiMail, FiPhone, FiClock, FiMapPin, FiGlobe } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Privacy Policy | Kodetri Technologies Indore, India",
  description:
    "Read the official privacy policy of Kodetri Technologies, an IT and web development company based in Indore, India. Learn how we collect, protect, and safeguard your data.",
  keywords: [
    "Kodetri Technologies Privacy Policy",
    "Data Protection Policy IT Company",
    "Indore Web Development Privacy",
    "Software Agency Privacy Policy India",
    "Client Data Security Kodetri",
  ],
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Kodetri Technologies Indore",
    description:
      "Understand how Kodetri Technologies respects your privacy and safeguards confidential client information.",
    url: "https://www.kodetri.com/privacy-policy",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Kodetri Technologies",
    description:
      "Official privacy policy and data governance practices at Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const PrivacyPolicy = () => {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy | Kodetri Technologies",
    "url": "https://www.kodetri.com/privacy-policy",
    "description":
      "Learn about Kodetri Technologies data collection, protection, and privacy policies for custom software, web design, and mobile app development services.",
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
        "name": "Privacy Policy",
        "item": "https://www.kodetri.com/privacy-policy",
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
        title="Privacy Policy"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        subtitle="Learn how Kodetri Technologies collects, uses, and safeguards your personal data and digital privacy."
      />

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Header with date badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-5 mb-8">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#064268]">
              Privacy Policy
            </h1>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              <FiClock size={13} className="text-[#064268]" />
              Last Updated: November 1, 2026
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed text-base mb-8">
            At <strong className="text-[#064268]">Kodetri Technologies</strong>, we deeply respect your
            privacy and are dedicated to protecting your confidential data and personal information.
            This Privacy Policy outlines how we collect, utilize, store, and safeguard your details
            when you visit our website, communicate with our engineering team, or engage our custom{" "}
            <Link
              href="/website-development-company-in-indore"
              className="text-[#064268] underline font-semibold hover:text-blue-700"
            >
              website development services in Indore
            </Link>{" "}
            and global digital solutions.
          </p>

          <div className="space-y-8 text-base leading-relaxed text-gray-600">
            {/* 1 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                1. Information We Collect
              </h2>
              <p className="mb-3">
                We collect information necessary to deliver high-quality technology solutions, evaluate project inquiries, and provide support:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>
                  <strong className="text-gray-800">Personal Contact Data:</strong> Name, professional email address, phone number, and company name when you submit an inquiry through our{" "}
                  <Link href="/contact" className="text-[#064268] underline font-semibold hover:text-blue-700">
                    Contact Form
                  </Link>.
                </li>
                <li>
                  <strong className="text-gray-800">Project Requirements:</strong> Technical briefs, wireframes, functional specifications, and business goals submitted for project scoping and quotation.
                </li>
                <li>
                  <strong className="text-gray-800">Technical & Analytical Data:</strong> IP addresses, browser types, operating systems, and anonymous traffic telemetry collected via Google Analytics to enhance user experience.
                </li>
              </ul>
            </div>

            {/* 2 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                2. How We Use Your Information
              </h2>
              <p className="mb-3">
                The information collected by Kodetri Technologies is utilized exclusively for legitimate business purposes:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>To evaluate project scopes, deliver quotations, and execute agreements for{" "}
                  <Link href="/services" className="text-[#064268] underline font-semibold hover:text-blue-700">
                    custom software engineering
                  </Link> and mobile application design.
                </li>
                <li>To communicate project milestones, updates, and customer support resolutions.</li>
                <li>To secure our infrastructure, monitor server performance, and prevent fraudulent activities.</li>
                <li>We <strong className="text-gray-900">never sell, rent, or lease</strong> your personal or client data to third-party marketing companies.</li>
              </ul>
            </div>

            {/* 3 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                3. Confidentiality & Non-Disclosure (NDA)
              </h2>
              <p>
                We understand that your project blueprints, business models, and codebases represent sensitive intellectual property. Kodetri Technologies readily signs strict Non-Disclosure Agreements (NDAs) with clients in Indore, India, and internationally across the US, UK, and UAE prior to accessing proprietary systems or repositories.
              </p>
            </div>

            {/* 4 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                4. Data Security & Storage Standards
              </h2>
              <p>
                We employ industry-grade cybersecurity measures including SSL/TLS encryption for data in transit, role-based access management, and secure cloud environments to safeguard your records against unauthorized access, modification, or exposure.
              </p>
            </div>

            {/* 5 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                5. Cookies and Web Analytics
              </h2>
              <p>
                Our website utilizes essential and performance cookies to facilitate smooth navigation, measure page load times, and analyze aggregate visitor trends. You may configure your browser preferences to decline non-essential cookies at any time without restricting core website access.
              </p>
            </div>

            {/* 6 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                6. Third-Party Integrations
              </h2>
              <p>
                In the course of delivering modern digital solutions, we may integrate reputable third-party cloud infrastructure, analytics (e.g. Google Tag Manager), or communication gateways. These providers handle information in accordance with their strict global security certifications and respective privacy protocols.
              </p>
            </div>

            {/* 7 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                7. Your Data Rights & Jurisdiction
              </h2>
              <p>
                In alignment with India&apos;s Digital Personal Data Protection Act (DPDP Act) and international data privacy benchmarks, you maintain the right to inspect, correct, or request the permanent deletion of your contact data stored on our systems. Legal governance falls under the jurisdiction of the courts located in <strong className="text-[#064268]">Indore, Madhya Pradesh, India</strong>, as outlined in our{" "}
                <Link href="/terms-&-condition" className="text-[#064268] underline font-semibold hover:text-blue-700">
                  Terms & Conditions
                </Link>.
              </p>
            </div>

            {/* 8 */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                8. Policy Updates
              </h2>
              <p>
                Kodetri Technologies reserves the right to revise or modify this Privacy Policy periodically to reflect emerging regulatory standards and engineering upgrades. Updates are posted directly on this page with the effective date at the top.
              </p>
            </div>

            {/* 9 */}
            <div>
              <h2 className="text-xl font-bold text-[#064268] mb-2.5">
                9. Contact & Data Privacy Officer
              </h2>
              <p className="mb-4">
                If you have questions about your privacy rights, data practices, or wish to submit a data erasure request, please contact our team:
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
                  <span>Direct Support:</span>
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

export default PrivacyPolicy;
