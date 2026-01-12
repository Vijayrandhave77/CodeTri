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
    <section className="DevelopmentCycleWrapper py-20 bg-white px-6">
      <div className="DevelopmentWidthConstraint max-w-5xl mx-auto">
        
        <div className="SectionIntroHeader text-center mb-16">
          <h2 className="SectionMainTitle text-slate-900 text-3xl md:text-5xl font-black mb-3">
            Our Development Process
          </h2>
          <p className="SectionSubDescription text-slate-500 text-base md:text-lg">
            A streamlined approach from initial concept to market leader.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="VerticalTimelineFlow relative">
          
          {/* Central Vertical Line */}
          <div className="CentralConnectingRail absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-900 -translate-x-1/2"></div>

          {/* Reduced spacing from space-y-12 to space-y-4 for a "closer" look */}
          <div className="PhaseEntryList space-y-4 relative">
            {workflowPhases.map((phase, index) => (
              <div key={index} className={`PhaseEntryRow flex flex-col md:flex-row items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Card (Shadow Removed, Border Kept Simple) */}
                <div className="PhaseInformationBox w-[calc(100%-3rem)] ml-auto md:ml-0 md:w-[42%] bg-white border-2 border-slate-900 p-6 rounded-lg transition-colors duration-300 hover:bg-slate-50">
                  <span className="EntrySequence text-slate-900 font-bold text-[10px] uppercase tracking-[0.2em] mb-1 block">
                    {phase.label}
                  </span>
                  <h3 className="EntryHeadline text-slate-900 text-lg font-bold mb-2">
                    {phase.title}
                  </h3>
                  <p className="EntryNarrative text-slate-600 text-sm leading-relaxed">
                    {phase.desc}
                  </p>
                </div>

                {/* Central Icon Node (Made Bigger: w-16 h-16 and icon size 28) */}
                <div className="PhaseIconAnchor absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-white border-2 border-slate-900 rounded-full z-10">
                  <div className="text-slate-900">
                    {React.cloneElement(phase.icon as React.ReactElement, { size: 28, strokeWidth: 2 })}
                  </div>
                </div>

                {/* Spacer for Desktop Alignment */}
                <div className="LayoutAlignmentSpacer hidden md:block md:w-[42%]"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="FinalActionContainer mt-16 text-center">
          <button className="ProjectInitiationBtn px-8 py-3 bg-slate-900 text-white font-bold rounded hover:bg-slate-800 transition-colors duration-200">
            Start Your Project
          </button>
        </div>

      </div>
    </section>
  );
}