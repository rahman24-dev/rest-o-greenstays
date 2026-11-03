"use client";

import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminShell({ children }) {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#F3FFE7] text-[#064734] md:flex">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-full focus:bg-[#064734] focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#E0FFC2]"
      >
        Skip to main content
      </a>

      <AdminSidebar />

      <main
        id="admin-main"
        className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10"
      >
        {children}
      </main>
    </div>
  );
}