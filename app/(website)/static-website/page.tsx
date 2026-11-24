import { Metadata } from "next";
import StaticHero from "@/components/services/static-website/StaticHero";
import StaticSolutions from "@/components/services/static-website/StaticSolutions";
import StaticBenefits from "@/components/services/static-website/StaticBenefits";
import StaticIncluded from "@/components/services/static-website/StaticIncluded";
import StaticProcess from "@/components/services/static-website/StaticProcess";
import StaticPricing from "@/components/services/static-website/StaticPricing";
import StaticFaqCta from "@/components/services/static-website/StaticFaqCta";

export const metadata: Metadata = {
  title: "Professional Static Website Development Services | Kodetri Technologies",
  description:
    "Build a fast, secure, responsive and professional static website with Kodetri Technologies. Custom UI/UX, SEO-friendly code, sub-second loading, and transparent pricing starting at ₹2,990.",
  keywords: [
    "Static Website Development Services",
    "Static Website Design Company",
    "Static Website Development Company",
    "Static Website Design Services",
    "Affordable Static Website Development",
    "Business Website Development",
  ],
  alternates: {
    canonical: "/static-website",
  },
  openGraph: {
    title: "Professional Static Website Development Services | Kodetri Technologies",
    description:
      "Build a fast, secure, responsive and professional static website with Kodetri Technologies. Custom UI/UX, SEO-friendly code, and transparent pricing from ₹2,990.",
    url: "https://www.kodetri.com/static-website",
    siteName: "Kodetri Technologies",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Static Website Development Services",
  serviceType: "Static Website Design & Development",
  description:
    "Professional static website design and development services delivering lightning-fast, highly secure, and cost-effective digital solutions for startups, corporate businesses, and landing pages.",
  provider: {
    "@type": "Organization",
    name: "Kodetri Technologies",
    url: "https://www.kodetri.com",
    logo: "https://www.kodetri.com/sublogo.png",
  },
  areaServed: ["IN", "US", "AE", "GB"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Kodetri Static Website Packages",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Basic Static Plan" },
        price: "2990",
        priceCurrency: "INR",
        description: "5 custom designed pages, 100 MB space, 1 business email, 1 inquiry contact page.",
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Business Static Plan" },
        price: "6990",
        priceCurrency: "INR",
        description: "7 custom pages, .in domain included, 1 GB space, mobile & tablet friendly, 1 business email.",
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Professional Static Plan" },
        price: "14990",
        priceCurrency: "INR",
        description: "15 custom pages, .com/.in/.net domain, 5 GB space, 2 emails, WhatsApp chat & Google maps.",
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Creative Static Plan" },
        price: "29990",
        priceCurrency: "INR",
        description: "15 highly animated pages, unlimited web space, 5 emails, live chat widget, advanced motion.",
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Custom Static Plan" },
        price: "59990",
        priceCurrency: "INR",
        description: "Bespoke enterprise architecture, unlimited pages, custom lead routing APIs, SLA support.",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a static website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A static website consists of pre-built web pages (HTML5, modern CSS, and JavaScript) that deliver the same fast, consistent content to every visitor. Unlike dynamic websites, it does not query databases or run heavy server-side scripts on every page request, making it exceptionally fast, secure, and cost-effective.",
      },
    },
    {
      "@type": "Question",
      name: "How much does static website development cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our static website packages start at ₹2,990 for a 5-page Basic plan, ₹6,990 for a 7-page Business plan with a .in domain, and ₹14,990 for a full 15-page Professional plan with .com/.in/.net domain, WhatsApp chat, and Google Maps integrations. Additional pages can be added to any package for just ₹500 per page.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to develop a static website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standard static websites typically take 3 to 7 business days from initial requirement discovery to live production deployment. Our agile sprints ensure clear milestones, and we provide live staging server links so you can review and approve design progress.",
      },
    },
    {
      "@type": "Question",
      name: "Is a static website SEO-friendly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, static websites excel in SEO! Search engine crawlers can index clean static HTML markup immediately without waiting for client-side JavaScript or database responses. Sub-second load times and high Google PageSpeed scores directly boost search ranking algorithms.",
      },
    },
    {
      "@type": "Question",
      name: "Can I update my static website later?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Content updates, new announcements, and design enhancements can easily be handled through our affordable maintenance support, or we can integrate a lightweight Git-based headless CMS if you wish to edit text and images directly.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide domain and hosting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our Business, Professional, and Creative packages include registered domain names (.in, .com, .net, or .org) and high-speed web space. We also configure automated SSL (HTTPS) encryption certificates, DNS mapping, and email accounts at no extra charge.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide website maintenance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Kodetri provides dedicated post-launch support and flexible maintenance agreements covering regular text updates, image refreshes, security checks, and domain renewals so your site remains fresh and functional year-round.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.kodetri.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://www.kodetri.com/services",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Static Website Development",
      item: "https://www.kodetri.com/static-website",
    },
  ],
};

export default function StaticWebsitePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Structured Data Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Section 1: Hero Section */}
      <StaticHero />

      {/* Section 2: What We Offer */}
      <StaticSolutions />

      {/* Section 3: Benefits of Static Websites */}
      <StaticBenefits />

      {/* Section 4: What's Included in Our Services? */}
      <StaticIncluded />

      {/* Section 5: Our Development Process */}
      <StaticProcess />

      {/* Section 6: Static Website Pricing */}
      <StaticPricing />

      {/* Section 7: FAQ + Final CTA */}
      <StaticFaqCta />
    </main>
  );
}
