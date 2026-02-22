import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AosInit from "@/components/AosInit";

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AosInit />
      <Header />
      {children}
      <Footer />
    </>
  );
}
