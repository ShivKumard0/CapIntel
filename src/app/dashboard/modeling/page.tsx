"use client";

import { Construction, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ModelingPage() {
    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-140px)] text-center space-y-6">
            <div className="p-6 bg-yellow-500/10 rounded-full">
                <Construction className="w-16 h-16 text-yellow-500" />
            </div>

            <div>
                <h2 className="text-2xl font-bold text-white mb-2">Forecasting & Modeling</h2>
                <p className="text-gray-400 max-w-md mx-auto">
                    This module (3-Statement Linkage & Scenario Switching) is currently under development.
                    Check back later for advanced financial modeling capabilities.
                </p>
            </div>

            <Link
                href="/dashboard"
                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Return to Dashboard
            </Link>
        </div>
    );
}
