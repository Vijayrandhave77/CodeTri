import React from 'react';

const Hero3DVisual = () => {
    return (
        <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center mt-10 lg:mt-0 perspective-[1000px]">

            {/* Container holding the 3D items */}
            <div className="relative w-full max-w-[380px] md:max-w-[450px] aspect-square flex items-center justify-center transform-gpu preserve-3d">

                {/* Main Base Card (Dashboard Mockup) */}
                <div className="absolute w-full h-[90%] bg-white/70 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_rgba(6,66,104,0.15)] border border-white/60 p-6 flex flex-col transform transition-transform duration-700 rotate-x-[15deg] rotate-y-[-20deg] animate-3d-float z-10">

                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#0D6EFD] to-[#4DB7FF] shadow-inner shadow-white/50" />
                        <div className="flex flex-col gap-2 w-full">
                            <div className="h-3 w-40 bg-gray-200/80 rounded-full" />
                            <div className="h-2 w-24 bg-gray-100/80 rounded-full" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5 flex-1">
                        <div className="bg-[#4DB7FF]/20 rounded-xl p-4 flex flex-col justify-end border border-[#4DB7FF]/30">
                            <div className="h-20 w-full bg-[#0D6EFD]/20 rounded-lg mb-3" />
                            <div className="h-2 w-full bg-[#0D6EFD]/30 rounded-full" />
                        </div>
                        <div className="bg-[#4DB7FF]/10 rounded-xl p-4 flex flex-col justify-end border border-[#4DB7FF]/20">
                            <div className="h-24 w-full bg-[#064268]/20 rounded-lg mb-3" />
                            <div className="h-2 w-full bg-[#064268]/30 rounded-full" />
                        </div>
                    </div>

                    <div className="h-10 w-full bg-[#064268]/5 rounded-xl border border-[#064268]/10 mt-5" />
                </div>

                {/* Floating Code Card */}
                <div className="absolute -right-8 md:-right-16 top-10 md:top-16 w-64 bg-[#064268] backdrop-blur-md rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.3)] border border-white/10 p-5 transform rotate-x-[20deg] rotate-y-[-10deg] translate-z-[80px] md:translate-z-[120px] animate-3d-float-reverse z-20">
                    <div className="flex gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="space-y-2 font-mono text-[11px] md:text-xs text-blue-200 leading-relaxed">
                        <p><span className="text-pink-400">import</span> {"{"} Innovation {"}"} <span className="text-pink-400">from</span> <span className="text-green-300">'kodetri'</span>;</p>
                        <p className="mt-2"><span className="text-pink-400">const</span> <span className="text-blue-100">project</span> = <span className="text-pink-400">await</span> Innovation.build();</p>
                        <p className="mt-2"><span className="text-pink-400">if</span> (project.success) {"{"}</p>
                        <p className="pl-4">project.scale<span className="text-yellow-300">()</span>;</p>
                        <p>{"}"}</p>
                    </div>
                </div>

                {/* Floating Stat Card */}
                <div className="absolute -left-6 md:-left-12 bottom-12 md:bottom-20 w-48 md:w-56 bg-white/90 backdrop-blur-md rounded-xl shadow-[0_25px_50px_rgba(6,66,104,0.2)] border border-white p-4 transform rotate-x-[5deg] rotate-y-[-25deg] translate-z-[50px] md:translate-z-[90px] animate-3d-float z-30">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 font-bold tracking-wider uppercase">Performance</p>
                            <p className="text-2xl font-black text-[#064268]">100%</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Hero3DVisual;
