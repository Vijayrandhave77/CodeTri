import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AosInit from "@/components/AosInit";
import Breadcrumbs from "@/components/Common/Breadcrumbs";

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AosInit />
      <Header />
      <Breadcrumbs />
      {children}
      <Footer />
    </>
  );
}
