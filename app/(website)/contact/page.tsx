import CommonBanner from "@/components/about-us/CommonBanner";
import ContactUs from "@/components/contact/contactus";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Kodetri Technologies - IT & Web Design in Indore",
  description: "Contact Kodetri Technologies in Indore, India for custom software development, responsive web design, and mobile app solutions. Our expert IT team is ready to help your business grow.",
  keywords: [
    "Contact Website Development Company Indore",
    "IT Company Office Indore",
    "Web Designers in Indore Contact",
    "Kodetri Technologies Indore Phone Number"
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Kodetri Technologies - Indore, MP",
    description: "Connect with our Indore web development team for custom websites, mobile applications, and software consultation.",
    url: "https://www.kodetri.com/contact",
  },
};

export default function page() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "url": "https://www.kodetri.com/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com",
      "telephone": "+918817854361",
      "email": "kodetritechnologies@gmail.com"
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": "https://www.kodetri.com/#localbusiness",
    "name": "Kodetri Technologies",
    "alternateName": "Kodetri Technologies Indore",
    "image": "https://www.kodetri.com/sublogo.webp",
    "logo": "https://www.kodetri.com/sublogo.webp",
    "url": "https://www.kodetri.com",
    "telephone": "+918817854361",
    "email": "kodetritechnologies@gmail.com",
    "priceRange": "₹₹",
    "currenciesAccepted": "INR, USD",
    "paymentAccepted": "Cash, Credit Card, Bank Transfer, UPI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Indore, Madhya Pradesh",
      "addressLocality": "Indore",
      "addressRegion": "Madhya Pradesh",
      "postalCode": "452001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 22.7196,
      "longitude": 75.8577
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "18:30"
      }
    ],
    "areaServed": [
      "Indore",
      "Vijay Nagar",
      "Palasia",
      "Bhawarkua",
      "Super Corridor",
      "Pithampur",
      "Madhya Pradesh",
      "India"
    ],
    "sameAs": [
      "https://www.linkedin.com/company/kodetritechnologies",
      "https://www.instagram.com/kodetritechnologies",
      "https://www.facebook.com/people/Kodetri-Technologies/61585226414937/"
    ]
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <CommonBanner
        title="Contact Kodetri Technologies"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Have a question or a project in mind? Reach out to Kodetri Technologies, Indore's premier IT solutions provider. Whether you need a blazing-fast static website, a custom web application, or a cutting-edge mobile app, our expert team is here to turn your vision into reality. We offer free initial consultations and tailor solutions for startups and enterprises alike. Contact us today via phone, email, or the form below, and let's start building your next digital masterpiece."
      />
      <ContactUs />
    </div>
  );
}
