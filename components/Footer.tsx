import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";


const Footer = () => {
  return (
    <footer className=" footer bg-[#033a69] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
               
            <p className="text-white  leading-relaxed">
Kodetri Technologies is a professional Indian IT services company founded in 2025, providing innovative and reliable digital solutions for startups, SMEs, and enterprises.             </p>
            <div className="flex items-center mt-3 space-x-5">
              <a
                href="https://www.linkedin.com/public-profile"
                className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#31b8c6] hover:text-slate-900 transition-all duration-300"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/kodetritechnologies"
                className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#31b8c6] hover:text-slate-900 transition-all duration-300"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/about"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  Services
                </a>
              </li>
                <li>
                <a
                  href="/news"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  News
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  Contact
                </a>
              </li>
            
              <li>
                <a
                  href="/blog"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  Blogs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Policies</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/terms-&-condition"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/refund-&-return-policy"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  Refund Policy
                </a>
              </li>
              <li>
                <a
                  href="/faqs"
                  className="text-white hover:text-[#0d6efd] transition duration-200"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">
              Contact Us
            </h3>

          <div className="mt-5 space-y-3 text-sm text-white">
  {/* Address */}
  <p className="flex items-center gap-3">
    <FiMapPin className="text-lg text-[#b0e0e9]" />
    <span>
     Indore, Madhya Pradesh (Remote Office)
    </span>
  </p>

  {/* Email */}
  <a
    href="mailto:kodetritechnologies@gmail.com"
    className="flex items-center gap-3 hover:text-blue-300 transition"
  >
    <FiMail className="text-lg text-[#b0e0e9]" />
    <span>
      kodetritechnologies@gmail.com
    </span>
  </a>

  {/* Phone */}
  <a
    href="tel:+918817854361"
    className="flex items-center gap-3 hover:text-blue-300 transition"
  >
<FiPhone className="text-lg text-[#b0e0e9]" />
    <span>
       +91 8817854361
    </span>
  </a>
</div>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8">
          <p className="text-center text-white text-sm">
            © {new Date().getFullYear()} Kodetri Technologies • All Rights
            Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
