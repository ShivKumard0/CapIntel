"use client";

import { useRef, useState } from "react";
import { MOCK_REPORTS } from "@/lib/reports";
import { ReportCard } from "@/components/dashboard/reports/ReportCard";
import { PDFTemplate } from "@/components/dashboard/reports/PDFTemplate";
import { FileDown, Loader2, Plus, Sparkles } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ReportsPage() {
    const [isGenerating, setIsGenerating] = useState(false);
    const pdfRef = useRef<HTMLDivElement>(null);

    const handleGeneratePDF = async () => {
        if (!pdfRef.current) return;
        setIsGenerating(true);

        try {
            // Wait a tick for render
            await new Promise(r => setTimeout(r, 100));

            const canvas = await html2canvas(pdfRef.current, {
                scale: 2, // Higher resolution
                useCORS: true
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 210;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save('Capintel_Investment_Report.pdf');
        } catch (err) {
            console.error("PDF Generation failed", err);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-8 h-full">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Reporting Center</h2>
                    <p className="text-gray-400 text-sm">Generate & Manage Research Reports</p>
                </div>
                <button
                    onClick={handleGeneratePDF}
                    disabled={isGenerating}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
                >
                    {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Generate New Report
                </button>
            </div>

            {/* Recent Reports List */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Recent Files</h3>
                <div className="grid grid-cols-1 gap-3">
                    {MOCK_REPORTS.map(report => (
                        <ReportCard key={report.id} report={report} />
                    ))}
                </div>
            </div>

            {/* Hidden PDF Template */}
            <div className="fixed top-0 left-0 w-0 h-0 overflow-hidden pointer-events-none">
                <PDFTemplate ref={pdfRef} ticker="RELIANCE.NS" />
            </div>
        </div>
    );
}
