import React from "react";
import Image from "next/image";

const ProjectSubmissionForm = () => {
  return (
    <section className="bg-sky-100 py-20 px-4 min-h-screen flex items-center justify-center">
      {/* WHITE MAIN CONTAINER */}
      <div className="max-w-6xl w-full bg-white shadow-2xl flex flex-col lg:flex-row overflow-hidden">

        {/* LEFT CONTACT CARD (Dark Side) */}
        <div className="lg:w-[50%] bg-[#0B1C3D] p-10 lg:p-16 relative overflow-hidden flex flex-col justify-center">

          {/* Decorative Blue Shape in Top-Left */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-blue-600 rounded-br-[80px] opacity-90 -translate-x-4 -translate-y-4">
            {/* Small circles inside the shape like the image */}
            <div className="absolute top-8 left-8 border border-white/30 rounded-full w-8 h-8"></div>
            <div className="absolute top-4 left-16 border border-white/30 w-6 h-6 rotate-45"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8">
              Discuss Your Project
            </h2>

            <form className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-sm mb-1 ml-4">Name</label>
                  <input
                    type="text"
                    className="w-full h-12 rounded-full px-6 text-sm text-slate-900 outline-none bg-white"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-white text-sm mb-1 ml-4">Email</label>
                  <input
                    type="email"
                    className="w-full h-12 rounded-full px-6 text-sm text-slate-900 outline-none bg-white"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-sm mb-1 ml-4">Company Name</label>
                  <input
                    type="text"
                    className="w-full h-12 rounded-full px-6 text-sm text-slate-900 outline-none bg-white"
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label className="block text-white text-sm mb-1 ml-4">Project Type</label>
                  <select
                    className="w-full h-12 rounded-full px-6 text-sm text-slate-900 outline-none bg-white appearance-none"
                  >
                    <option value="">Select Project Type</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile App</option>
                    <option value="uiux">UI/UX Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white text-sm mb-1 ml-4">Estimated Budget</label>
                <select
                  className="w-full h-12 rounded-full px-6 text-sm text-slate-900 outline-none bg-white appearance-none"
                >
                  <option value="">Select Budget Range</option>
                  <option value="less-5k">Less than $5k</option>
                  <option value="5k-10k">$5k - $10k</option>
                  <option value="10k-25k">$10k - $25k</option>
                  <option value="25k+">$25k+</option>
                </select>
              </div>

              <div>
                <label className="block text-white text-sm mb-1 ml-4">Project Details</label>
                <textarea
                  rows={3}
                  className="w-full rounded-2xl px-6 py-4 text-sm text-slate-900 outline-none resize-none bg-white"
                  placeholder="Tell us a little about your requirements..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-red-500 hover:bg-red-600 transition text-white text-sm font-semibold px-10 py-3 rounded-full shadow-lg"
                >
                  Submit Project
                </button>
              </div>
            </form>
          </div>

          {/* Bottom decorative shapes */}
          <div className="absolute bottom-10 right-10 flex gap-2 opacity-20">
            <div className="w-4 h-4 border-2 border-yellow-400"></div>
            <div className="w-4 h-4 border-2 border-white rounded-full"></div>
          </div>
        </div>

        {/* RIGHT ILLUSTRATION (White Side) */}
        <div className="lg:w-[50%] flex justify-center items-center p-8 lg:p-12 relative bg-white">
          <Image
            src="/img/contact-image.webp"
            alt="Contact Illustration"
            width={600}
            height={600}
            className="max-w-full h-auto object-contain z-10"
          />

          {/* Background decorative pattern for the illustration side */}
          <div className="absolute bottom-0 right-0 w-full h-1/3 bg-blue-50/50 rounded-tl-full -z-0"></div>
        </div>

      </div>
    </section>
  );
};

export default ProjectSubmissionForm;
