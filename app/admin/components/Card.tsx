import { ReactNode } from "react";

interface CardProps {
  title: string;
  value: number | string;
  bgColor?: string;
  textColor?: string;
  gradient?: string;
  icon?: ReactNode;
}

export default function Card({ title, value, bgColor, textColor, gradient, icon }: CardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group cursor-default h-full">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-1">{title}</p>
          <p className="text-3xl font-extrabold text-[#064268] tracking-tight">{value}</p>
        </div>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#064268]/5 text-[#064268] border border-[#064268]/10 group-hover:scale-110 transition-transform duration-500"
        >
          {icon ? icon : <div className="w-5 h-5 rounded-md bg-[#4DB7FF] opacity-30 group-hover:opacity-50 transition-opacity duration-500" />}
        </div>
      </div>
    </div>
  );
}
