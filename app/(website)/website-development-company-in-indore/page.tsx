import CommonBanner from "@/components/about-us/CommonBanner";
import Link from "next/link";
import { 
  Code2, 
  ShoppingBag, 
  Globe, 
  Smartphone, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  TrendingUp, 
  ShieldCheck, 
  Clock 
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Top Website Development Company in Indore | Web Design - Kodetri",
  description: "Looking for the best website development company in Indore? Kodetri Technologies builds high-converting, SEO-optimized, and responsive websites for startups and enterprises across Indore, MP. Get a free quote today!",
  keywords: [
    "Website Development Company in Indore",
    "Web Design Company in Indore",
    "Best Website Developers in Indore",
    "Web Development Agency Indore",
    "E-commerce Website Development Indore",
    "WordPress Developers Indore",
    "React Next.js Developers Indore",
    "IT Company Indore"
  ],
  alternates: {
    canonical: "/website-development-company-in-indore",
  },
  openGraph: {
    title: "Best Website Development Company in Indore | Kodetri Technologies",
    description: "Empowering Indore businesses with cutting-edge web design, custom web applications, and e-commerce solutions. Partner with Indore's leading IT team.",
    url: "https://www.kodetri.com/website-development-company-in-indore",
    type: "website",
    images: ["/sublogo.webp"],
  },
};

const indoreLocalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://www.kodetri.com/website-development-company-in-indore/#localbusiness",
  "name": "Kodetri Technologies - Website Development Company in Indore",
  "alternateName": "Kodetri Technologies Indore",
  "url": "https://www.kodetri.com/website-development-company-in-indore",
  "logo": "https://www.kodetri.com/sublogo.webp",
  "image": "https://www.kodetri.com/sublogo.webp",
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
    "AB Road",
    "Super Corridor",
    "Pithampur",
    "Madhya Pradesh",
    "India"
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Website Development in Indore",
        "description": "Custom, responsive, and SEO-friendly website development for businesses in Indore."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "E-Commerce Website Development Indore",
        "description": "Online storefronts with secure payment gateway integration and inventory management."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Web Application Development",
        "description": "Scalable web apps built with modern React, Next.js, and Node.js technologies."
      }
    }
  ]
};

const indoreFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does website development cost in Indore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "At Kodetri Technologies in Indore, a professional static business website starts from ₹14,999. Custom dynamic web applications and corporate portals range between ₹29,999 to ₹60,000, while full-scale e-commerce stores range from ₹45,000 to ₹1,20,000 depending on custom feature requirements."
      }
    },
    {
      "@type": "Question",
      "name": "Why choose Kodetri Technologies for web development in Indore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Kodetri Technologies is a premier IT agency based in Indore, MP. We build ultra-fast, modern websites using Next.js, React, and Tailwind CSS. We offer built-in technical SEO, local consultation meetings, responsive mobile design, and 100% source code ownership with ongoing maintenance."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to design and launch a website in Indore?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Standard business websites are typically delivered within 7 to 14 business days. Advanced e-commerce stores and complex web applications require 3 to 6 weeks, structured across UI/UX design, engineering, QA testing, and live deployment."
      }
    },
    {
      "@type": "Question",
      "name": "Can we meet in person in Indore to discuss our project?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Our team is located right here in Indore. We are available for in-person project discovery sessions across Vijay Nagar, Palasia, AB Road, Super Corridor, or via Google Meet."
      }
    }
  ]
};

