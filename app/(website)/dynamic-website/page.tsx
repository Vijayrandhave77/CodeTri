import React from "react";
import { Metadata } from "next";

// Custom Dedicated Components for Dynamic Website
import DynamicHero from "@/components/services/dynamic-website/DynamicHero";
import DynamicSolutions from "@/components/services/dynamic-website/DynamicSolutions";
import DynamicStats from "@/components/services/dynamic-website/DynamicStats";
import DynamicIndustries from "@/components/services/dynamic-website/DynamicIndustries";
import DynamicVsStatic from "@/components/services/dynamic-website/DynamicVsStatic";
import DynamicCapabilities from "@/components/services/dynamic-website/DynamicCapabilities";
import DynamicProcess from "@/components/services/dynamic-website/DynamicProcess";
import DynamicPricing from "@/components/services/dynamic-website/DynamicPricing";
import DynamicFaqCta from "@/components/services/dynamic-website/DynamicFaqCta";

// SEO Metadata for Google Search
export const metadata: Metadata = {
  title: "Dynamic Website Development Services | Custom Web Applications | Kodetri",
  description:
    "Build secure, database-driven dynamic websites and custom web applications with Kodetri Technologies. Full-stack solutions featuring custom CMS admin panels, sub-second APIs, and scalable cloud architectures.",
  keywords: [
    "Dynamic Website Development Services",
    "Custom Web Application Development",
    "Database Driven Website Company",
    "Custom CMS Website Development",
    "Full Stack Web Development India",
    "Next.js React Dynamic Website",
    "Affordable Dynamic Website Packages",
    "Web Portal Development Company",
    "Industry Web Application Development",
  ],
  alternates: {
    canonical: "https://www.kodetri.com/dynamic-website",
  },
  openGraph: {
    title: "Dynamic Website Development Services | Kodetri Technologies",
    description:
      "Enterprise full-stack dynamic websites with secure CMS admin panels, database modeling, and real-time APIs. Packages start at ₹4,490.",
    url: "https://www.kodetri.com/dynamic-website",
    siteName: "Kodetri Technologies",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.kodetri.com/img/kodetri_hub.jpg",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies Dynamic Website Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynamic Website Development Services | Kodetri Technologies",
    description:
      "Full-stack database-driven websites, custom admin panels, and real-time web applications with 99.9% uptime SLA.",
    images: ["https://www.kodetri.com/img/kodetri_hub.jpg"],
  },
};

// JSON-LD Service Schema
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Dynamic Website Development Services",
  "serviceType": "Custom Web Application & Dynamic Website Development",
  "description":
    "Scalable, full-stack, and interactive database-driven web applications with secure custom admin CMS panels, modern databases, and fast load times.",
  "provider": {
    "@type": "Organization",
    "name": "Kodetri Technologies",
    "url": "https://www.kodetri.com",
    "logo": "https://www.kodetri.com/img/sublogo.webp",
  },
  "areaServed": ["IN", "US", "AE", "GB", "CA", "AU"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Dynamic Website Packages",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Basic Dynamic Website Plan",
          "description": "5 editable pages with custom admin panel, 300MB space, 1 email, blog, and zoom gallery.",
        },
        "price": "4490",
        "priceCurrency": "INR",
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Business Dynamic Website Plan",
          "description": "8 editable pages with .in domain, 500MB space, 2 emails, mobile friendly, and WhatsApp integration.",
        },
        "price": "9990",
        "priceCurrency": "INR",
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Professional Dynamic Website Plan",
          "description": "12 editable pages with .com/.net/.in domain, 700MB space, 3 emails, Google Maps, social, and multiple users.",
        },
        "price": "19990",
        "priceCurrency": "INR",
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Creative Dynamic Website Plan",
          "description": "15 editable pages with free Android app, 1GB space, 5 emails, and advanced motion.",
        },
        "price": "39990",
        "priceCurrency": "INR",
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Extra Creative Enterprise Plan",
          "description": "Unlimited dynamic pages with free Android app, 2GB+ space, 7 emails, live chat, SSL, and on-page SEO.",
        },
        "price": "79990",
        "priceCurrency": "INR",
      },
    ],
  },
};

