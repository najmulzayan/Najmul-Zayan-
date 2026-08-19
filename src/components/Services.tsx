import React from "react";
import { servicesData } from "../data/services";
import { Globe, Smartphone, Layout, Code, Sliders, Layers, Server, ShieldCheck, UserCheck, CheckCircle2, ArrowRight } from "lucide-react";

export const Services: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Globe": return <Globe className="w-4 h-4 text-cyan-400" />;
      case "Smartphone": return <Smartphone className="w-4 h-4 text-cyan-400" />;
      case "Layout": return <Layout className="w-4 h-4 text-cyan-400" />;
      case "Code": return <Code className="w-4 h-4 text-cyan-400" />;
      case "Sliders": return <Sliders className="w-4 h-4 text-cyan-400" />;
      case "Layers": return <Layers className="w-4 h-4 text-cyan-400" />;
      case "Server": return <Server className="w-4 h-4 text-cyan-400" />;
      case "ShieldCheck": return <ShieldCheck className="w-4 h-4 text-cyan-400" />;
      case "UserCheck": return <UserCheck className="w-4 h-4 text-cyan-400" />;
      default: return <Code className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="services" className="py-12 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Underlined Cyan Heading */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 tracking-tight inline-block">
            Services I Offer
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-cyan-400 rounded-full mt-1.5"></div>
        </div>

        {/* Services Grid - 2 Columns Side-by-Side Box Grid with Traveling Glowing Border Light */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="p-3.5 sm:p-4.5 rounded-2xl bg-slate-900 flex flex-col justify-between space-y-2.5 group relative overflow-visible border border-slate-800/90 shadow-lg"
            >
              {/* Traveling Glowing Border SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl overflow-visible">
                {/* Base track */}
                <rect
                  x="0.75"
                  y="0.75"
                  width="calc(100% - 1.5px)"
                  height="calc(100% - 1.5px)"
                  rx="16"
                  className="fill-none stroke-slate-800/80 stroke-[1.5]"
                />
                {/* Glowing Outer Aura Light */}
                <rect
                  x="0.75"
                  y="0.75"
                  width="calc(100% - 1.5px)"
                  height="calc(100% - 1.5px)"
                  rx="16"
                  pathLength="100"
                  strokeLinecap="round"
                  className="fill-none stroke-cyan-400/60 stroke-[4] [stroke-dasharray:22_78] animate-border-run blur-[2px]"
                />
                {/* Sharp Inner Light Core */}
                <rect
                  x="0.75"
                  y="0.75"
                  width="calc(100% - 1.5px)"
                  height="calc(100% - 1.5px)"
                  rx="16"
                  pathLength="100"
                  strokeLinecap="round"
                  className="fill-none stroke-cyan-300 stroke-[2] [stroke-dasharray:22_78] animate-border-run drop-shadow-[0_0_8px_rgba(34,211,238,1)]"
                />
              </svg>

              {/* Cyan Glow Ambient Background */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all duration-500 pointer-events-none"></div>

              <div className="space-y-2 relative z-10">
                {/* Header Icon + Title + Badge */}
                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-cyan-500/40 transition-colors shrink-0">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-white leading-tight">
                      {service.title}
                    </h3>
                  </div>
                  {service.badge && (
                    <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[9px] font-mono shrink-0 font-semibold">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Short Description */}
                <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                  {service.shortDescription}
                </p>

                {/* Features Checklist */}
                <div className="pt-1 space-y-1 border-t border-slate-800/60">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-[10px] sm:text-[11px] text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-2 border-t border-slate-800/80 mt-1 relative z-10">
                <a
                  href="#contact"
                  className="text-[11px] sm:text-xs font-mono text-cyan-400 hover:text-cyan-300 font-semibold flex items-center justify-between group/link"
                >
                  <span>Request Service</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

