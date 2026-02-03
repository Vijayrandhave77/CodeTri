interface CardProps {
  title: string;
  value: number | string;
  bgColor?: string;
  textColor?: string;
  gradient?: string;
}

export default function Card({ title, value, bgColor, textColor, gradient }: CardProps) {
  return (
    <div
      className="admin-card"
      style={{
        background: gradient || bgColor || "linear-gradient(135deg, #033a69, #2563eb)",
        color: textColor || "#fff",
      }}
    >
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}
