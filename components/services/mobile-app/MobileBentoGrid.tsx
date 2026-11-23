"use client";

import React from "react";
import { FiBell, FiDatabase, FiShield, FiCreditCard, FiZap } from "react-icons/fi";

export default function MobileBentoGrid() {
  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              ENGINEERING CAPABILITIES
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            High-Performance Mobile Capabilities
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Every mobile product is engineered with enterprise reliability baked into the foundation.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          
          {/* Card 1: Large Span 2 Cols */}
          <div
            data-aos="fade-up"
            className="md:col-span-2 rounded-3xl bg-white border border-slate-200 p-8 shadow-xs hover:border-[#00A8CC] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF8FC] text-[#033a69] flex items-center justify-center mb-6">
                <FiBell size={22} className="text-[#00A8CC]" />
              </div>
              <h3 className="text-xl font-bold text-[#033a69] mb-2">
                Real-Time Push Notifications &amp; WebSockets
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6E85] leading-relaxed mb-6 font-normal">
                Direct integration with Apple APNs and Google Firebase Cloud Messaging (FCM). Deliver instant transaction alerts, promotional broadcast campaigns, and peer-to-peer chat updates with sub-second delivery rates.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-bold text-[#033a69]">
              <span className="px-3 py-1 rounded-full bg-slate-100">Apple APNs</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">Firebase FCM</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">Rich Media Alerts</span>
            </div>
          </div>

          {/* Card 2: Offline-First */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xs hover:border-[#00A8CC] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF8FC] text-[#033a69] flex items-center justify-center mb-6">
                <FiDatabase size={22} className="text-[#00A8CC]" />
              </div>
              <h3 className="text-lg font-bold text-[#033a69] mb-2">
                Offline-First SQLite Architecture
              </h3>
              <p className="text-xs text-[#5A6E85] leading-relaxed font-normal">
                Users can browse, input forms, and draft content with zero connectivity. Background workers sync queued data automatically when back online.
              </p>
            </div>
            <div className="mt-6 text-[11px] font-bold text-[#00A8CC]">
              Zero Data Loss Protocol →
            </div>
          </div>

          {/* Card 3: Biometrics */}
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xs hover:border-[#00A8CC] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF8FC] text-[#033a69] flex items-center justify-center mb-6">
                <FiShield size={22} className="text-[#00A8CC]" />
              </div>
              <h3 className="text-lg font-bold text-[#033a69] mb-2">
                Hardware Biometric Security
              </h3>
              <p className="text-xs text-[#5A6E85] leading-relaxed font-normal">
                Native FaceID, TouchID, and Android BiometricPrompt integrations utilizing iOS Secure Enclave and Android Keystore hardware chips.
              </p>
            </div>
            <div className="mt-6 text-[11px] font-bold text-[#00A8CC]">
              Bank-Grade Encryption →
            </div>
          </div>

          {/* Card 4: Payments (Span 2 Cols) */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="md:col-span-2 rounded-3xl bg-white border border-slate-200 p-8 shadow-xs hover:border-[#00A8CC] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF8FC] text-[#033a69] flex items-center justify-center mb-6">
                <FiCreditCard size={22} className="text-[#00A8CC]" />
              </div>
              <h3 className="text-xl font-bold text-[#033a69] mb-2">
                1-Click Seamless In-App Checkouts &amp; UPI
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6E85] leading-relaxed mb-6 font-normal">
                Flawless integration with Razorpay, Apple Pay, Google Pay, UPI deep links, and automated recurring subscriptions (In-App Purchases) strictly compliant with App Store guidelines.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-bold text-[#033a69]">
              <span className="px-3 py-1 rounded-full bg-slate-100">UPI Instant Pay</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">Apple Pay</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">StoreKit In-App Subscriptions</span>
            </div>
          </div>

          {/* Card 5: 60 FPS Fluid UI (Span 2 Cols) */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="md:col-span-2 rounded-3xl bg-white border border-slate-200 p-8 shadow-xs hover:border-[#00A8CC] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF8FC] text-[#033a69] flex items-center justify-center mb-6">
                <FiZap size={22} className="text-[#00A8CC]" />
              </div>
              <h3 className="text-xl font-bold text-[#033a69] mb-2">
                60 FPS Fluid Micro-Interactions
              </h3>
              <p className="text-xs sm:text-sm text-[#5A6E85] leading-relaxed mb-6 font-normal">
                Spring physics, gesture dismissal, and haptic feedback engineered with Reanimated and Flutter Skia rendering engines. Apps feel responsive and delight users on every interaction.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-bold text-[#033a69]">
              <span className="px-3 py-1 rounded-full bg-slate-100">GPU Accelerated</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">Haptic Feedback</span>
              <span className="px-3 py-1 rounded-full bg-slate-100">Zero Jank Guarantee</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
