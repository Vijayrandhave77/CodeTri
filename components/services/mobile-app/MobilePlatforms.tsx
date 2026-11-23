"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiCheck, FiArrowUpRight, FiZap } from "react-icons/fi";
import { SiApple, SiAndroid, SiFlutter, SiReact } from "react-icons/si";

export default function MobilePlatforms() {
  const [activePlatform, setActivePlatform] = useState<"ios" | "android" | "cross">("cross");

  return (
    <section className="py-20 sm:py-24 bg-white overflow-hidden border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              PLATFORM EXPERTISE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Tailored Engineering for Every Mobile OS
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Select your target deployment platform to see our dedicated tech architecture and capabilities.
          </p>

          {/* Platform Tab Toggles */}
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200 mt-6 gap-2">
            <button
              type="button"
              onClick={() => setActivePlatform("cross")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activePlatform === "cross"
                  ? "bg-[#033a69] text-white shadow-sm"
                  : "text-[#5A6E85] hover:text-[#033a69]"
              }`}
            >
              <SiFlutter size={15} />
              <span>Cross-Platform (Flutter / React)</span>
            </button>

            <button
              type="button"
              onClick={() => setActivePlatform("ios")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activePlatform === "ios"
                  ? "bg-[#033a69] text-white shadow-sm"
                  : "text-[#5A6E85] hover:text-[#033a69]"
              }`}
            >
              <SiApple size={15} />
              <span>iOS Native (Swift)</span>
            </button>

            <button
              type="button"
              onClick={() => setActivePlatform("android")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activePlatform === "android"
                  ? "bg-[#033a69] text-white shadow-sm"
                  : "text-[#5A6E85] hover:text-[#033a69]"
              }`}
            >
              <SiAndroid size={15} />
              <span>Android Native (Kotlin)</span>
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Platform Card */}
        <div data-aos="fade-up" className="max-w-5xl mx-auto rounded-3xl bg-[#F8FAFC] border border-slate-200/90 p-8 sm:p-12 shadow-[0_4px_20px_rgba(3,58,105,0.04)]">
          {activePlatform === "cross" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#EEF8FC] text-[#00A8CC] text-xs font-bold mb-3 border border-[#B0E0E9]/60">
                  <FiZap size={13} />
                  <span>50% Faster Time-to-Market</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#033a69] mb-4">
                  Single Codebase, Native 60 FPS on Both App Stores
                </h3>
                <p className="text-[#5A6E85] text-sm leading-relaxed mb-6 font-normal">
                  Our Flutter and React Native engineers build a unified codebase that compiles to native machine code. You pay for one development cycle and launch simultaneously on Google Play Store and Apple App Store without compromising fluid UI animations or hardware capabilities.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "One codebase for iOS and Android",
                    "Native 60 FPS Skia engine rendering",
                    "Over-the-air hot updates support",
                    "Full hardware access (Camera, GPS, Bluetooth)",
                    "Sub-second API data caching",
                    "Cut QA and maintenance costs by 40%",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#033a69]">
                      <FiCheck className="text-[#00A8CC] shrink-0" size={14} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/quotation?service=Mobile%20App&package=CrossPlatform"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <span>Build Cross-Platform App</span>
                  <FiArrowUpRight size={15} />
                </Link>
              </div>

              <div className="lg:col-span-5 relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <Image
                  src="/img/appdevelopment.webp"
                  alt="Cross-Platform Flutter Development"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {activePlatform === "ios" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#EEF8FC] text-[#00A8CC] text-xs font-bold mb-3 border border-[#B0E0E9]/60">
                  <SiApple size={13} />
                  <span>Apple Ecosystem Perfection</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#033a69] mb-4">
                  Swift &amp; SwiftUI for High-Value iOS Users
                </h3>
                <p className="text-[#5A6E85] text-sm leading-relaxed mb-6 font-normal">
                  Designed exclusively for iPhone and iPad users adhering strictly to Apple&apos;s Human Interface Guidelines. Optimized for FaceID biometric authentication, Apple Pay, CoreML machine learning models, and smooth Dynamic Island interactions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Swift 5.9+ & SwiftUI declarations",
                    "Apple Pay & In-App Subscriptions (StoreKit 2)",
                    "Dynamic Island & Live Activities support",
                    "WidgetKit & Apple Watch companion apps",
                    "CoreData / SwiftData offline persistence",
                    "100% App Store Review compliance guarantee",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#033a69]">
                      <FiCheck className="text-[#00A8CC] shrink-0" size={14} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/quotation?service=Mobile%20App&package=iOS"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <span>Build Native iOS App</span>
                  <FiArrowUpRight size={15} />
                </Link>
              </div>

              <div className="lg:col-span-5 relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <Image
                  src="/img/iphoneapp.webp"
                  alt="iOS Native App Development"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {activePlatform === "android" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#EEF8FC] text-[#00A8CC] text-xs font-bold mb-3 border border-[#B0E0E9]/60">
                  <SiAndroid size={13} />
                  <span>Massive Global Reach</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#033a69] mb-4">
                  Kotlin &amp; Jetpack Compose Across 20,000+ Devices
                </h3>
                <p className="text-[#5A6E85] text-sm leading-relaxed mb-6 font-normal">
                  Engineered to operate seamlessly across the fragmented Android device landscape. We optimize memory usage, battery life, and backward compatibility from entry-level smartphones to flagship foldable screens.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Kotlin Coroutines for async tasks",
                    "Modern Jetpack Compose declarative UI",
                    "Google Play Billing & UPI Integrations",
                    "Battery & memory optimization profiles",
                    "Offline-first Room database architecture",
                    "Android 8.0 to Android 15 compatibility",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#033a69]">
                      <FiCheck className="text-[#00A8CC] shrink-0" size={14} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/quotation?service=Mobile%20App&package=Android"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <span>Build Native Android App</span>
                  <FiArrowUpRight size={15} />
                </Link>
              </div>

              <div className="lg:col-span-5 relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                <Image
                  src="/img/anroid.webp"
                  alt="Android Native App Development"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
