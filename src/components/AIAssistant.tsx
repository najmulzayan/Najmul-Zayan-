import React, { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Trash2, RefreshCw, Copy, Check, Sparkles, User, ShieldAlert, MessageCircle, Mail, ExternalLink } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  provider?: string;
  error?: boolean;
}

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "আসসালামু আলাইকুম! 👋 আমি **Najmul Zayan The Tech Boss**-এর AI অ্যাসিস্ট্যান্ট! ফুরফুরে মেজাজে আছি, বলুন কী জানতে চান? 😄🚀",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      provider: "system"
    }
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const typeOutResponse = (fullText: string, provider?: string) => {
    const msgId = (Date.now() + 1).toString();
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // For short responses, render instantly for super-fast UX
    if (fullText.length <= 60) {
      setMessages(prev => [
        ...prev,
        {
          id: msgId,
          sender: "bot",
          text: fullText,
          timestamp: timeStr,
          provider: provider
        }
      ]);
      setIsTyping(false);
      return;
    }

    // Initial empty bot message
    setMessages(prev => [
      ...prev,
      {
        id: msgId,
        sender: "bot",
        text: "",
        timestamp: timeStr,
        provider: provider
      }
    ]);

    let idx = 0;
    const interval = setInterval(() => {
      idx += 6; // rapid burst for ultra-fast response feel
      if (idx >= fullText.length) {
        idx = fullText.length;
        clearInterval(interval);
        setMessages(prev =>
          prev.map(m => m.id === msgId ? { ...m, text: fullText } : m)
        );
        setIsTyping(false);
      } else {
        const slice = fullText.slice(0, idx);
        setMessages(prev =>
          prev.map(m => m.id === msgId ? { ...m, text: slice } : m)
        );
      }
    }, 10);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text.trim(),
          history: messages.slice(-6)
        })
      });

      const data = await response.json();
      const reply = data.message || data.response || "দুঃখিত, উত্তর পাওয়া যায়নি। আবার চেষ্টা করুন!";
      
      typeOutResponse(reply, data.provider);
    } catch (err) {
      setIsTyping(false);
      typeOutResponse("দুঃখিত, এই মুহূর্তে AI assistant একটু ব্যস্ত। কয়েক সেকেন্ড পরে আবার চেষ্টা করুন।");
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        sender: "bot",
        text: "চ্যাট ক্লিয়ার হয়েছে! 😄 আমি **Najmul Zayan The Code Wizard**-এর AI অ্যাসিস্ট্যান্ট। বলুন, কী জানতে চান? 🚀",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        provider: "system"
      }
    ]);
  };

  const quickQuestions = [
    "কী কী ওয়েবসাইট সার্ভিস দেন? 💻",
    "ফলের দোকান ও মিষ্টি কেমন? 🍎🍰",
    "পড়াশোনা ও গ্রামের বাড়ি কোথায়? 🎓🏡",
    "একটি হাসির প্রোগ্রামার জোকস শোনাও! 🤣",
    "Najmul Zayan-এর সাথে কীভাবে যোগাযোগ করব? 💬"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full sm:w-[420px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-2rem)] flex flex-col rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl shadow-cyan-950/50 overflow-hidden animate-fadeIn">
      
      {/* Header */}
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 p-[1px] flex items-center justify-center shadow-md">
            <div className="w-full h-full rounded-[7px] bg-slate-950 flex items-center justify-center">
              <Bot className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-sm flex items-center gap-1.5">
              Zayan AI <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300">v2.5</span>
            </h3>
            <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Online • Portfolio Assistant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={clearChat}
            title="Clear Chat"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Body */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/80">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed space-y-1 relative group ${
                msg.sender === "user"
                  ? "bg-cyan-500 text-slate-950 font-medium rounded-br-none"
                  : msg.error
                  ? "bg-rose-950/50 border border-rose-500/30 text-rose-200 rounded-bl-none"
                  : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none"
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>

              {msg.sender === "bot" && (msg.text.includes("najmulzayanx@gmail.com") || msg.text.includes("m.me") || msg.text.includes("যোগাযোগ") || msg.text.includes("মেসেঞ্জার") || msg.text.includes("ইমেইল")) && (
                <div className="pt-2 flex flex-wrap gap-2 border-t border-slate-800/80 mt-2">
                  <a
                    href="https://m.me/najmulzayan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400 transition-all shadow-md shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    মেসেঞ্জারে নক দিন (@najmulzayan)
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="mailto:najmulzayanx@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 text-xs transition-all shrink-0 font-medium"
                  >
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    ইমেইল পাঠান
                  </a>
                </div>
              )}

              <div className="flex items-center justify-between text-[10px] opacity-70 pt-1 font-mono">
                <span>{msg.timestamp}</span>
                {msg.sender === "bot" && (
                  <button
                    onClick={() => handleCopy(msg.id, msg.text)}
                    className="ml-2 hover:opacity-100 flex items-center gap-1"
                  >
                    {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80 w-fit">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce"></span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]"></span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]"></span>
            <span>Zayan AI is thinking...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Direct Contact Action Bar */}
      <div className="px-3 py-2 bg-slate-950 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <a
          href="https://m.me/najmulzayan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold hover:bg-cyan-500/20 hover:border-cyan-400 transition-all shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          মেসেঞ্জারে ইনবক্স করুন (@najmulzayan)
          <ExternalLink className="w-3 h-3 opacity-70" />
        </a>
        <a
          href="mailto:najmulzayanx@gmail.com"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs hover:border-cyan-500/40 hover:text-cyan-400 transition-all shrink-0 font-medium"
        >
          <Mail className="w-3.5 h-3.5 text-cyan-400" />
          najmulzayanx@gmail.com
        </a>
      </div>

      {/* Quick Prompt Suggestions */}
      <div className="px-3 py-2 bg-slate-900/40 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 whitespace-nowrap transition-colors shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask Zayan AI anything..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs sm:text-sm focus:border-cyan-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim() || isTyping}
            className="p-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 disabled:opacity-40 transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
};
