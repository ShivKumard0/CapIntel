import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { InsightsPanel } from "./InsightsPanel";

interface DashboardLayoutProps {
    children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex">
            <Sidebar />

            {/* Main Content Area - Scrollable */}
            <main className="flex-1 ml-64 mr-0 xl:mr-80 min-h-screen transition-all duration-300">
                <div className="max-w-7xl mx-auto p-6 md:p-8 xl:p-10 space-y-6">
                    {children}
                </div>
            </main>

            <InsightsPanel />
        </div>
    );
}
