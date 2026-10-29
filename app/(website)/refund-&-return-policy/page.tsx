import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Return Policy | Kodetri Technologies",
  description: "Learn about Kodetri Technologies refund and return policy for custom web, mobile, and software development services.",
  alternates: {
    canonical: "/refund-&-return-policy",
  },
};
import CommonBanner from "@/components/about-us/CommonBanner";
import React from "react";

const RefundPolicy = () => {
  return (
    <>
      <CommonBanner
        title="Refund Policy "
        imageUrl="/img/banner.webp"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Refund Policy
          </h2>

          <p className="text-gray-600 mb-8">
            At <span className="font-bold text-gray-900">Kodetri Technology</span>,
            we aim to maintain transparency and fairness in all our business practices.
            This Refund Policy explains the circumstances under which refunds may be
            requested and processed.
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Nature of Services
              </h2>
              <p className="text-gray-600">
                Kodetri Technology provides customized digital services including website
                development, mobile application development, and custom software solutions.
                Due to the personalized nature of our services, refunds are evaluated on
                a case-by-case basis.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Eligibility for Refund
              </h2>
              <p className="text-gray-600">
                Refund requests may be considered if the project has not been initiated,
                or if services delivered significantly differ from the agreed project
                scope. Any request must be submitted with valid reasons and supporting
                details.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Non-Refundable Cases
              </h2>
              <p className="text-gray-600">
                Refunds will not be applicable once the project has commenced, milestones
                have been approved, or deliverables have been shared. Payments made for
                consultation, planning, or completed work are non-refundable.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Refund Review Process
              </h2>
              <p className="text-gray-600">
                All refund requests are carefully reviewed by our team. We may request
                additional information to assess the request fairly before making a
                final decision.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Refund Method
              </h2>
              <p className="text-gray-600">
                Approved refunds will be processed using the original payment method
                wherever possible. Processing time may vary depending on payment
                providers and financial institutions.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Policy Updates
              </h2>
              <p className="text-gray-600">
                Kodetri Technology reserves the right to update or modify this Refund
                Policy at any time. Changes will be reflected on this page for
                transparency.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Contact Information
              </h2>
              <p className="text-gray-600">
                If you have any questions or wish to raise a refund request, please
                contact us using the details below:
              </p>

              <div className="mt-3 text-gray-900 font-medium space-y-1">
                <p>📧 Email: kodetritechnologies@gmail.com</p>
                <p>📞 Phone: +91 88178-54361</p>
              </div>
            </div>
          </div>


        </div>
      </section>
    </>
  );
};

export default RefundPolicy;
