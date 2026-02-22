"use client"
import CommonBanner from "@/components/about-us/CommonBanner";
import { useState } from "react";

export default function FAQPageSection() {
  const [activeFAQ, setActiveFAQ] = useState(null);

const faqData = [
  {
    question: "What services does your IT company provide?",
    answer:
      "We provide web development, mobile app development, UI/UX design, custom software development, e-commerce solutions, and website maintenance services.",
  },
  {
    question: "Which technologies do you specialize in?",
    answer:
      "We specialize in modern technologies including React.js, Next.js, Node.js, Express.js, MongoDB, WordPress, and cloud-based solutions.",
  },
  {
    question: "Do you develop custom websites?",
    answer:
      "Yes, we design and develop fully customized websites tailored to your business goals, branding, and target audience.",
  },
  {
    question: "Do you build e-commerce websites?",
    answer:
      "Yes, we build secure and scalable e-commerce websites with payment gateway integration, product management, and user-friendly admin panels.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We can redesign your existing website to improve performance, UI/UX, responsiveness, and SEO optimization.",
  },
  {
    question: "Do you provide SEO-friendly websites?",
    answer:
      "Yes, all our websites follow SEO best practices including optimized structure, fast loading speed, mobile responsiveness, and clean code.",
  },
  {
    question: "How long does it take to develop a website?",
    answer:
      "The timeline depends on the project complexity. A basic website may take 1–2 weeks, while complex or custom platforms may take 4–8 weeks or more.",
  },
  {
    question: "Do you offer website maintenance and support?",
    answer:
      "Yes, we provide ongoing maintenance, security updates, bug fixes, and performance optimization services.",
  },
  {
    question: "Will my website be mobile responsive?",
    answer:
      "Yes, every website we develop is fully responsive and optimized for mobile, tablet, and desktop devices.",
  },
  {
    question: "Do you provide hosting and domain services?",
    answer:
      "Yes, we assist with domain registration, hosting setup, and server configuration to ensure smooth website deployment.",
  },
  {
    question: "Can you develop mobile applications?",
    answer:
      "Yes, we develop high-performance mobile applications for Android and iOS platforms using modern frameworks.",
  },
  {
    question: "How much does a website development project cost?",
    answer:
      "The cost depends on features, design complexity, and project scope. Contact us for a customized quotation based on your requirements.",
  },
  {
    question: "Do you sign NDA for projects?",
    answer:
      "Yes, we respect client confidentiality and are happy to sign a Non-Disclosure Agreement (NDA) before starting the project.",
  },
  {
    question: "How can I start a project with your company?",
    answer:
      "You can contact us through our website’s contact form, email, or phone. Our team will schedule a consultation to understand your requirements.",
  },
];

  const handleFAQToggle = (index:any) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <>
    <CommonBanner 
        title="Faq's" 
        imageUrl="/img/banner.jpeg" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
    <section className="faq-page-section">
      <div className="faq-page-container">
        <div className="faq-page-header">
          <span className="faq-page-badge">
            KODETRI TECHNOLOGIES
          </span>
          <h2 className="faq-page-title">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="faq-page-list">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`faq-page-item ${
                activeFAQ === index ? "faq-page-item-active" : ""
              }`}
            >
              <div
                className="faq-page-question-row"
                onClick={() => handleFAQToggle(index)}
              >
                <p className="faq-page-question-text">
                  {item.question}
                </p>
                <span className="faq-page-toggle-icon">
                  {activeFAQ === index ? "-" : "+"}
                </span>
              </div>

              {activeFAQ === index && (
                <div className="faq-page-answer">
                  <p className="faq-page-answer-text">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}