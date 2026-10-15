interface CardProps {
  title: string;
  value: number | string;
  bgColor?: string;
  textColor?: string;
  gradient?: string;
}

export default function Card({ title, value, bgColor, textColor, gradient }: CardProps) {
  return (
    <div className="glass-card rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] group cursor-default h-full">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">{title}</p>
          <p className="text-3xl font-extrabold text-[#064268] tracking-tight">{value}</p>
        </div>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#064268]/5 to-[#4DB7FF]/5 text-[#4DB7FF] border border-white/40 shadow-inner group-hover:scale-110 transition-transform duration-500"
        >
          {/* Decorative element */}
          <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-[#064268] to-[#4DB7FF] opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
        </div>
      </div>
      
      <div className="mt-6 flex items-center gap-2">
        <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Real-time Data</span>
      </div>
    </div>
  );
}
