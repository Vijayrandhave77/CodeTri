import Sidebar from "./components/Sidebar";
import Header from "@/components/Header";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-light-color admin-layout-container">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* <Header /> */}
        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
