import React from "react";
import { educationData } from "../data/education";
import { GraduationCap, MapPin, Calendar, Award, CheckCircle2 } from "lucide-react";

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-12 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Underlined Cyan Heading */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 tracking-tight inline-block">
            Academic Background & Education Journey
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-cyan-400 rounded-full mt-1.5"></div>
        </div>

        {/* 2-Column Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between space-y-3 shadow-lg group relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-all duration-500 pointer-events-none"></div>

              <div className="space-y-2.5 relative z-10">
                {/* Header Status & Period */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-mono font-bold ${
                      edu.status === "Currently Enrolled"
                        ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                        : "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
                    }`}
                  >
                    {edu.status === "Currently Enrolled" && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    )}
                    {edu.status}
                  </span>

                  <div className="flex items-center gap-1 text-[11px] sm:text-xs font-mono text-slate-400">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                {/* Degree & Institution */}
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                    <span>{edu.institution}</span>
                  </p>
                </div>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-400 font-mono">
                  <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                  <span className="truncate">{edu.location}</span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-slate-800/60">
                  {edu.description}
                </p>

                {/* Highlights / Achievements */}
                {edu.achievements && (
                  <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                    <h4 className="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-wider font-bold flex items-center gap-1">
                      <Award className="w-3 h-3 text-cyan-400" /> Key Highlights
                    </h4>
                    <div className="space-y-1">
                      {edu.achievements.map((ach, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-[11px] sm:text-xs text-slate-300">
                          <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

