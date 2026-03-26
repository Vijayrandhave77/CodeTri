"use client";
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { FiPrinter, FiCheck } from "react-icons/fi";

const QuotationContent = () => {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") || "Professional IT Services";
  const packageName = searchParams.get("package") || "Custom Solution";
  const price = searchParams.get("price") || "Contact for Pricing";
  const featuresStr = searchParams.get("features") || "";
  const features = featuresStr ? featuresStr.split(",") : [];

  const date = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  
  const quoteNumber = `QTN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white md:bg-gray-50 py-0 md:py-8 px-0 sm:px-4 font-sans text-slate-900 border-box print:bg-white print:py-0 print:px-0 overflow-x-hidden">
      <div className="max-w-[900px] mx-auto bg-white shadow-none md:shadow-2xl px-4 sm:px-8 md:px-12 py-6 md:py-10 print:p-0 print:shadow-none flex flex-col w-full min-h-[1050px] print:min-h-0 relative overflow-hidden print-container">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row print:flex-row justify-between items-start border-b border-slate-200 pb-6 gap-6 md:gap-8 relative z-10 w-full">
          <div className="w-full md:w-auto flex flex-col items-center md:items-start">
            <Image
              src="/sublogo.webp"
              alt="Kodetri Technologies"
              width={140}
              height={60}
              className="object-contain mb-4 cursor-default"
            />
            <div className="hidden md:block text-[11px] leading-relaxed text-slate-600 font-medium">
              <p className="font-bold text-slate-900 uppercase tracking-widest text-[8px] mb-1 text-[#4DB7FF]">Source Entity</p>
              <p className="text-slate-900 font-black text-sm">Kodetri Technologies</p>
              <p>Indore, MP, India</p>
              <p>kodetritechnologies@gmail.com</p>
              <p>www.kodetri.com • +91 88178 54361</p>
            </div>
          </div>
          
          <div className="flex flex-row md:flex-col print:flex-col justify-between items-end md:items-end print:items-end w-full md:w-auto gap-4">
            <div className="md:hidden text-left text-[10px] leading-tight text-slate-600 font-medium">
              <p className="text-slate-900 font-black text-xs">Kodetri Technologies</p>
              <p>Indore, MP, India</p>
              <p className="text-[9px]">kodetritechnologies@gmail.com</p>
            </div>

            <div className="flex flex-col items-end print:items-end">
              <h1 className="hidden md:block text-4xl sm:text-5xl md:text-6xl font-black text-[#064268]/5 uppercase tracking-tighter mb-2 select-none leading-none">Quote</h1>
              <div className="space-y-2 text-sm flex flex-col items-end print:items-end">
                  <div className="flex flex-col items-end print:items-end">
                      <span className="text-slate-400 uppercase tracking-widest text-[8px] font-black">Reference ID</span> 
                      <span className="font-black text-sm md:text-lg text-slate-900 tracking-tight leading-none">{quoteNumber}</span>
                  </div>
                  <div className="flex flex-col items-end print:items-end">
                      <span className="text-slate-400 uppercase tracking-widest text-[8px] font-black">Issued On</span> 
                      <span className="text-slate-900 font-bold text-[10px] md:text-xs">{date}</span>
                  </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recipient info - Compact */}
        <div className="py-6 flex flex-row justify-between gap-4 md:gap-12 border-b border-slate-100 relative z-10 w-full">
          <div className="flex-1">
            <h3 className="font-black text-[#064268] uppercase tracking-[0.2em] text-[8px] md:text-[10px] mb-2 md:mb-3 flex items-center gap-1 md:gap-2">
                <span className="w-2 md:w-4 h-[1px] bg-[#4DB7FF]"></span>
                Billable To
            </h3>
            <div className="ml-3 md:ml-6 border-l-2 border-[#4DB7FF]/10 pl-2 md:pl-4 py-0.5">
               <p className="text-sm md:text-lg font-black mb-0 p-0 m-0 leading-tight text-slate-800">Our Valued Customer</p>
               <p className="text-slate-400 font-bold uppercase text-[7px] md:text-[9px] tracking-widest mt-1 opacity-80">Strategic Stakeholder</p>
            </div>
          </div>
          <div className="flex-1 text-right print:text-right">
            <h3 className="font-black text-[#064268] uppercase tracking-[0.2em] text-[8px] md:text-[10px] mb-2 md:mb-3 flex items-center gap-1 md:gap-2 justify-end print:justify-end">
                Service Domain
                <span className="w-2 md:w-4 h-[1px] bg-[#4DB7FF]"></span>
            </h3>
            <div className="mr-0 md:mr-6 print:mr-6 border-r-2 md:border-r-2 print:border-r-2 border-[#064268]/10 pr-2 md:pr-4 print:pr-4 py-0.5">
               <p className="text-[#064268] font-black text-sm md:text-lg uppercase tracking-tighter leading-tight">{service}</p>
               <p className="text-[#4DB7FF] font-black uppercase text-[7px] md:text-[9px] tracking-widest mt-1">{packageName}</p>
            </div>
          </div>
        </div>

        {/* Table area - Optimized Height */}
        <div className="flex-grow py-6 relative z-10 w-full overflow-hidden">
          <div className="overflow-x-auto rounded-lg border border-slate-100">
            <table className="min-w-[600px] md:min-w-full text-left border-collapse">
                <thead>
                <tr className="bg-[#064268] text-white font-black uppercase tracking-widest text-[8px]">
                    <th className="py-3 px-5 w-10">#</th>
                    <th className="py-3 px-4 flex-grow">Scope & Technical Specifications</th>
                    <th className="py-3 px-5 text-center w-24">Status</th>
                    <th className="py-3 px-5 text-right w-32">Amount</th>
                </tr>
                </thead>
                <tbody className="text-[11px] text-slate-700 font-medium divide-y divide-slate-50">
                {/* Main Service Row */}
                <tr className="bg-slate-50/50">
                    <td className="py-3 px-5 font-black text-slate-400">01</td>
                    <td className="py-3 px-4 font-black">
                        <p className="text-[#064268] uppercase text-[12px] tracking-tight">{service} Setup</p>
                        <p className="text-slate-400 text-[9px] mt-0.5 font-bold uppercase tracking-wide opacity-80">Full implementation of the {packageName} bundle.</p>
                    </td>
                    <td className="py-3 px-5 text-center">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[7px] font-black uppercase bg-green-50 text-green-600 border border-green-100 whitespace-nowrap">
                            <FiCheck size={8} /> Verified
                        </span>
                    </td>
                    <td className="py-3 px-5 text-right font-black text-[#064268]">{price}</td>
                </tr>

                {/* Individual Features - Tight Rows */}
                {features.map((feature, idx) => (
                    <tr key={idx} className="group">
                    <td className="py-2 px-5 text-slate-300 font-bold text-[8px]">
                        {String(idx + 2).padStart(2, '0')}
                    </td>
                    <td className="py-2 px-4 text-slate-500 font-semibold text-[10px] leading-tight">
                        {feature}
                    </td>
                    <td className="py-2 px-5 text-center">
                        <span className="text-[8px] font-black text-slate-200 uppercase tracking-widest whitespace-nowrap">Included</span>
                    </td>
                    <td className="py-2 px-5 text-right text-slate-100 font-mono tracking-tighter print:text-slate-100">—</td>
                    </tr>
                ))}
                
                {features.length === 0 && (
                    <tr>
                    <td colSpan={4} className="py-10 px-8 text-center text-slate-300 font-bold uppercase tracking-widest text-[9px] italic">
                        Standard modules applied as per service roadmap.
                    </td>
                    </tr>
                )}
                </tbody>
            </table>
          </div>
        </div>

        {/* Calculation Area */}
        <div className="py-4 flex justify-end relative z-10">
           <div className="w-full md:w-80 print:w-80 space-y-2">
              <div className="flex justify-between text-[10px] py-1 text-slate-400 font-black uppercase tracking-widest">
                 <span>Subtotal</span>
                 <span className="text-slate-900 font-bold">{price}</span>
              </div>
              <div className="flex justify-between text-[10px] py-1 border-b border-slate-100 text-slate-200 font-black tracking-widest">
                 <span>Taxes (0%)</span>
                 <span>Bundled</span>
              </div>
              <div className="flex justify-between items-center py-4">
                 <div className="flex flex-col">
                    <span className="text-[#064268] font-black uppercase tracking-[0.2em] text-[9px]">Grand Total</span>
                    <span className="text-[8px] text-slate-300 font-black uppercase tracking-widest italic opacity-80 leading-none">All inclusive</span>
                 </div>
                 <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-[#064268] tracking-tighter">{price}</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Footer Area */}
        <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col md:flex-row print:flex-row justify-between items-end gap-16 relative z-10">
           <div className="space-y-3 max-w-sm">
             <h4 className="font-black text-[#064268] uppercase tracking-[0.3em] text-[8px]">Policy Framework</h4>
             <div className="grid grid-cols-1 gap-1 text-[8px] leading-none text-slate-400 font-black uppercase tracking-widest italic opacity-80">
                <p>• 50% Commitment for Initiation</p>
                <p>• Validiity: 15 Working Days</p>
                <p>• System Certified Document</p>
             </div>
           </div>
           
           <div className="flex flex-col items-end">
              <div className="text-right flex flex-col items-end">
                 <div className="w-32 h-[1px] bg-slate-900 mb-2"></div>
                 <p className="font-black text-[#064268] uppercase tracking-[0.3em] text-[9px]">Authorized Entity</p>
                 <p className="text-slate-300 text-[7px] uppercase font-black tracking-tight leading-none mt-1">Kodetri Technologies Innovation Hub</p>
              </div>
           </div>
        </div>

        {/* Closing Ribbon */}
        <div className="mt-6 text-center relative z-10">
            <p className="text-slate-100 text-[7px] font-black uppercase tracking-[0.5em] mb-4">
              Kodetri Technologies: INNOVATING THE FUTURE
            </p>
        </div>
      </div>

      {/* Printer Utility */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 print:hidden z-50">
         <button
           onClick={handlePrint}
           className="bg-[#064268] hover:bg-slate-900 text-white px-10 py-3 rounded-full font-black shadow-xl transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-3 uppercase tracking-widest text-[9px]"
         >
           <FiPrinter size={12} />
           Download Single Page PDF
         </button>
      </div>

      {/* Optimized Print Styles */}
      <style jsx global>{`
        @media print {
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            height: 99.9% !important;
            overflow: hidden !important;
          }
          body {
            background-color: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          @page {
            size: A4 portrait;
            margin: 0;
          }
          .print\\:hidden { display: none !important; }
          .min-h-screen { min-height: 0 !important; height: auto !important; }
          .print-container {
            height: 29.5cm !important;
            width: 21.0cm !important;
            margin: 0 auto !important;
            padding: 1.0cm !important;
            overflow: hidden !important;
            background-color: white !important;
          }
          * { -webkit-print-color-adjust: exact !important; }
        }
      `}</style>
    </div>
  );
};

export default function QuotationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50 uppercase tracking-[0.2em] font-black text-[10px] text-slate-300">
        Initializing Professional Quote...
      </div>
    }>
      <QuotationContent />
    </Suspense>
  );
}
