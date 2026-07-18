import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I'm Rahul's AI Assistant. How can I help you today?", sender: "ai" },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const endOfMessagesRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 3000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || isTyping) return;
        const message = input.trim();
        setMessages((prev) => [...prev, { text: message, sender: "user" }]);
        setInput("");
        setIsTyping(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/chat/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message }),
            });

            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();

            setMessages((prev) => [...prev, { text: data.reply || data.response, sender: "ai" }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages((prev) => [...prev, { text: "⚠️ System offline or rate limit reached. Please try again later.", sender: "ai" }]);
        } finally {
            setIsTyping(false);
        }
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="mb-4 w-80 sm:w-96 bg-[#0f172a]/95 backdrop-blur-xl border border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[450px]"
                    >
                        <div className="bg-[#1e293b] p-4 flex justify-between items-center border-b border-slate-700/50">
                            <div className="flex items-center gap-3">
                                <div className="w-2.5 h-2.5 bg-[#38bdf8] rounded-full animate-pulse shadow-[0_0_8px_#38bdf8]"></div>
                                <h3 className="font-bold text-white tracking-wide">AI Assistant</h3>
                            </div>
                            <button aria-label="Close Chat" onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">✖</button>
                        </div>

                        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: msg.sender === "user" ? 10 : -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={idx}
                                    className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${msg.sender === "user"
                                        ? "bg-[#2563eb] text-white self-end rounded-tr-sm"
                                        : "bg-[#1e293b] text-slate-300 border border-slate-700/50 self-start rounded-tl-sm"
                                        }`}
                                >
                                    {msg.text}
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="bg-[#1e293b] text-slate-400 p-3 rounded-2xl rounded-tl-sm self-start text-xs border border-slate-700/50 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-[#38bdf8] rounded-full animate-bounce"></span>
                                    <span className="w-1.5 h-1.5 bg-[#38bdf8] rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                                    <span className="w-1.5 h-1.5 bg-[#38bdf8] rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                                </div>
                            )}
                            <div ref={endOfMessagesRef} />
                        </div>

                        <div className="p-3 bg-[#1e293b]/50 border-t border-slate-700/50 flex gap-2">
                            <input
                                type="text"
                                aria-label="Type your message" // A11y Input Tag
                                value={input}
                                disabled={isTyping}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder={isTyping ? "AI is typing..." : "Ask me anything..."}
                                className="flex-1 bg-[#0b1120] text-slate-200 p-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-[#38bdf8] transition-colors text-sm"
                            />
                            <button aria-label="Send Message" onClick={handleSend} disabled={isTyping || !input.trim()} className="w-11 h-11 bg-[#38bdf8] hover:bg-blue-500 rounded-xl flex items-center justify-center text-white transition-colors disabled:opacity-50">
                                <svg width="20" height="20" className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                aria-label={isOpen ? "Close AI Chat" : "Open AI Chat"} //Dynamic A11y
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-[#2563eb] rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center justify-center text-white hover:bg-[#1d4ed8] transition-colors border border-blue-400/30"
            >
                {isOpen ? <svg width="24" height="24" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg> : <svg width="28" height="28" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>}
            </motion.button>
        </div>
    );
};

export default ChatWidget;