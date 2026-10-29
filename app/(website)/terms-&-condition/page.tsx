import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Kodetri Technologies",
  description: "Review the terms and conditions governing the use of Kodetri Technologies website, digital services, and software solutions.",
  alternates: {
    canonical: "/terms-&-condition",
  },
};
import CommonBanner from "@/components/about-us/CommonBanner";
import React from "react";

const TermsAndConditions = () => {
  return (
    <>
      <CommonBanner
        title="Terms & Condition "
        imageUrl="/img/banner.webp"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-12">


          <p className="text-gray-600 mb-8">
            Welcome to <span className="font-bold text-gray-900">Kodetri Technology</span>.
            By accessing or using our website and services, you agree to comply with and be bound
            by the following terms and conditions. Please read them carefully before using our
            platform.
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Use of Website
              </h2>
              <p className="text-gray-600">
                The content provided on this website is for general informational purposes only.
                You agree to use the website in a lawful manner and not engage in any activity that
                may harm, disrupt, or misuse our services or systems.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Services
              </h2>
              <p className="text-gray-600">
                Kodetri Technology offers services including website development, mobile application
                development, and custom software solutions. The scope, timelines, and deliverables
                of services are defined through mutual agreement with clients.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Intellectual Property
              </h2>
              <p className="text-gray-600">
                All content, designs, logos, text, graphics, and code displayed on this website are
                the intellectual property of Kodetri Technology unless otherwise stated. Unauthorized
                use, reproduction, or distribution is strictly prohibited.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Client Responsibilities
              </h2>
              <p className="text-gray-600">
                Clients are responsible for providing accurate information, required materials,
                and timely feedback necessary for the successful completion of projects.
                Kodetri Technology shall not be liable for delays caused by incomplete or incorrect
                client inputs.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Payments and Billing
              </h2>
              <p className="text-gray-600">
                Payment terms, pricing, and billing details will be clearly communicated and agreed
                upon before the commencement of any project. Failure to complete payments may result
                in service suspension or termination.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Limitation of Liability
              </h2>
              <p className="text-gray-600">
                Kodetri Technology shall not be liable for any indirect, incidental, or consequential
                damages arising from the use of our website or services. All services are provided
                on an “as-is” basis unless otherwise agreed in writing.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Termination
              </h2>
              <p className="text-gray-600">
                We reserve the right to suspend or terminate access to our website or services if
                these terms are violated or if unlawful activities are detected.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Third-Party Links
              </h2>
              <p className="text-gray-600">
                Our website may contain links to third-party websites. Kodetri Technology is not
                responsible for the content, privacy practices, or policies of external sites.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Changes to Terms
              </h2>
              <p className="text-gray-600">
                Kodetri Technology may update these Terms and Conditions at any time without prior
                notice. Continued use of the website signifies acceptance of updated terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Governing Law
              </h2>
              <p className="text-gray-600">
                These terms shall be governed by and interpreted in accordance with the laws
                applicable in India.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Contact Details
              </h2>
              <p className="text-gray-600">
                For any questions regarding these Terms and Conditions, please contact us using
                the information below:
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

export default TermsAndConditions;
