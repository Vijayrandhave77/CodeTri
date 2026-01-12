import React from 'react'; // Ensure React is imported
import { Globe, TrendingUp, Users, DollarSign, Award, Zap, Smile, Smartphone, Lightbulb } from 'lucide-react';

export default function InvestmentBenefits() {
  const benefits = [
    { title: "Dominant Market Presence", desc: "Tap into the world's most popular OS to reach a diverse, massive audience globally.", icon: <Smartphone /> },
    { title: "Scalable Business Growth", desc: "Transform your digital footprint into a growth engine by offering value directly on mobile devices.", icon: <TrendingUp /> },
    { title: "Personalized Engagement", desc: "Build a 1-to-1 connection with customers through customized experiences and direct access.", icon: <Users /> },
    { title: "Diverse Revenue Streams", desc: "Unlock profitability through in-app ads, subscriptions, and specialized mobile commerce models.", icon: <DollarSign /> },
    { title: "Strategic Brand Authority", desc: "Strengthen your identity and leave a lasting impression with a high-performance mobile presence.", icon: <Award /> },
    { title: "Edge Over Competition", desc: "Stay ahead in a crowded market by being where your customers spend most of their time.", icon: <Zap /> },
    { title: "Frictionless Experience", desc: "Simplify how users interact with your products through intuitive, mobile-first navigation.", icon: <Smile /> },
    { title: "Borderless Global Reach", desc: "Expand effortlessly into international markets across different regions and languages.", icon: <Globe /> },
    { title: "Future-Ready Innovation", desc: "Leverage cutting-edge Android features to experiment and lead your industry with new ideas.", icon: <Lightbulb /> }
  ];

  return (
    <section className="StrategicInvestmentWrapper py-24 bg-gray-50 px-6">
      <div className="AssetLayoutContainer max-w-7xl mx-auto">
        
        <div className="CoreValueHeader text-center mb-20">
          <h2 className="InvestmentMainTitle text-slate-900 text-4xl md:text-5xl font-black mb-6">
            Why You Should Invest in Android Development
          </h2>
          <div className="TitleAccentBar h-1.5 w-24 bg-slate-900 mx-auto"></div>
        </div>

        <div className="BenefitsMasonryGrid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {benefits.map((item, index) => (
            <div key={index} 
                 className="StrategicAssetCard group bg-white border-2 border-slate-900 p-8 rounded-xl transition-all duration-300 hover:bg-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
              
              <div className="IconAura mb-6 text-slate-900 group-hover:text-white transition-colors duration-300">
                {/* FIX: Use React.cloneElement correctly */}
                {React.cloneElement(item.icon as React.ReactElement, { 
                //   size: 40, 
                //   strokeWidth: 2.5 
                })}
              </div>

              <h3 className="AssetTitle text-slate-900 group-hover:text-white text-xl font-bold mb-4 transition-colors duration-300">
                {item.title}
              </h3>
              
              <p className="AssetNarrative text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors duration-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="ConsultationTrigger mt-20 text-center">
          <a href="/get-started" 
             className="ExecutiveActionBtn inline-block px-12 py-5 bg-slate-900 text-white font-black rounded-lg uppercase tracking-widest text-sm hover:bg-slate-800 transition-all shadow-xl">
            Start Your Development Saga
          </a>
        </div>
      </div>
    </section>
  );
}