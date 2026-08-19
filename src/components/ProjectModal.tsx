import React from "react";
import { ProjectItem } from "../data/projects";
import { X, ExternalLink, Github, ShieldCheck, CheckCircle2, Wrench, AlertTriangle, Clock } from "lucide-react";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-7 space-y-5 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Image */}
        <div className="relative w-full h-48 sm:h-64 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-slate-950/90 border border-slate-700 text-xs font-mono text-cyan-400 backdrop-blur-md">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-950/90 border border-amber-500/50 text-xs font-mono text-amber-300 backdrop-blur-md flex items-center gap-1.5 font-bold animate-pulse">
              <Wrench className="w-3.5 h-3.5 text-amber-400" />
              <span>কাজ চলছে • Under Development</span>
            </span>
          </div>
        </div>

        {/* Under Development Highlight Banner */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-amber-950/30 via-slate-900 to-amber-950/20 border border-amber-500/40 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-amber-300">
                প্রজেক্ট স্ট্যাটাস: কাজ চলমান (Work in Progress)
              </h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Active Dev
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              এই প্রজেক্টটির উন্নয়ন ও নতুন ফিচার যোগ করার কাজ বর্তমানে সক্রিয়ভাবে চলছে। খুব দ্রুতই এর পূর্ণাঙ্গ লাইভ ভার্সন উন্মুক্ত করা হবে।
            </p>
          </div>
        </div>

        {/* Title & Date */}
        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-100">{project.title}</h3>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-cyan-400" /> Year {project.date}
            </span>
          </div>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{project.fullDescription}</p>
        </div>

        {/* Technologies Badges */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">Technologies Used</h4>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700/80 text-slate-300 text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">Key Features</h4>
          <div className="space-y-2">
            {project.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Highlights if present */}
        {project.securityHighlights && project.securityHighlights.length > 0 && (
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-2">
            <h4 className="text-xs font-mono text-purple-300 uppercase tracking-wider font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>Security & Architecture Highlights</span>
            </h4>
            <ul className="space-y-1 list-disc list-inside text-xs text-slate-300">
              {project.securityHighlights.map((sec, idx) => (
                <li key={idx}>{sec}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Repository</span>
          </a>
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-cyan-500 to-blue-600 hover:from-amber-400 hover:to-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Preview Demo (WIP)</span>
          </a>
        </div>

      </div>
    </div>
  );
};
