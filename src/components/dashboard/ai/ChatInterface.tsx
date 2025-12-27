"use client";

import { ChatMessage } from "@/lib/ai-analyst";
import { cn } from "@/lib/utils";
import { User, Bot, Send, Paperclip } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ChatInterfaceProps {
    messages: ChatMessage[];
    onSendMessage: (msg: string) => void;
    isTyping: boolean;
}

export function ChatInterface({ messages, onSendMessage, isTyping }: ChatInterfaceProps) {
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        onSendMessage(input);
        setInput("");
    };

    return (
        <div className="flex flex-col h-[600px] bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-white/5">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Bot className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-white">Capintel Analyst AI</h3>
                    <p className="text-xs text-gray-400">Powered by Mock-GPT4 • Online</p>
                </div>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-2 opacity-50">
                        <Bot className="w-12 h-12 mb-2" />
                        <p>Ask me anything about the market...</p>
                    </div>
                )}

                {messages.map((msg) => (
                    <div key={msg.id} className={cn("flex gap-4 max-w-[85%]", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}>
                        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1",
                            msg.role === 'user' ? "bg-gray-700" : "bg-blue-600/20"
                        )}>
                            {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-blue-400" />}
                        </div>

                        <div className={cn("p-4 rounded-2xl text-sm leading-relaxed",
                            msg.role === 'user' ? "bg-blue-600 text-white rounded-tr-none" : "bg-white/10 text-gray-200 rounded-tl-none"
                        )}>
                            {msg.content.split('\n').map((line, i) => (
                                <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
                            ))}
                            <div className="text-[10px] opacity-50 mt-2 text-right">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="flex gap-4 max-w-[85%]">
                        <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center flex-shrink-0 mt-1">
                            <Bot className="w-4 h-4 text-blue-400" />
                        </div>
                        <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                            <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-4 bg-white/5 border-t border-white/10">
                <div className="relative flex items-center gap-2">
                    <button type="button" className="p-2 text-gray-500 hover:text-white transition-colors">
                        <Paperclip className="w-5 h-5" />
                    </button>
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your question..."
                        className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-600"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors disabled:opacity-50"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </form>
        </div>
    );
}
