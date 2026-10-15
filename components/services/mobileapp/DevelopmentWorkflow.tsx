"use client";
import React from 'react';
import { Search, Map, PenTool, Code2, ShieldCheck, Rocket } from 'lucide-react';

export default function DevelopmentWorkflowSimple() {
  const workflowPhases = [
    {
      title: "Discovery & Vision",
      desc: "Deep-dive analysis to align your app features with market objectives and user needs.",
      icon: <Search />,
      label: "Phase 01"
    },
    {
      title: "Strategic Blueprinting",
      desc: "Defining technical architecture and roadmaps with clear milestones for delivery.",
      icon: <Map />,
      label: "Phase 02"
    },
    {
      title: "UI/UX Engineering",
      desc: "Crafting a frictionless, high-fidelity interface that embodies your brand identity.",
      icon: <PenTool />,
      label: "Phase 03"
    },
    {
      title: "Agile Development",
      desc: "Building robust code using cutting-edge frameworks for maximum scalability.",
      icon: <Code2 />,
      label: "Phase 04"
    },
    {
      title: "Quality Assurance",
      desc: "Rigorous testing across diverse devices to guarantee a secure and stable release.",
      icon: <ShieldCheck />,
      label: "Phase 05"
    },
    {
      title: "Launch & Support",
      desc: "Seamless Play Store deployment followed by continuous growth monitoring.",
      icon: <Rocket />,
      label: "Phase 06"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            OUR PROCESS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Development <span className="text-[#4DB7FF]">Workflow</span>
          </h2>
          <p className="text-gray-600 text-lg">
            A streamlined approach from initial concept to market leader.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative">

          {/* Central Vertical Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#064268] via-[#4DB7FF] to-[#064268] -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12 relative">
            {workflowPhases.map((phase, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >

                {/* Content Card */}
                <div
                  className="w-full md:w-[45%] group bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-300 relative overflow-hidden"
                >
                  {/* Hover Accent Bar */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <span className="text-[#4DB7FF] font-bold text-xs uppercase tracking-[0.2em] mb-3 block">
                    {phase.label}
                  </span>
                  <h3 className="text-[#064268] text-xl font-bold mb-4 group-hover:text-[#4DB7FF] transition-colors duration-300">
                    {phase.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {phase.desc}
                  </p>
                </div>

                {/* Central Icon Node */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-16 h-16 bg-white border-4 border-[#064268] rounded-full z-10 transition-transform duration-300 hover:scale-110">
                  <div className="text-[#4DB7FF] group-hover:text-[#064268]">
                    {React.cloneElement(phase.icon as React.ReactElement<any>, { size: 28 })}
                  </div>
                </div>

                {/* Spacer for Desktop Alignment */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <button className="inline-flex items-center justify-center px-10 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-lg hover:shadow-[#4DB7FF]/30 group">
            Start Your Project Now
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

      </div>
    </section>
  );
}
