import React from "react";
import { cybersecurityData } from "../data/cybersecurity";
import { Shield, Lock, Terminal, ShieldAlert, Eye, ShieldCheck, CheckCircle2 } from "lucide-react";

export const Cybersecurity: React.FC = () => {
  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case "Terminal": return <Terminal className="w-4 h-4 text-cyan-400" />;
      case "ShieldAlert": return <ShieldAlert className="w-4 h-4 text-cyan-400" />;
      case "Lock": return <Lock className="w-4 h-4 text-cyan-400" />;
      case "Eye": return <Eye className="w-4 h-4 text-cyan-400" />;
      default: return <Shield className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="cybersecurity" className="py-12 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Underlined Cyan Heading */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 tracking-tight inline-block">
            Cybersecurity Learning & Research
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-cyan-400 rounded-full mt-1.5"></div>
          <p className="text-slate-400 text-xs sm:text-sm mt-2">
            {cybersecurityData.subtitle}
          </p>
        </div>

        {/* Ethical Pledge Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800/90 mb-6 flex items-start gap-3 shadow-lg">
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Ethical Security Pledge
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {cybersecurityData.pledge}
            </p>
          </div>
        </div>

        {/* Focus Areas - 2 Column Box Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
          {cybersecurityData.focusAreas.map((area, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4.5 rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between space-y-2.5 shadow-lg group relative overflow-hidden"
            >
              {/* Subtle Glow */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-all duration-500 pointer-events-none"></div>

              <div className="space-y-2 relative z-10">
                <div className="flex items-center justify-between gap-1.5">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-cyan-500/40 transition-colors shrink-0">
                    {getTopicIcon(area.iconName)}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[9px] sm:text-[10px] font-mono shrink-0 font-semibold">
                    {area.level}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    {area.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="pt-1.5 border-t border-slate-800/60 space-y-1">
                  {area.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-1.5 text-[10px] sm:text-[11px] text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="leading-tight">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
