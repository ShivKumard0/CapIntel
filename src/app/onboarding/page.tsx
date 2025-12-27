"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { usePreferenceStore, UserRole } from "@/lib/preference-store";
import { Check, ArrowRight, Briefcase, BarChart3, Building2, Factory, Monitor, ShoppingCart } from "lucide-react";

const roles: { id: UserRole; label: string; desc: string; icon: any }[] = [
    {
        id: "Equity Research",
        label: "Equity Research",
        desc: "Deep-dive valuation, earnings models, and research reports.",
        icon: BarChart3
    },
    {
        id: "IB Analyst",
        label: "IB Analyst",
        desc: "M&A modeling, pitch decks, and transaction comparables.",
        icon: Briefcase
    },
    {
        id: "Corp Finance",
        label: "Corp Finance",
        desc: "Budgeting, variance analysis, and internal forecasting.",
        icon: Building2
    },
];

const sectors = [
    { id: "Banking", label: "Banking & Financials", icon: Building2 },
    { id: "Tech", label: "Technology (TMT)", icon: Monitor },
    { id: "FMCG", label: "Consumer (FMCG)", icon: ShoppingCart },
    { id: "Manufacturing", label: "Manufacturing & Auto", icon: Factory },
];

export default function OnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState<1 | 2>(1);
    const { role, setRole, sectors: selectedSectors, toggleSector, completeOnboarding } = usePreferenceStore();

    const handleComplete = () => {
        completeOnboarding();
        // Redirect to dashboard (will implement dashboard next, for now root or temporary)
        router.push("/");
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-6 bg-[grid-pattern]">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="max-w-4xl w-full relative z-10">
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-medium uppercase tracking-wider mb-6">
                        Step {step} of 2
                    </div>
                    <motion.h1
                        key={step}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
                    >
                        {step === 1 ? "Define Your Role" : "Select Coverage Universe"}
                    </motion.h1>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto">
                        {step === 1
                            ? "We'll tailor your workstation's layout and default modules based on your primary function."
                            : "Choose the sectors you actively track to populate your default watchlist and news feed."}
                    </p>
                </header>

                <AnimatePresence mode="wait">
                    {step === 1 ? (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                            {roles.map((r) => (
                                <button
                                    key={r.id}
                                    onClick={() => setRole(r.id)}
                                    className={cn(
                                        "group relative overflow-hidden rounded-2xl border p-8 text-left transition-all duration-300",
                                        role === r.id
                                            ? "bg-white/10 border-blue-500/50 shadow-2xl shadow-blue-500/10"
                                            : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                                    )}
                                >
                                    <div className={cn(
                                        "mb-6 inline-flex p-3 rounded-xl transition-colors",
                                        role === r.id ? "bg-blue-500 text-white" : "bg-white/10 text-gray-400 group-hover:bg-white/20 group-hover:text-white"
                                    )}>
                                        <r.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{r.label}</h3>
                                    <p className="text-sm text-gray-400 leading-relaxed">{r.desc}</p>

                                    {role === r.id && (
                                        <div className="absolute top-4 right-4 text-blue-500">
                                            <Check className="w-5 h-5" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                        >
                            {sectors.map((s) => {
                                const isSelected = selectedSectors.includes(s.id);
                                return (
                                    <button
                                        key={s.id}
                                        onClick={() => toggleSector(s.id)}
                                        className={cn(
                                            "flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border transition-all duration-200",
                                            isSelected
                                                ? "bg-blue-500/10 border-blue-500 text-white"
                                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                                        )}
                                    >
                                        <s.icon className={cn("w-8 h-8", isSelected ? "text-blue-500" : "text-gray-500")} />
                                        <span className="font-medium">{s.label}</span>
                                    </button>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-12 flex justify-end">
                    {step === 1 ? (
                        <button
                            onClick={() => setStep(2)}
                            disabled={!role}
                            className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
                        >
                            Continue
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <div className="flex gap-4">
                            <button
                                onClick={() => setStep(1)}
                                className="text-gray-400 hover:text-white font-medium px-4 py-3 transition-colors"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleComplete}
                                disabled={selectedSectors.length === 0}
                                className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
                            >
                                Initialize Terminal
                                <Monitor className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
