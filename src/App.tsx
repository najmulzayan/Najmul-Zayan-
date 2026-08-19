import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Cybersecurity } from "./components/Cybersecurity";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { AIAssistant } from "./components/AIAssistant";
import { Bot } from "lucide-react";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else if (theme === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.classList.add("dark");
        root.classList.remove("light");
      } else {
        root.classList.remove("dark");
        root.classList.add("light");
      }
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Sticky Navigation */}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Main Page Sections */}
      <main>
        <Hero onOpenAiAssistant={() => setAiAssistantOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Cybersecurity />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Assistant Trigger Button (Bottom-Right) */}
      {!aiAssistantOpen && (
        <button
          onClick={() => setAiAssistantOpen(true)}
          id="floating-ai-trigger"
          title="Ask Zayan AI"
          className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 text-slate-950 shadow-2xl shadow-cyan-500/40 hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center gap-2 font-mono font-bold text-xs"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-slate-950 group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950 animate-ping"></span>
          </div>
          <span className="hidden sm:inline pr-1 text-slate-950 font-extrabold">Ask Zayan AI</span>
        </button>
      )}

      {/* Embedded Zayan AI Assistant Chat Modal */}
      <AIAssistant
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
      />

    </div>
  );
}
