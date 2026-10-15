"use client";
import React from 'react';
import Tilt from 'react-parallax-tilt';

const Hero3DVisual = () => {
    return (
        <div className="relative w-full h-full flex items-center justify-center perspective-[2000px]">
            <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                transitionSpeed={1500}
                scale={1.02}
                gyroscope={true}
                className="relative w-full max-w-[450px] aspect-square flex items-center justify-center transform-gpu preserve-3d"
            >
                {/* Main Base Card (Dashboard Mockup) */}
                <div className="absolute w-[95%] h-[85%] bg-white/40 backdrop-blur-2xl rounded-3xl shadow-[0_40px_100px_rgba(6,66,104,0.12)] border border-white/40 p-8 flex flex-col transform transition-all duration-1000 rotate-x-[10deg] rotate-y-[-15deg] z-10 animate-3d-float">
                    <div className="flex items-center gap-5 mb-10">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0D6EFD] to-[#4DB7FF] shadow-lg shadow-[#0D6EFD33] flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        </div>
                        <div className="flex flex-col gap-2.5 w-full">
                            <div className="h-4 w-48 bg-[#06426815] rounded-full" />
                            <div className="h-2.5 w-32 bg-[#0642680a] rounded-full" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 flex-1">
                        <div className="bg-gradient-to-b from-[#4DB7FF0a] to-transparent rounded-2xl p-5 flex flex-col justify-end border border-[#4DB7FF15]">
                            <div className="h-24 w-full bg-gradient-to-t from-[#0D6EFD15] to-transparent rounded-xl mb-4" />
                            <div className="h-2.5 w-full bg-[#0D6EFD25] rounded-full" />
                        </div>
                        <div className="bg-gradient-to-b from-[#06426808] to-transparent rounded-2xl p-5 flex flex-col justify-end border border-[#06426810]">
                            <div className="h-28 w-full bg-gradient-to-t from-[#06426815] to-transparent rounded-xl mb-4" />
                            <div className="h-2.5 w-full bg-[#06426815] rounded-full" />
                        </div>
                    </div>

                    <div className="h-12 w-full bg-white/50 rounded-2xl border border-[#0642680a] mt-6 flex items-center px-4 gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#0D6EFD22]" />
                        <div className="h-2 w-32 bg-[#06426815] rounded-full" />
                    </div>
                </div>

                {/* Floating Code Card */}
                <div className="absolute -right-4 md:-right-20 top-8 md:top-20 w-60 md:w-72 bg-[#064268e6] backdrop-blur-xl rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.4)] border border-white/10 p-4 md:p-6 transform translate-z-[150px] rotate-x-[15deg] rotate-y-[-5deg] animate-3d-float-reverse z-20 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#0D6EFD33] blur-3xl rounded-full"></div>
                    <div className="flex gap-2.5 mb-5 relative z-10">
                        <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56]" />
                        <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E]" />
                        <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="space-y-3 font-mono text-[11px] md:text-[13px] text-blue-100/90 leading-relaxed relative z-10">
                        <p><span className="text-[#F97316]">import</span> {"{"} Tech {"}"} <span className="text-[#F97316]">from</span> <span className="text-[#10B981]">'kodetri'</span>;</p>
                        <p className="mt-3"><span className="text-[#F97316]">const</span> <span className="text-white">app</span> = <span className="text-[#F97316]">await</span> Tech.scale();</p>
                        <p className="mt-3 opacity-60">// Building future...</p>
                        <p className=""><span className="text-[#F97316]">app</span>.deploy<span className="text-[#FDE047]">()</span>;</p>
                    </div>
                </div>

                {/* Floating Stat Card */}
                <div className="absolute -left-4 md:-left-16 bottom-12 md:bottom-24 w-48 md:w-56 lg:w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_30px_70px_rgba(6,66,104,0.25)] border border-white p-4 md:p-5 transform translate-z-[120px] rotate-x-[5deg] rotate-y-[-20deg] animate-3d-float z-30">
                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center group">
                            <svg className="w-8 h-8 text-green-500 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mb-1">Reliability</p>
                            <div className="flex items-baseline gap-1">
                                <p className="text-3xl font-black text-[#064268]">99.9</p>
                                <span className="text-lg font-bold text-[#0D6EFD]">%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Tilt>
        </div>
    );
};

export default Hero3DVisual;
