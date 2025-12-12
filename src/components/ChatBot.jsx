import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';

export default function ChatBot() {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: t('chatbot.welcome'),
            isBot: true,
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen, isTyping]);

    const quickReplies = [
        { label: t('chatbot.suggestions.price') || "Check Price", text: "price" },
        { label: t('chatbot.suggestions.hours') || "Hours", text: "hours" },
        { label: t('chatbot.suggestions.location') || "Location", text: "location" },
        { label: t('chatbot.suggestions.contact') || "Contact", text: "contact" }
    ];

    const getBotResponse = (input) => {
        const lowerInput = input.toLowerCase();

        if (lowerInput.includes('price') || lowerInput.includes('rate') || lowerInput.includes('cost') || lowerInput.includes('value')) {
            return t('faq.a1');
        }
        if (lowerInput.includes('free') || lowerInput.includes('charge') || lowerInput.includes('valuation')) {
            return t('faq.a2');
        }
        if (lowerInput.includes('pay') || lowerInput.includes('cash') || lowerInput.includes('bank') || lowerInput.includes('money')) {
            return t('faq.a3');
        }
        if (lowerInput.includes('location') || lowerInput.includes('address') || lowerInput.includes('where') || lowerInput.includes('visit')) {
            return `${t('footer.address').replace('<br />', ', ')}.`;
        }
        if (lowerInput.includes('hour') || lowerInput.includes('time') || lowerInput.includes('open') || lowerInput.includes('close')) {
            return `${t('contact.open')}, ${t('contact.hoursSun')}`;
        }
        if (lowerInput.includes('contact') || lowerInput.includes('call') || lowerInput.includes('phone') || lowerInput.includes('number')) {
            return `${t('contact.subtitle')} +91 9866375275`;
        }
        // Default fallbacks
        return t('chatbot.automatedReply');
    };

    const handleSend = (text = inputValue) => {
        if (!text.trim()) return;

        // Add user message
        const userMsg = {
            id: messages.length + 1,
            text: text,
            isBot: false,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue("");
        setIsTyping(true);

        // Simulate bot response
        setTimeout(() => {
            const responseText = getBotResponse(text);
            const botMsg = {
                id: messages.length + 2,
                text: responseText,
                isBot: true,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <>
            {/* Toggle Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-4 right-4 md:bottom-6 md:right-6 w-12 h-12 md:w-14 md:h-14 bg-[#C89B45] hover:bg-[#B2873E] text-white rounded-full shadow-lg shadow-[#C89B45]/30 flex items-center justify-center z-[100] transition-all transform hover:scale-110 animate-bounce-slow"
                    aria-label="Open Chat"
                >
                    <Bot size={24} className="md:w-7 md:h-7" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 w-[calc(100vw-2rem)] md:w-[380px] sm:w-[350px] bg-white rounded-t-2xl rounded-bl-2xl shadow-2xl flex flex-col overflow-hidden z-[100] animate-in slide-in-from-bottom-5 fade-in border border-[#C89B45]/30 font-body ring-1 ring-[#C89B45]/20 max-h-[80vh] md:max-h-[600px]">

                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#0b1120] to-[#1a2333] p-4 md:p-5 flex items-center justify-between text-white border-b border-[#C89B45]/20 relative overflow-hidden">
                        {/* Gold Glow Effect */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-[#C89B45]/10 rounded-full blur-xl -mr-10 -mt-10 pointer-events-none"></div>

                        <div className="flex items-center gap-3 md:gap-4 relative z-10">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-[#C89B45] to-[#B2873E] rounded-full flex items-center justify-center shadow-lg shadow-[#C89B45]/20 border border-[#C89B45]/50">
                                <Bot size={20} className="md:w-6 md:h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-heading font-bold text-base md:text-lg leading-tight tracking-wide text-[#fcba4e]">{t('chatbot.title')}</h3>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                                    <span className="text-[10px] md:text-xs text-gray-300 font-medium tracking-wide">{t('chatbot.online')}</span>
                                </div>
                            </div>
                        </div>
                        {/* Close (Wrong) Button */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 md:p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/20"
                            aria-label="Close"
                        >
                            <X size={24} className="md:w-5 md:h-5" />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-5 bg-[#f8f9fa] h-[450px] space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex items-start gap-3 max-w-[90%] ${msg.isBot ? 'self-start' : 'self-end ml-auto flex-row-reverse'}`}
                            >
                                {msg.isBot && (
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0b1120] to-[#2a303c] flex items-center justify-center text-[#C89B45] flex-shrink-0 mt-1 shadow-md border border-[#C89B45]/20">
                                        <Bot size={14} />
                                    </div>
                                )}

                                <div
                                    className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm relative
                                        ${msg.isBot
                                            ? 'bg-white text-gray-800 rounded-tl-none border border-gray-100 shadow-sm'
                                            : 'bg-gradient-to-br from-[#C89B45] to-[#B2873E] text-white rounded-tr-none shadow-md'
                                        }`}
                                >
                                    {msg.text}
                                    <div className={`text-[10px] mt-2 opacity-60 flex items-center gap-1 ${msg.isBot ? 'text-gray-400' : 'text-white/80 justify-end'}`}>
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <div className="flex items-start gap-3 max-w-[90%] self-start">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0b1120] to-[#2a303c] flex items-center justify-center text-[#C89B45] flex-shrink-0 mt-1 shadow-md border border-[#C89B45]/20">
                                    <Bot size={14} />
                                </div>
                                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-gray-100 relative z-20">
                        {/* Quick Replies */}
                        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide mb-2">
                            {quickReplies.map((reply, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSend(reply.text)}
                                    className="whitespace-nowrap px-3 py-1.5 bg-gray-100 hover:bg-[#C89B45]/10 text-gray-600 hover:text-[#C89B45] border border-gray-200 hover:border-[#C89B45] rounded-full text-xs font-medium transition-colors"
                                >
                                    {reply.label.length > 20 ? reply.label.substring(0, 20) + '...' : reply.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyPress}
                                placeholder={t('chatbot.placeholder')}
                                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-[#C89B45] focus:ring-1 focus:ring-[#C89B45] transition-all placeholder-gray-400 shadow-inner"
                            />
                            <button
                                onClick={() => handleSend()}
                                disabled={!inputValue.trim()}
                                className="w-12 h-11 bg-[#0b1120] text-[#C89B45] rounded-xl flex items-center justify-center hover:bg-[#1a2333] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl active:scale-95 border border-[#C89B45]/30 group"
                            >
                                <Send size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </button>
                        </div>
                        <div className="text-center mt-2">
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-heading">Powered by Eswar AI</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
