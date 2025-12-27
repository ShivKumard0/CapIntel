"use client";

import { Sparkles, TrendingUp, DollarSign, PieChart } from "lucide-react";

interface PromptStarterProps {
    onSelect: (prompt: string) => void;
}

const PROMPTS = [
    { icon: TrendingUp, label: "Analyze ROE Trend", prompt: "Analyze the ROE trend over the last 5 years." },
    { icon: DollarSign, label: "Valuation Summary", prompt: "What is the intrinsic valuation summary?" },
    { icon: PieChart, label: "Solvency Check", prompt: "How is the debt-to-equity ratio looking?" },
    { icon: Sparkles, label: "Executive Summary", prompt: "Give me an executive summary of the financial health." },
];

export function PromptStarter({ onSelect }: PromptStarterProps) {
    return (
        <div className="grid grid-cols-2 gap-3 mb-6">
            {PROMPTS.map((p) => (
                <button
                    key={p.label}
                    onClick={() => onSelect(p.prompt)}
                    className="flex flex-col items-start p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-blue-500/30 transition-all text-left group"
                >
                    <p.icon className="w-5 h-5 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-200">{p.label}</span>
                    <span className="text-xs text-gray-500 mt-1 line-clamp-1">{p.prompt}</span>
                </button>
            ))}
        </div>
    );
}
