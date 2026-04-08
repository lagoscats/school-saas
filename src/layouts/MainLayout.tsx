import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 🔝 Navbar */}
      <Navbar />

      {/* 📄 Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 🔻 Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;