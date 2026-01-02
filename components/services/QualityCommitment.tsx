import { CheckCircle } from "lucide-react";

const commitments = [
  "A dedicated team of skilled web designers focused on building modern static websites.",
  "Cost-effective pricing plans tailored for startups and growing businesses.",
  "Clean, elegant, and user-friendly website designs that create a strong first impression.",
  "Implementation of the latest web technologies to stay aligned with current market trends.",
  "High-performance websites with fast loading speed and optimized visuals.",
  "Responsive layouts that work seamlessly across all devices and screen sizes.",
  "Designs developed following modern web standards and best practices.",
  "Clear communication and a friendly team for smooth project collaboration.",
  "Timely project delivery with attention to quality and detail.",
  "Ongoing maintenance and support to ensure long-term website reliability."
];


export default function QualityCommitment() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        
        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-4xl font-bold text-slate-900">
            Our Commitment to Quality & Excellence
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            We build high-quality static websites that are fast, secure, and
            tailored to grow your business.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start gap-4">
                <CheckCircle className="text-blue-600 w-6 h-6 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  {item}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
