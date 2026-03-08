interface CardProps {
  title: string;
  value: number | string;
  bgColor?: string;
  textColor?: string;
  gradient?: string;
}

export default function Card({ title, value, bgColor, textColor, gradient }: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between transition-transform hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h3>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-3xl font-bold text-gray-800">{value}</p>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-50 text-blue-600"
        >
          {/* We can pass an icon later, for now just a simple decorative circle */}
          <div className="w-4 h-4 rounded-full bg-blue-500 opacity-80" />
        </div>
      </div>
    </div>
  );
}
