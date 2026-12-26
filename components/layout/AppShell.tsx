"use client";
import dynamic from "next/dynamic";
import MobileNavigation from "@/components/navigation/MobileNavigation";
const Header = dynamic(() => import("@/components/Header"), { ssr: false });
export default function AppShell({ children }: { children: React.ReactNode }) {
  return <div className="flex h-[100dvh] flex-col overflow-hidden bg-bg text-ink-hi">
    <Header />
    <main className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-6 md:pb-8">
      {children}
    </main>
    <MobileNavigation />
  </div>;
}
