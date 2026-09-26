"use client";
import BasicProvider from "@/utils/BasicProvider";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiSend,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiInstagram,
} from "react-icons/fi";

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
      if (!value.trim()) errorMsg = "Phone number is required";
      else if (!/^\d{10}$/.test(value)) errorMsg = "Phone number must be exactly 10 digits";
    }
    if (name === "subject" && !value.trim()) errorMsg = "Subject is required";
    if (name === "message" && !value.trim()) errorMsg = "Message is required";
    return errorMsg;
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    if (name === "phone") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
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
      const response = await basicProvider.postMethod(
        `/api/contact`, formData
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
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div data-aos="fade-right">
            <span className="inline-block px-4 py-1.5 bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold uppercase tracking-widest rounded-full mb-6 italic">
              Connect with Excellence
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#064268] leading-tight mb-8">
              Start a Conversation with Our{" "}
              <span className="text-[#4DB7FF]">Tech Experts</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-xl font-medium">
              Ready to transform your vision into a digital masterpiece? Reach
              out to Kodetri Technologies today. Whether it's a complex
              enterprise solution or a startup MVP, we have the expertise to
              make it happen.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {contactInfo.map((item, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={item.delay}
                className="group flex flex-col p-8 bg-white rounded-3xl border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(77,183,255,0.12)] transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#064268] flex items-center justify-center text-[#4DB7FF] mb-6 group-hover:bg-[#4DB7FF] group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                  {item.icon}
                </div>
                <h4 className="text-[#064268] font-bold text-lg mb-3 tracking-wide">
                  {item.title}
                </h4>
                <div className="text-gray-500 text-sm font-semibold leading-relaxed whitespace-pre-line group-hover:text-[#064268] transition-colors line-clamp-2 mt-auto">
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          <div data-aos="fade-right" data-aos-delay="500" className="pt-8">
            <p className="text-[#064268] font-bold text-sm uppercase tracking-widest mb-6 border-l-4 border-[#4DB7FF] pl-4">
              Social Connection
            </p>
            <div className="flex gap-4">
              {[
                { Icon: FiFacebook, href: "https://www.facebook.com/people/Kodetri-Technologies/61585226414937/?rdid=8ilhuCn8v29kFLmT&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1J6snfgjbc%2F", label: "Facebook" },
                { Icon: FiLinkedin, href: "https://www.linkedin.com/company/kodetritechnologies", label: "LinkedIn" },
                { Icon: FiInstagram, href: "https://www.instagram.com/kodetritechnologies", label: "Instagram" },
              ].map(
                (social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target={social.href !== "#" ? "_blank" : undefined}
                    rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#064268]/5 text-[#064268] hover:bg-[#4DB7FF] hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm"
                  >
                    <social.Icon size={20} />
                  </a>
                ),
              )}
            </div>
          </div>
        </div>

        <div data-aos="zoom-in" className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#064268] to-[#4DB7FF] rounded-[40px] transform rotate-3 scale-105 opacity-5 blur-2xl"></div>
          <div className="relative bg-white rounded-[40px] shadow-[0_30px_100px_rgba(6,66,104,0.1)] p-10 md:p-14 border border-gray-100 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4DB7FF]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <h3 className="text-3xl font-extrabold text-[#064268] mb-8 tracking-tight">
              Request Free Consultation
            </h3>

            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-gray-50/50 border rounded-2xl focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-300 ${errors.name ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-100 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                      }`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    className={`w-full px-6 py-4 bg-gray-50/50 border rounded-2xl focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-300 ${errors.phone ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-100 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                      }`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-6 py-4 bg-gray-50/50 border rounded-2xl focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-300 ${errors.email ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-100 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                    }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="I want to build a website"
                  className={`w-full px-6 py-4 bg-gray-50/50 border rounded-2xl focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-300 ${errors.subject ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-100 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                    }`}
                />
                {errors.subject && <p className="text-red-500 text-xs mt-1 ml-1">{errors.subject}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  className={`w-full px-6 py-4 bg-gray-50/50 border rounded-2xl focus:outline-none focus:ring-2 transition-all font-medium text-[#064268] placeholder:text-gray-300 resize-none ${errors.message ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "border-gray-100 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF]"
                    }`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`group relative w-full py-5 bg-[#064268] rounded-2xl overflow-hidden shadow-xl hover:shadow-[#064268]/20 transition-all duration-500 ${isLoading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#064268] via-[#4DB7FF] to-[#064268] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="relative z-10 text-white font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3">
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
                      <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-24 px-6 lg:px-12">
        <div
          data-aos="fade-up"
          className="rounded-[40px] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-8 border-white"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235526.95019136052!2d75.69868990981365!3d22.724204647147786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1769433988059!5m2!1sen!2sin"
            className="w-full h-[500px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
