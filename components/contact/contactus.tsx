"use client";
import React from "react";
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
      text: "Indore, Madhya Pradesh, India\n(Remote Operations Office)",
      delay: 100,
    },
    {
      icon: <FiMail size={24} />,
      title: "Email Experts",
      text: "kodetritechnologies@gmail.com\nsupport@kodetri.com",
      delay: 200,
    },
    {
      icon: <FiPhone size={24} />,
      title: "Quick Contact",
      text: "+91 88178-54361\nMon-Fri, 9am - 6pm",
      delay: 300,
    },
    {
      icon: <FiClock size={24} />,
      title: "Working Hours",
      text: "Monday – Friday\n09:00 AM – 06:00 PM IST",
      delay: 400,
    },
  ];

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* Left Side: Contact Info */}
        <div className="space-y-12">
          <div data-aos="fade-right">
            <span className="inline-block px-4 py-1.5 bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold uppercase tracking-widest rounded-full mb-6 italic">
              Connect with Excellence
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#064268] leading-tight mb-8">
              Start a Conversation with Our <span className="text-[#4DB7FF]">Tech Experts</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-xl font-medium">
              Ready to transform your vision into a digital masterpiece? Reach out to Kodetri Technologies today. Whether it's a complex enterprise solution or a startup MVP, we have the expertise to make it happen.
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
                <h4 className="text-[#064268] font-bold text-lg mb-3 tracking-wide">{item.title}</h4>
                <p className="text-gray-500 text-sm font-semibold leading-relaxed whitespace-pre-line group-hover:text-[#064268] transition-colors line-clamp-2">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div data-aos="fade-right" data-aos-delay="500" className="pt-8">
            <p className="text-[#064268] font-bold text-sm uppercase tracking-widest mb-6 border-l-4 border-[#4DB7FF] pl-4">
              Social Connection
            </p>
            <div className="flex gap-4">
              {[FiFacebook, FiTwitter, FiLinkedin, FiInstagram].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#064268]/5 text-[#064268] hover:bg-[#4DB7FF] hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div data-aos="zoom-in" className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#064268] to-[#4DB7FF] rounded-[40px] transform rotate-3 scale-105 opacity-5 blur-2xl"></div>
          <div className="relative bg-white rounded-[40px] shadow-[0_30px_100px_rgba(6,66,104,0.1)] p-10 md:p-14 border border-gray-100 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4DB7FF]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <h3 className="text-3xl font-extrabold text-[#064268] mb-8 tracking-tight">
              Request Free Consultation
            </h3>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">Your Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF] transition-all font-medium text-[#064268] placeholder:text-gray-300" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">Phone Number</label>
                  <input type="text" placeholder="+91 00000 00000" className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF] transition-all font-medium text-[#064268] placeholder:text-gray-300" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF] transition-all font-medium text-[#064268] placeholder:text-gray-300" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">Subject</label>
                <input type="text" placeholder="I want to build a website" className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF] transition-all font-medium text-[#064268] placeholder:text-gray-300" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#064268] uppercase tracking-widest ml-1">Message</label>
                <textarea rows={4} placeholder="Tell us about your project..." className="w-full px-6 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/20 focus:border-[#4DB7FF] transition-all font-medium text-[#064268] placeholder:text-gray-300 resize-none" />
              </div>

              <button
                type="submit"
                className="group relative w-full py-5 bg-[#064268] rounded-2xl overflow-hidden shadow-xl hover:shadow-[#064268]/20 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#064268] via-[#4DB7FF] to-[#064268] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="relative z-10 text-white font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3">
                  Send Message
                  <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-24 px-6 lg:px-12">
        <div data-aos="fade-up" className="rounded-[40px] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-8 border-white">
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