export default function IndoreWebDevelopmentPage() {
  const localAreas = [
    "Vijay Nagar", "Palasia", "Bhawarkua", "AB Road", "Super Corridor",
    "Pithampur SEZ", "Sapna Sangeeta", "Geeta Bhawan", "Scheme 54", 
    "Scheme 78", "Rau", "Chandan Nagar", "Annapurna", "MG Road"
  ];

  const localServices = [
    {
      icon: <Globe className="w-8 h-8 text-[#4DB7FF]" />,
      title: "Corporate Website Development",
      description: "Custom-crafted, professional business websites designed to build credibility, capture qualified leads, and rank on Google for Indore companies."
    },
    {
      icon: <ShoppingBag className="w-8 h-8 text-[#4DB7FF]" />,
      title: "E-Commerce Web Design",
      description: "Scalable online stores with automated inventory, Razorpay/UPI gateway integration, and high-conversion mobile checkout funnels."
    },
    {
      icon: <Code2 className="w-8 h-8 text-[#4DB7FF]" />,
      title: "Next.js & React Web Apps",
      description: "Blazing-fast modern web applications engineered with Next.js 16 and Node.js for Indore startups requiring enterprise scale and speed."
    },
    {
      icon: <Layers className="w-8 h-8 text-[#4DB7FF]" />,
      title: "Custom WordPress Development",
      description: "Tailor-made WordPress themes, ACF custom fields, and plugin development with zero bloat and 90+ Google PageSpeed scores."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-[#4DB7FF]" />,
      title: "Mobile-First UI/UX Design",
      description: "Intuitive user interfaces and user journey mapping crafted in Figma, tailored to turn local Indore website visitors into paying clients."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[#4DB7FF]" />,
      title: "Local SEO & Performance Tuning",
      description: "Complete on-page SEO, Google Business Profile schema, and Core Web Vitals optimization to help you outrank local competitors in Indore."
    }
  ];

  const pricingPackages = [
    {
      name: "Starter Business",
      price: "₹14,999",
      ideal: "Ideal for small businesses and consultants in Indore",
      features: [
        "Up to 5 Custom Responsive Pages",
        "Mobile & Tablet Friendly",
        "Free SSL & Basic SEO Setup",
        "Contact & WhatsApp Integration",
        "Google Maps Embed",
        "1 Year Technical Support"
      ]
    },
    {
      name: "Corporate Pro",
      price: "₹29,999",
      popular: true,
      ideal: "Best for growing companies & established Indore brands",
      features: [
        "Up to 12 Modern Custom Pages",
        "Built with React / Next.js or WordPress",
        "Advanced Local SEO Schema (Indore)",
        "Blog & News Publishing CMS",
        "Lead Capture Forms with Email Alerts",
        "Ultra-Fast Edge CDN Speed (< 1.5s LCP)",
        "Dedicated Project Manager"
      ]
    },
    {
      name: "Custom E-Commerce / App",
      price: "₹49,999+",
      ideal: "For retail brands & high-growth tech startups",
      features: [
        "Unlimited Product Catalog / Custom Schema",
        "UPI, Credit Card, Netbanking Gateway",
        "Automated Order & Invoice Management",
        "Customer Login & Order Tracking",
        "Dynamic Product Filters & Search",
        "High-Concurrency Performance Testing",
        "Priority Support & SLA"
      ]
    }
  ];

  return (
    <div className="bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(indoreLocalBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(indoreFaqSchema) }}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-b from-[#064268] via-[#083857] to-[#064268] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#4DB7FF_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#4DB7FF]/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#4DB7FF] text-xs sm:text-sm font-bold tracking-wide uppercase mb-6">
            <MapPin size={16} />
            <span>Indore's Premier Web Development Agency</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] max-w-4xl mx-auto">
            #1 Website Development Company in{" "}
            <span className="bg-gradient-to-r from-[#4DB7FF] to-sky-300 bg-clip-text text-transparent">
              Indore
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-normal">
            We build high-speed, SEO-engineered, and lead-generating websites tailored for Indore startups, businesses, and manufacturing leaders across Central India.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl font-bold text-[#064268] bg-[#4DB7FF] hover:bg-white transition-all shadow-xl hover:shadow-[#4DB7FF]/20 hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Get Free Quote in Indore</span>
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+918817854361"
              className="px-8 py-4 rounded-xl font-bold text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Phone size={18} />
              <span>+91 88178-54361</span>
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto border-t border-white/10 pt-8 text-left">
            <div>
              <p className="text-2xl font-black text-[#4DB7FF]">150+</p>
              <p className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Websites Delivered</p>
            </div>
            <div>
              <p className="text-2xl font-black text-[#4DB7FF]">&lt; 1.5s</p>
              <p className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Average Page Load</p>
            </div>
            <div>
              <p className="text-2xl font-black text-[#4DB7FF]">100%</p>
              <p className="text-xs text-slate-300 uppercase tracking-wider font-semibold">SEO & Mobile Ready</p>
            </div>
            <div>
              <p className="text-2xl font-black text-[#4DB7FF]">Indore</p>
              <p className="text-xs text-slate-300 uppercase tracking-wider font-semibold">Local Headquartered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services for Indore Businesses */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064268] bg-sky-100 px-3 py-1 rounded-full">
              Full-Suite Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#064268] mt-4 tracking-tight">
              Website & Software Solutions Tailored for Indore
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              From corporate web design to enterprise SaaS and mobile apps, our Indore-based engineering team handles your entire digital lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {localServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-[#4DB7FF]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#064268]/5 flex items-center justify-center mb-6 group-hover:bg-[#064268] group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#064268] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Indore Businesses Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#064268] bg-sky-100 px-3 py-1 rounded-full">
              Why Kodetri in Indore
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#064268] mt-4 leading-tight">
              Why Businesses in Indore Trust Kodetri Technologies
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed">
              Unlike generic freelance web designers or overpriced metro agencies, Kodetri delivers enterprise-grade software engineering right here in Indore with full accountability and local accessibility.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#4DB7FF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#064268]">Local In-Person Consultation</h4>
                  <p className="text-sm text-slate-600">Meet our engineers face-to-face in Vijay Nagar, Palasia, or anywhere in Indore to map your requirements.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#4DB7FF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#064268]">Built-In Local SEO Architecture</h4>
                  <p className="text-sm text-slate-600">Every website we launch features clean semantic HTML, schema markups, and local meta optimization so your business ranks on Google in Indore.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#4DB7FF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#064268]">Modern Clean Architecture</h4>
                  <p className="text-sm text-slate-600">We utilize React, Next.js, and Node.js for lightning-fast speeds that satisfy Google Core Web Vitals.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#4DB7FF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#064268]">100% Code Ownership & Ongoing Support</h4>
                  <p className="text-sm text-slate-600">No vendor lock-in. You own the complete source code, domains, and assets with dedicated post-launch maintenance.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#064268] to-[#0b2538] text-white p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#4DB7FF]/15 rounded-full blur-2xl"></div>
            <h3 className="text-2xl font-black mb-4">Areas We Serve Across Indore</h3>
            <p className="text-slate-300 text-sm mb-6">
              Our website design and custom software services cover all prime commercial and industrial hubs in Indore and surrounding regions:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {localAreas.map((area, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#4DB7FF] hover:text-[#064268] transition-colors text-xs font-semibold cursor-default border border-white/10"
                >
                  📍 {area}
                </span>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-slate-400 font-bold tracking-wider">Office Location</p>
                <p className="font-bold text-white text-sm">Indore, Madhya Pradesh 452001</p>
              </div>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-[#4DB7FF] text-[#064268] font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors"
              >
                Book Meeting
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Guide in INR */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064268] bg-sky-100 px-3 py-1 rounded-full">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#064268] mt-4 tracking-tight">
              Website Development Packages in Indore
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Clear, competitive pricing tailored for startups and established enterprises in Madhya Pradesh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPackages.map((pkg, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 shadow-md ${
                  pkg.popular 
                    ? "border-[#4DB7FF] shadow-2xl relative scale-105 z-10 ring-2 ring-[#4DB7FF]/20" 
                    : "border-slate-200 hover:shadow-xl"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#064268] text-[#4DB7FF] text-xs font-extrabold uppercase tracking-widest py-1 px-4 rounded-full border border-[#4DB7FF]/30">
                    Most Popular in Indore
                  </span>
                )}

                <div>
                  <h3 className="text-2xl font-bold text-[#064268]">{pkg.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 mb-4">{pkg.ideal}</p>
                  <p className="text-4xl font-black text-[#064268] mb-6">
                    {pkg.price}
                    <span className="text-xs text-slate-400 font-normal"> / one-time</span>
                  </p>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 size={16} className="text-[#4DB7FF] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`w-full py-3.5 rounded-xl font-bold text-center text-sm transition-all ${
                    pkg.popular
                      ? "bg-[#064268] text-white hover:bg-[#094d78]"
                      : "bg-slate-100 text-[#064268] hover:bg-[#4DB7FF] hover:text-[#064268]"
                  }`}
                >
                  Choose {pkg.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#064268] bg-sky-100 px-3 py-1 rounded-full">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#064268] mt-4">
              Questions About Web Development in Indore
            </h2>
          </div>

          <div className="space-y-6">
            {indoreFaqSchema.mainEntity.map((item, idx) => (
              <div key={idx} className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold text-[#064268] mb-2">
                  {item.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.acceptedAnswer.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Final CTA */}
      <section className="py-16 bg-[#064268] text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            Ready to Build a High-Ranking Website in Indore?
          </h2>
          <p className="text-slate-200 text-base mb-8 max-w-xl mx-auto">
            Contact Kodetri Technologies today for a free project consultation and website quotation in Indore.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl font-bold bg-[#4DB7FF] text-[#064268] hover:bg-white transition-all shadow-xl"
            >
              Get Free Consultation
            </Link>
            <a
              href="https://wa.me/918817854361"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl font-bold bg-[#25D366] text-white hover:bg-[#128C7E] transition-all flex items-center gap-2"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

