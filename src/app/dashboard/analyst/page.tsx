"use client";

import { useState } from "react";
import { chatWithGemini } from "@/app/actions/gemini";
import { ChatMessage } from "@/lib/ai-analyst";
import { ChatInterface } from "@/components/dashboard/ai/ChatInterface";
import { PromptStarter } from "@/components/dashboard/ai/PromptStarter";

export default function AnalystPage() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async (content: string) => {
        // Add User Message
        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        try {
            // Get Response from Gemini
            const responseText = await chatWithGemini(messages, content);

            const aiMsg: ChatMessage = {
                id: Date.now().toString(),
                role: 'assistant',
                content: responseText,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error("AI Error", error);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
            {/* Left Panel: Context & Prompts */}
            <div className="hidden lg:flex flex-col gap-6">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-2">Ask Capintel</h2>
                    <p className="text-gray-400 text-sm">Your personal AI Junior Analyst. Ask questions about valuation, ratios, or market trends.</p>
                </div>

                <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Quick Prompts</h3>
                    <PromptStarter onSelect={handleSend} />
                </div>

                <div className="p-6 bg-gradient-to-br from-blue-900/10 to-purple-900/10 border border-white/10 rounded-2xl relative overflow-hidden mt-auto">
                    <h3 className="text-sm font-semibold text-white mb-2">Context Loaded</h3>
                    <ul className="text-xs text-gray-400 space-y-2 list-disc pl-4">
                        <li>Financial Statements (FY20-FY24)</li>
                        <li>Latest Ratio Analysis</li>
                        <li>DCF Model Assumptions</li>
                        <li>Sector Benchmarks</li>
                    </ul>
                </div>
            </div>

            {/* Right Panel: Chat Interface */}
            <div className="lg:col-span-2 h-full">
                <ChatInterface
                    messages={messages}
                    onSendMessage={handleSend}
                    isTyping={isTyping}
                />
            </div>
        </div>
    );
}
