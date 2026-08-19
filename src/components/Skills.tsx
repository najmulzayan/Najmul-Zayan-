import React, { useState, useEffect, useRef } from "react";
import { Database, Shield, Smartphone, Terminal, Code, Cpu } from "lucide-react";
import { motion, useInView } from "motion/react";

interface SkillBar {
  name: string;
  percentage: number;
  category: string;
  levelText: string;
  icon: React.ReactNode;
}

const SkillItem: React.FC<{ skill: SkillBar; index: number }> = ({ skill, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const [currentPercent, setCurrentPercent] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setCurrentPercent(0);
      return;
    }

    let start = 0;
    const duration = 1200; // 1.2s duration
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      const val = Math.round(easedProgress * skill.percentage);

      setCurrentPercent(val);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    const animFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animFrame);
  }, [isInView, skill.percentage]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="p-3.5 sm:p-4.5 rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 space-y-2.5 shadow-lg group relative overflow-hidden flex flex-col justify-between"
    >
      {/* Background Glow */}
      <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-all duration-500 pointer-events-none"></div>

      <div className="flex items-start justify-between gap-2 relative z-10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-cyan-500/40 transition-colors shrink-0">
            {skill.icon}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-white text-xs sm:text-sm truncate leading-snug">
              {skill.name}
            </h3>
            <span className="text-[11px] text-slate-400 font-mono block truncate">
              {skill.levelText}
            </span>
          </div>
        </div>

        {/* Animated Percentage Badge */}
        <div className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono font-bold text-xs shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.15)]">
          {currentPercent}%
        </div>
      </div>

      {/* Animated Progress Bar Container */}
      <div className="relative w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800/80 p-0.5 mt-1">
        {/* Fill bar animating width from 0% to skill.percentage% */}
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-teal-300 shadow-[0_0_10px_rgba(6,182,212,0.85)] transition-all duration-1000 ease-out relative overflow-hidden"
          style={{ width: isInView ? `${skill.percentage}%` : '0%' }}
        >
          {/* Active shimmer line sliding across the bar */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
        </div>
      </div>
    </motion.div>
  );
};

export const Skills: React.FC = () => {
  const skillsList: SkillBar[] = [
    {
      name: "HTML5 & CSS3",
      percentage: 95,
      category: "Web Development",
      levelText: "Proficient",
      icon: (
        <svg className="w-5 h-5 text-cyan-400 fill-current" viewBox="0 0 24 24">
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.625h10.438l.234-2.625H5.808l.702 7.875h8.484l-.358 3.992-2.671.724-2.662-.724-.171-1.922H6.42l.332 3.734 5.213 1.453 5.222-1.453.722-8.086H8.531z" />
        </svg>
      )
    },
    {
      name: "Responsive Web Design",
      percentage: 92,
      category: "Web Development",
      levelText: "Proficient",
      icon: <Smartphone className="w-5 h-5 text-cyan-400" />
    },
    {
      name: "JavaScript (ES6+)",
      percentage: 88,
      category: "Web Development",
      levelText: "Proficient",
      icon: (
        <svg className="w-5 h-5 text-cyan-400 fill-current" viewBox="0 0 24 24">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-.828-.356-.357-.262-.741.025-1.05.352-.392.98-.444 1.51-.237.382.148.723.473.963.882.395-.252.795-.506 1.196-.757-.318-.495-.694-.888-1.21-1.157-1.123-.585-2.784-.44-3.535.474-.436.529-.537 1.259-.283 1.88.358.877 1.258 1.34 2.222 1.745 1.109.467 1.815.783 1.905 1.442.141 1.05-.722 1.623-1.897 1.623-1.38 0-2.052-.777-2.476-1.547-.41.257-.81.514-1.21.771.602 1.152 1.688 1.942 3.612 1.942 2.185 0 3.253-1.152 2.978-2.318zM12.01 11.531h1.536v8.948c0 1.238-.34 2.053-1.802 2.053-.941 0-1.63-.335-2.08-.912.285-.247.57-.492.855-.739.262.336.56.541.975.541.51 0 .716-.364.716-1.122v-8.769z" />
        </svg>
      )
    },
    {
      name: "React.js & Tailwind CSS",
      percentage: 82,
      category: "Web Development",
      levelText: "Intermediate",
      icon: (
        <svg className="w-5 h-5 text-cyan-400 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="4" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)" />
        </svg>
      )
    },
    {
      name: "GitHub & Git Version Control",
      percentage: 85,
      category: "Tools & Platforms",
      levelText: "Proficient",
      icon: (
        <svg className="w-5 h-5 text-cyan-400 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      )
    },
    {
      name: "Python Programming",
      percentage: 78,
      category: "Programming",
      levelText: "Intermediate",
      icon: (
        <svg className="w-5 h-5 text-cyan-400 fill-current" viewBox="0 0 24 24">
          <path d="M11.91 0C5.7 0 6.07 2.68 6.07 2.68V5.3h6.02v.86H3.68S0 5.8 0 12.02c0 6.22 3.2 6.01 3.2 6.01h1.91v-2.73s-.1-3.27 3.26-3.27h5.95s3.1 0 3.1-3.04V3.04S18.1 0 11.91 0zM8.96 1.8c.55 0 .99.44.99.99 0 .55-.44.99-.99.99-.55 0-.99-.44-.99-.99 0-.55.44-.99.99-.99zm3.13 10.42c-6.22 0-5.85 2.68-5.85 2.68V17.5h6.02v.86H3.81s-3.68-.36-3.68 5.86c0 6.22 3.2 6.01 3.2 6.01h1.91v-2.73s-.1-3.27 3.26-3.27h5.95s3.1 0 3.1-3.04v-6.08s.68-3.04-5.51-3.04zm2.95 9.98c.55 0 .99.44.99.99 0 .55-.44.99-.99.99-.55 0-.99-.44-.99-.99 0-.55.44-.99.99-.99z" />
        </svg>
      )
    },
    {
      name: "Database Basics & SQL",
      percentage: 72,
      category: "Database",
      levelText: "Intermediate",
      icon: <Database className="w-5 h-5 text-cyan-400" />
    },
    {
      name: "Ethical Hacking & Cybersecurity",
      percentage: 68,
      category: "Cybersecurity",
      levelText: "Learning",
      icon: <Shield className="w-5 h-5 text-cyan-400" />
    }
  ];

  return (
    <section id="skills" className="py-12 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Underlined Cyan Heading */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 tracking-tight inline-block">
            My Skills & Proficiency
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-cyan-400 rounded-full mt-1.5"></div>
        </div>

        {/* Animated Skill Progress Bars Grid - 2 columns side by side */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {skillsList.map((skill, index) => (
            <SkillItem key={skill.name} skill={skill} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};
