"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/5"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="relative w-8 h-8">
                        <img src="/logo.png" alt="Capintel" className="object-contain w-full h-full" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">
                        Capintel <span className="text-gray-500 font-normal">Terminal</span>
                    </span>
                </Link>

                <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
                        <Link href="#features" className="hover:text-white transition-colors">Features</Link>
                        <Link href="#data" className="hover:text-white transition-colors">Data Sources</Link>
                        <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/login" className="text-sm font-medium text-white hover:text-gray-300 transition-colors px-4 py-2">
                            Login
                        </Link>
                        <Link
                            href="/onboarding"
                            className="group flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Request Access
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}
