"use client";
import BasicProvider from "@/utils/BasicProvider";
import Script from "next/script";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiSend,
} from "react-icons/fi";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaPinterestP,
} from "react-icons/fa6";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LfaywouAAAAAPveryLb0Ql2CzwEw28kUtSjeTpa";

const ContactUs = () => {
  const contactInfo = [
    {
      icon: <FiMapPin size={24} />,
      title: "Our Location",
      content: "Indore, Madhya Pradesh, India\n(Remote Operations Office)",
      delay: 100,
    },
    {
      icon: <FiMail size={24} />,
      title: "Email Experts",
      content: (
        <a href="mailto:kodetritechnologies@gmail.com" className="hover:text-[#4DB7FF] transition-colors">
          kodetritechnologies@gmail.com
        </a>
      ),
      delay: 200,
    },
    {
      icon: <FiPhone size={24} />,
      title: "Quick Contact",
      content: (
        <>
          <a href="tel:+918817854361" className="hover:text-[#4DB7FF] transition-colors">+91 88178-54361</a>
          {"\n"}Mon-Fri, 9am - 5pm
        </>
      ),
      delay: 300,
    },
    {
      icon: <FiClock size={24} />,
      title: "Working Hours",
      content: "Monday – Friday\n09:00 AM – 05:00 PM IST",
      delay: 400,
    },
  ];

  const basicProvider: any = BasicProvider();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateField = (name: string, value: string) => {
    let errorMsg = "";
    if (name === "name") {
      if (!value.trim()) errorMsg = "Name is required";
      else if (value.trim().length < 3) errorMsg = "Name must be at least 3 characters";
    }
    if (name === "email") {
      if (!value.trim()) errorMsg = "Email is required";
      else if (!/^\S+@\S+\.\S+$/.test(value)) errorMsg = "Invalid email format";
    }
    if (name === "phone") {
      if (!value.trim()) {
        errorMsg = "Phone number is required";
      } else {
        const digits = value.replace(/\D/g, "");
        if (digits.length < 7 || digits.length > 15) {
          errorMsg = "Please enter a valid phone number (7-15 digits)";
        }
      }
    }
    if (name === "subject" && !value.trim()) errorMsg = "Subject is required";
    if (name === "message" && !value.trim()) errorMsg = "Message is required";
    return errorMsg;
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    if (name === "phone") {
      if (!/^[+\d\s()-]*$/.test(value)) return;
      if (value.length > 18) return;
    }

    setFormData((prev: any) => ({ ...prev, [name]: value }));
    const errorMsg = validateField(name, value);
    setErrors((prev: any) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key as keyof typeof formData]);
      if (errorMsg) newErrors[key] = errorMsg;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      let recaptchaToken = "";
      const siteKey = RECAPTCHA_SITE_KEY;
      if (typeof window !== "undefined" && (window as any).grecaptcha && siteKey) {
        try {
          recaptchaToken = await new Promise<string>((resolve) => {
            (window as any).grecaptcha.ready(() => {
              (window as any).grecaptcha
                .execute(siteKey, { action: "submit_contact" })
                .then((token: string) => resolve(token || ""))
                .catch((err: any) => {
                  console.error("reCAPTCHA execute failed:", err);
                  resolve("");
                });
            });
          });
        } catch (err) {
          console.error("reCAPTCHA runtime error:", err);
        }
      }

      const response = await basicProvider.postMethod(
        `/api/contact`,
        { ...formData, recaptchaToken }
      );
      if (response.success) {
        toast.success(response.message || "Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error(response.message || "Something went wrong.");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-white py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
        <div className="space-y-10">
          <div>
            <span className="inline-block px-4 py-1.5 bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold uppercase tracking-widest rounded-full mb-4">
              Direct Channels
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#064268] leading-tight mb-4">
              Start a Conversation with Our{" "}
              <span className="text-[#4DB7FF]">Tech Experts</span>
            </h2>
            <p className="text-gray-600 text-base leading-relaxed max-w-xl font-medium">
              Prefer direct communication? Connect with our team through email, phone, or visit our Indore headquarters. We are ready to help your business scale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactInfo.map((item, idx) => (
              <div
                key={idx}
                className="group flex flex-col p-7 bg-white rounded-3xl border border-gray-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(77,183,255,0.12)] hover:border-[#4DB7FF]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#064268] flex items-center justify-center text-[#4DB7FF] mb-5 group-hover:bg-[#4DB7FF] group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="text-[#064268] font-bold text-base mb-2 tracking-wide">
                  {item.title}
                </h4>
                <div className="text-gray-600 text-sm font-medium leading-relaxed whitespace-pre-line group-hover:text-[#064268] transition-colors mt-auto">
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <p className="text-[#064268] font-bold text-xs uppercase tracking-widest mb-4 border-l-4 border-[#4DB7FF] pl-3">
              Social Connection
            </p>
            <div className="flex flex-wrap gap-2.5">
              {[
                { Icon: FaFacebookF, href: "https://www.facebook.com/people/Kodetri-Technologies/61585226414937/?rdid=8ilhuCn8v29kFLmT&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1J6snfgjbc%2F", label: "Facebook", color: "hover:bg-[#1877F2]" },
                { Icon: FaLinkedinIn, href: "https://www.linkedin.com/company/kodetritechnologies", label: "LinkedIn", color: "hover:bg-[#0077B5]" },
                { Icon: FaInstagram, href: "https://www.instagram.com/kodetritechnologies", label: "Instagram", color: "hover:bg-[#E4405F]" },
                { Icon: FaXTwitter, href: "https://x.com/kodetri", label: "X (Twitter)", color: "hover:bg-black" },
                { Icon: FaPinterestP, href: "https://pin.it/7lldrFcTb", label: "Pinterest", color: "hover:bg-[#E60023]" },
              ].map(
                (social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`w-11 h-11 flex items-center justify-center rounded-xl bg-[#064268]/5 text-[#064268] ${social.color} hover:text-white transition-all duration-300 hover:-translate-y-0.5 shadow-xs`}
                  >
                    <social.Icon size={17} />
                  </a>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="relative">
          
          <div className="relative bg-white rounded-[40px] shadow-[0_30px_100px_rgba(6,66,104,0.1)] p-10 md:p-14 border border-gray-100 overflow-hidden">
            

            <h3 className="text-3xl font-extrabold text-[#064268] mb-8 tracking-tight">
              Request Free Consultation
            </h3>

            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-[#064268] uppercase tracking-wider ml-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-5 py-3.5 bg-gray-50/70 border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-400 ${errors.name ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-200 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                      }`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-bold text-[#064268] uppercase tracking-wider ml-1">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 88178-54361"
                    className={`w-full px-5 py-3.5 bg-gray-50/70 border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-400 ${errors.phone ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-200 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                      }`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-[#064268] uppercase tracking-wider ml-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-5 py-3.5 bg-gray-50/70 border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-400 ${errors.email ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-200 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                    }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold text-[#064268] uppercase tracking-wider ml-1">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Website Development / Software"
                  className={`w-full px-5 py-3.5 bg-gray-50/70 border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-400 ${errors.subject ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-200 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                    }`}
                />
                {errors.subject && <p className="text-red-500 text-xs mt-1 ml-1">{errors.subject}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-[#064268] uppercase tracking-wider ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project requirements..."
                  className={`w-full px-5 py-3.5 bg-gray-50/70 border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-400 resize-none ${errors.message ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-200 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                    }`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`group relative w-full py-4.5 bg-[#064268] rounded-2xl overflow-hidden shadow-xl hover:bg-[#085282] hover:shadow-[#064268]/20 transition-all duration-300 ${isLoading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
              >
                                <span className="relative z-10 text-white font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2.5">
                  {isLoading ? (
                    <>
                      Sending...
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    </>
                  ) : (
                    <>
                      Send Message
                      <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </span>
              </button>
            </form>
            {RECAPTCHA_SITE_KEY && (
              <Script
                src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
                strategy="afterInteractive"
              />
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20 px-6 lg:px-12">
        <div
          className="rounded-3xl md:rounded-[36px] overflow-hidden shadow-xl border-4 md:border-8 border-gray-100"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235526.95019136052!2d75.69868990981365!3d22.724204647147786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1769433988059!5m2!1sen!2sin"
            className="w-full h-[320px] md:h-[420px]"
            loading="lazy"
            title="Kodetri Technologies Location Map"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
