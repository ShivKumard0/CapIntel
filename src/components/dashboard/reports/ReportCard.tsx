"use client";

import { ReportItem } from "@/lib/reports";
import { FileText, Download, MoreVertical } from "lucide-react";

interface ReportCardProps {
    report: ReportItem;
}

export function ReportCard({ report }: ReportCardProps) {
    return (
        <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                    <h4 className="text-sm font-medium text-white">{report.title}</h4>
                    <div className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                        <span className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] uppercase font-semibold">{report.ticker}</span>
                        <span>•</span>
                        <span>{report.type}</span>
                        <span>•</span>
                        <span>{report.date}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Download">
                    <Download className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
