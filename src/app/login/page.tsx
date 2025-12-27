"use client";

import { AuthButton, AuthInput, RoleSelector, type UserRole } from "@/components/auth/LoginComponents";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [role, setRole] = useState<UserRole>("Analyst");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#0a0a0a] overflow-hidden relative selection:bg-blue-500/30">
            {/* Background Ambience */}
            <div className="absolute inset-0 w-full h-full">
                <div className={cn(
                    "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] animate-pulse transition-colors duration-1000",
                    role === "Admin" ? "bg-red-600/20" : role === "Analyst" ? "bg-blue-600/20" : "bg-green-600/20"
                )} />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-md relative z-10 p-6"
            >
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/50">
                    <div className="text-center mb-8">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="mx-auto mb-6 relative w-20 h-20"
                        >
                            <div className={cn(
                                "absolute inset-0 blur-xl rounded-full animate-pulse transition-colors duration-500",
                                role === "Admin" ? "bg-red-500/20" : role === "Analyst" ? "bg-blue-500/20" : "bg-green-500/20"
                            )} />
                            <img src="/logo.png" alt="Capintel Logo" className="w-full h-full relative z-10 shadow-lg rounded-2xl object-contain" />
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-3xl font-bold text-white mb-2 tracking-tight"
                        >
                            Capintel
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-400 text-sm font-medium tracking-wide uppercase"
                        >
                            Market Intelligence Dashboard
                        </motion.p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <RoleSelector selectedRole={role} onSelectRole={setRole} />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <AuthInput
                                id="email"
                                type="email"
                                label="Email Address"
                                placeholder="admin@capintel.com"
                                required
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <AuthInput
                                id="password"
                                type="password"
                                label="Password"
                                placeholder="••••••••"
                                required
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                        >
                            <AuthButton type="submit" isLoading={isLoading} className={cn(
                                "transition-colors duration-500",
                                role === "Admin" ? "from-red-600 to-orange-600 shadow-red-500/20" :
                                    role === "Analyst" ? "from-blue-600 to-indigo-600 shadow-blue-500/20" :
                                        "from-green-600 to-emerald-600 shadow-green-500/20"
                            )}>
                                {isLoading ? "Signing in..." : `Sign in as ${role}`}
                                {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
                            </AuthButton>
                        </motion.div>
                    </form>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-6 text-center"
                    >
                        <Link
                            href="#"
                            className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                        >
                            Forgot your password?
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
