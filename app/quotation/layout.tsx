import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotation",
  robots: {
    index: false,
    follow: false,
  },
};

export default function QuotationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