// JSON-LD Breadcrumb Schema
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
      "name": "Services",
      "item": "https://www.kodetri.com/services",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Dynamic Website Development",
      "item": "https://www.kodetri.com/dynamic-website",
    },
  ],
};

// JSON-LD FAQ Schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is a dynamic website, and how does it differ from a static website?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "A dynamic website connects to a central database (such as PostgreSQL or MongoDB) and generates content in real time based on user interactions, searches, or database records. Unlike a static website where pages are fixed HTML files, dynamic websites feature a secure Admin Panel where you can update text, upload images, add products, or publish articles anytime without writing code.",
      },
    },
    {
      "@type": "Question",
      "name": "Can I edit and update content without any coding or technical knowledge?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Yes, 100%. Every dynamic website developed by Kodetri includes an intuitive, password-protected custom Admin CMS dashboard. You can easily modify banners, edit service descriptions, add blog posts, manage product listings, and view visitor inquiries through a simple visual interface.",
      },
    },
    {
      "@type": "Question",
      "name": "What backend and database technologies do you use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "We engineer dynamic applications using enterprise-grade tech stacks including Node.js, Next.js, React, Express, PostgreSQL, MongoDB, MySQL, and Redis Caching. This guarantees high concurrency, lightning-fast response times, and bulletproof database integrity.",
      },
    },
    {
      "@type": "Question",
      "name": "How much does dynamic website development cost in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Our approved dynamic website packages start at ₹4,490 for our 5-page Basic plan with a CMS admin panel, ₹9,990 for an 8-page Business plan with a .in domain, ₹19,990 for a 12-page Professional package with Google Maps and WhatsApp integration, and ₹39,990 for high-end Creative applications with a free Android app.",
      },
    },
    {
      "@type": "Question",
      "name": "Is a dynamic website secure against SQL injection and cyber threats?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Yes. Kodetri implements strict OWASP Top 10 security standards, including parameterized database queries (eliminating SQL injection), bcrypt password hashing, JWT session authentication, Cross-Site Scripting (XSS) prevention, and automated SSL/TLS encryption for all data-in-transit.",
      },
    },
    {
      "@type": "Question",
      "name": "Will my dynamic website load fast and rank well on Google (SEO)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Absolutely. We utilize Next.js Server-Side Rendering (SSR) and Incremental Static Regeneration (ISR), which allows search engine crawlers to read your content instantly. Combined with automated XML sitemaps, OpenGraph tags, semantic HTML5, and sub-second load times, your site is fully optimized to rank competitively on Google.",
      },
    },
    {
      "@type": "Question",
      "name": "Can you integrate payment gateways and third-party APIs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Yes. We regularly integrate popular Indian and global payment gateways such as Razorpay, Cashfree, Paytm, and Stripe, alongside WhatsApp Business APIs, SMS gateways, Google Maps, CRM platforms, and logistics tracking APIs.",
      },
    },
    {
      "@type": "Question",
      "name": "Do you provide domain registration, cloud hosting, and technical support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text":
          "Yes. Our Business, Professional, and Creative packages include registered domain names (.in, .com, .net) and scalable cloud hosting. We also provide a 30-day post-launch warranty and ongoing annual maintenance agreements covering backups, security updates, and feature enhancements.",
      },
    },
  ],
};

export default function DynamicWebsitePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Structured SEO Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 01. Hero Section: Executive Left-Aligned Layout with IT Consultant Background */}
      <DynamicHero />

      {/* 02. Solutions Section: Dynamic Web Solutions & Applications */}
      <DynamicSolutions />

      {/* 03. Dedicated Proven Track Record: Normal 4 Cards with Hover Animations */}
      <DynamicStats />

      {/* 04. Dedicated Industries Section: Sector-Specific Dynamic Solutions */}
      <DynamicIndustries />

      {/* 05. Strategic Comparison: Static vs. Dynamic Website Guide */}
      <DynamicVsStatic />

      {/* 06. Capabilities: Admin CMS & Core Functional Features */}
      <DynamicCapabilities />

      {/* 07. Process: 5-Phase Agile Engineering Pipeline */}
      <DynamicProcess />

      {/* 08. Pricing: Approved Dynamic Website Packages */}
      <DynamicPricing />

      {/* 09. FAQ & Final Enterprise Conversion Section */}
      <DynamicFaqCta />
    </main>
  );
}
