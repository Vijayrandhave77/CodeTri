import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Kodetri Technologies",
  description: "Read our privacy policy to understand how Kodetri Technologies collects, uses, and safeguards your personal data.",
  alternates: {
    canonical: "/privacy-policy",
  },
};
import CommonBanner from "@/components/about-us/CommonBanner";
import React from "react";

const PrivacyPolicy = () => {
  return (
    <>
      <CommonBanner
        title="Privacy Policy"
        imageUrl="/img/banner.webp"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h2>

          <p className="text-gray-600 mb-8">
            At <span className="font-bold text-gray-900">Kodetri Technology</span>,
            we value your privacy and are committed to protecting your personal information.
            This Privacy Policy explains how we collect, use, and safeguard your data when you
            interact with our website and services.
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Information We Collect
              </h2>
              <p className="text-gray-600">
                We may collect personal information such as your name, email address, phone number,
                and project-related details when you contact us, submit an inquiry, or request our
                services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                How We Use Your Information
              </h2>
              <p className="text-gray-600">
                The information we collect is used to communicate with you, understand your
                requirements, deliver our services, and improve the overall user experience.
                We do not sell or share your personal information with unauthorized third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Data Security
              </h2>
              <p className="text-gray-600">
                We follow appropriate technical and organizational measures to protect your data
                from unauthorized access, misuse, or disclosure.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Cookies and Tracking
              </h2>
              <p className="text-gray-600">
                Our website may use cookies or similar technologies to enhance performance,
                analyze traffic, and improve user experience. You can manage cookie preferences
                through your browser settings.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Third-Party Services
              </h2>
              <p className="text-gray-600">
                We may use trusted third-party tools for hosting, analytics, or communication.
                These services operate under their own privacy policies.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Your Privacy Rights
              </h2>
              <p className="text-gray-600">
                You have the right to access, update, or request the removal of your personal
                information. You may contact us anytime for privacy-related requests.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Policy Updates
              </h2>
              <p className="text-gray-600">
                Kodetri Technology may update this Privacy Policy from time to time. Any changes
                will be posted on this page to keep you informed.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Contact Information
              </h2>
              <p className="text-gray-600">
                If you have any questions or concerns regarding this Privacy Policy, feel free to
                reach out to us using the details below:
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

export default PrivacyPolicy;
