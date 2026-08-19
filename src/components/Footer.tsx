import React from "react";
import { Shield, ArrowUp } from "lucide-react";
import { profileData } from "../data/profile";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-6 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand & Copyright */}
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
            <Shield className="w-4 h-4" />
          </div>
          <p className="text-xs font-mono text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} <span className="text-slate-200 font-semibold">{profileData.displayName}</span>. All rights reserved.
          </p>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-400 text-xs font-mono flex items-center gap-1.5 transition-all group shrink-0 cursor-pointer"
          title="Back to Top"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-cyan-400" />
        </button>

      </div>
    </footer>
  );
};
