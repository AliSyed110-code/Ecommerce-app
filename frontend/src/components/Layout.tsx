import { Outlet } from "react-router";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Toaster from "./ui/Toaster";
import { QuickViewProvider } from "../context/QuickViewProvider";
import { AuthModalProvider } from "../context/AuthModalProvider";

export default function Layout() {
  return (
    <AuthModalProvider>
      <QuickViewProvider>
        <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <Toaster />
        </div>
      </QuickViewProvider>
    </AuthModalProvider>
  );
}
