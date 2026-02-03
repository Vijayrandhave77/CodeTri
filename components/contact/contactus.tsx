import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const ContactUs = () => {
  return (
    <section className="contact-section">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left */}
        <div>
          <span className="contact-badge text-sm font-semibold uppercase tracking-wide">
            Get in Touch
          </span>

          <h2 className="contact-heading mt-3 text-4xl font-bold leading-tight">
            Contact Our IT & Software Development Experts
          </h2>

          <p className="contact-text mt-4 max-w-lg text-lg leading-relaxed">
            Get in touch with Kodetri Technologies for reliable IT services,
            custom software development, web development, and digital solutions.
            Whether you are a startup or an established business, our expert
            team is ready to help you grow with scalable technology solutions.
          </p>

          <div className="w-full h-px bg-gray-200 my-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              {
                icon: <FaMapMarkerAlt />,
                title: "Head Office",
                text: "IT Services Company",
              },
              {
                icon: <FaEnvelope />,
                title: "Email Support",
                text: "support@kodeti.com\nhello@kodeti.com",
              },
              {
                icon: <FaPhoneAlt />,
                title: "Let’s Talk",
                text: "+91 98765 43210\n+91 98765 43211",
              },
              {
                icon: <FaClock />,
                title: "Working Hours",
                text: "Monday – Friday\n09:00 AM – 05:00 PM",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="contact-icon-box w-12 h-12 flex items-center justify-center rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h4 className="contact-label text-sm font-semibold uppercase">
                    {item.title}
                  </h4>
                  <p className="contact-text text-sm whitespace-pre-line">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full h-px bg-gray-200 my-10" />

          <div>
            <p className="contact-label font-semibold mb-4">
              Connect With Us on Social Media
            </p>
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map(
                (Icon, index) => (
                  <div
                    key={index}
                    className="contact-social w-10 h-10 flex items-center justify-center rounded-full shadow-sm cursor-pointer"
                  >
                    <Icon size={14} />
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="contact-form rounded-2xl shadow-xl p-8">
          <h3 className="contact-heading text-2xl font-bold mb-6">
            Request a Free Consultation
          </h3>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input type="text" placeholder="Name" className="input-field" />
            <input type="text" placeholder="Company" className="input-field" />
            <input type="text" placeholder="Phone" className="input-field" />
            <input type="email" placeholder="Email" className="input-field" />
            <input
              type="text"
              placeholder="Subject"
              className="md:col-span-2 input-field"
            />
            <textarea
              rows={4}
              placeholder="Message"
              className="md:col-span-2 input-field resize-none"
            />

            <button
              type="submit"
              className="contact-btn md:col-span-2 mt-2 py-3 rounded-full text-white font-semibold hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map */}
      <div className="w-full h-[420px] grayscale">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235526.95019136052!2d75.69868990981365!3d22.724204647147786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1769433988059!5m2!1sen!2sin"
          className="w-full h-full border-0"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default ContactUs;
