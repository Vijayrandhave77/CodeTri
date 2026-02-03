export default function AppDevelopmentPricing() {
  const plans = [
    { title: "Static", cost: "₹5,999", perks: ["1-2 Screens", "Basic UI/UX", "No Backend", "WhatsApp Integration"] },
    { title: "Standard", cost: "₹34,999", perks: ["Up to 10 Screens", "User Login", "Admin Dashboard", "Push Notifications"], highlight: true },
    { title: "Ecommerce", cost: "₹79,999", perks: ["Unlimited Products", "Payment Gateway", "Order Management", "Inventory Sync"] },
    { title: "Custom", cost: "Ask Us", perks: ["AI/ML Features", "Bespoke Architecture", "Multi-Platform", "Dedicated Support"] }
  ];

  return (
    <section className="MarketRateSection py-24 bg-gray-50 px-6">
      <div className="PricingGridConstraint max-w-7xl mx-auto">
        
        <div className="InformationHeader text-center mb-16">
          <h2 className="ServiceMainHeading text-[#033a69] text-4xl md:text-5xl font-extrabold mb-4">
            Android App Development Cost in India
          </h2>
          <p className="ServiceSubHeading text-slate-500 text-lg">
            Transparent pricing for world-class mobile solutions.
          </p>
        </div>

        <div className="TierDistributionGrid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div key={index} 
                 className={`InvestmentModule bg-white border-2 border-[#033a69] rounded-2xl p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${plan.highlight ? 'relative shadow-xl' : 'shadow-md'}`}>
              
              {plan.highlight && (
                <div className="SelectionRibbon absolute -top-4 right-6 bg-[#033a69] text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
                  Recommended
                </div>
              )}

              <h3 className="TierLabel text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">
                {plan.title}
              </h3>
              
              <div className="CostIdentifier flex items-baseline gap-1 mb-8">
                {/* Price color is now the Dark Blue (Slate-900) */}
                <span className="CurrencyDisplay text-4xl font-black text-slate-900">
                  {plan.cost}
                </span>
                {plan.cost !== "Ask Us" && <span className="DurationSuffix text-slate-400 text-sm">/start</span>}
              </div>

              <ul className="BenefitManifest flex-grow space-y-5 mb-10">
                {plan.perks.map((perk, i) => (
                  <li key={i} className="BenefitEntry flex items-start gap-3 text-slate-700 text-sm leading-tight">
                    <svg className="h-5 w-5 text-slate-900 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                    {perk}
                  </li>
                ))}
              </ul>

              <a href="/contact" 
                 className="ActionLink text-center py-4 bg-[#033a69] text-white rounded-lg font-bold text-sm tracking-wide transition-all duration-300 hover:bg-[#b0e0e9] hover:text-[#000] hover:shadow-lg active:scale-95">
                Contact Us Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}