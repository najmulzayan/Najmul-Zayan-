import React, { useState } from "react";
import { profileData } from "../data/profile";
import { socialLinks } from "../data/socials";
import { 
  MapPin, 
  Mail, 
  Github, 
  Linkedin, 
  Facebook, 
  Globe, 
  Twitter, 
  MessageCircle, 
  Briefcase, 
  Rocket, 
  ArrowUpRight, 
  Copy, 
  Check, 
  MessageSquare,
  Sparkles,
  ExternalLink
} from "lucide-react";

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "facebook": return <Facebook className="w-6 h-6 text-[#1877F2]" />;
      case "instagram": return (
        <svg className="w-6 h-6 fill-current text-[#E4405F]" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
      case "tiktok": return (
        <svg className="w-6 h-6 fill-current text-[#00F2FE]" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.57-1.31 1.56-1.31 2.56.02 1.13.68 2.18 1.68 2.68.96.5 2.16.42 3.03-.22.84-.6 1.34-1.62 1.34-2.65.03-3.67.01-7.33.02-11 .01-1.01.01-2.02 0-3.03z" />
        </svg>
      );
      case "github": return <Github className="w-6 h-6 text-white" />;
      case "linkedin": return <Linkedin className="w-6 h-6 text-[#0A66C2]" />;
      case "twitter": return <Twitter className="w-6 h-6 text-[#1DA1F2]" />;
      case "reddit": return <Globe className="w-6 h-6 text-[#FF4500]" />;
      case "snapchat": return <MessageCircle className="w-6 h-6 text-[#FFFC00]" />;
      case "portfolio": return <Briefcase className="w-6 h-6 text-cyan-400" />;
      case "website": return <Rocket className="w-6 h-6 text-cyan-400" />;
      default: return <Globe className="w-6 h-6 text-cyan-400" />;
    }
  };

  const getPlatformStyle = (name: string) => {
    switch (name.toLowerCase()) {
      case "facebook": 
        return {
          bg: "from-blue-600/10 via-slate-900 to-slate-900",
          border: "border-blue-500/30 hover:border-[#1877F2]",
          glow: "hover:shadow-blue-500/20",
          accentBg: "bg-[#1877F2]/10 border-[#1877F2]/30",
          tagColor: "text-[#1877F2]",
        };
      case "instagram": 
        return {
          bg: "from-pink-600/10 via-slate-900 to-slate-900",
          border: "border-pink-500/30 hover:border-[#E4405F]",
          glow: "hover:shadow-pink-500/20",
          accentBg: "bg-[#E4405F]/10 border-[#E4405F]/30",
          tagColor: "text-[#E4405F]",
        };
      case "tiktok": 
        return {
          bg: "from-cyan-600/10 via-slate-900 to-slate-900",
          border: "border-cyan-400/30 hover:border-[#00F2FE]",
          glow: "hover:shadow-cyan-400/20",
          accentBg: "bg-[#00F2FE]/10 border-[#00F2FE]/30",
          tagColor: "text-[#00F2FE]",
        };
      case "github": 
        return {
          bg: "from-slate-700/20 via-slate-900 to-slate-900",
          border: "border-slate-600/40 hover:border-slate-300",
          glow: "hover:shadow-slate-400/20",
          accentBg: "bg-slate-800/80 border-slate-700",
          tagColor: "text-slate-200",
        };
      case "linkedin": 
        return {
          bg: "from-sky-600/10 via-slate-900 to-slate-900",
          border: "border-sky-500/30 hover:border-[#0A66C2]",
          glow: "hover:shadow-sky-500/20",
          accentBg: "bg-[#0A66C2]/10 border-[#0A66C2]/30",
          tagColor: "text-[#0A66C2]",
        };
      case "twitter": 
        return {
          bg: "from-sky-500/10 via-slate-900 to-slate-900",
          border: "border-sky-400/30 hover:border-[#1DA1F2]",
          glow: "hover:shadow-sky-400/20",
          accentBg: "bg-[#1DA1F2]/10 border-[#1DA1F2]/30",
          tagColor: "text-[#1DA1F2]",
        };
      case "reddit": 
        return {
          bg: "from-orange-600/10 via-slate-900 to-slate-900",
          border: "border-orange-500/30 hover:border-[#FF4500]",
          glow: "hover:shadow-orange-500/20",
          accentBg: "bg-[#FF4500]/10 border-[#FF4500]/30",
          tagColor: "text-[#FF4500]",
        };
      case "snapchat": 
        return {
          bg: "from-yellow-500/10 via-slate-900 to-slate-900",
          border: "border-yellow-400/30 hover:border-[#FFFC00]",
          glow: "hover:shadow-yellow-400/20",
          accentBg: "bg-[#FFFC00]/10 border-[#FFFC00]/30",
          tagColor: "text-[#FFFC00]",
        };
      default: 
        return {
          bg: "from-cyan-500/10 via-slate-900 to-slate-900",
          border: "border-cyan-500/30 hover:border-cyan-400",
          glow: "hover:shadow-cyan-500/20",
          accentBg: "bg-cyan-500/10 border-cyan-500/30",
          tagColor: "text-cyan-400",
        };
    }
  };

  return (
    <section id="contact" className="py-16 relative bg-slate-950/70 border-t border-slate-800/80">
      {/* Background Accent Lights */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Networks & Contact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connect With <span className="text-cyan-400">Najmul Zayan</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Stay connected across all official social platforms, developer profiles, and direct contact channels.
          </p>
        </div>

        {/* Top Direct Contact Cards (Email & Location) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          
          {/* Email Card with Copy Action */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 shadow-xl flex items-center justify-between group">
            <div className="flex items-center gap-3.5">
              <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block font-semibold">Direct Email</span>
                <a 
                  href={`mailto:${profileData.email}`}
                  className="text-sm sm:text-base text-white font-mono font-bold hover:text-cyan-400 hover:underline block truncate"
                >
                  {profileData.email}
                </a>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              title="Copy Email Address"
              className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all shrink-0 flex items-center gap-1.5 text-xs font-mono cursor-pointer ml-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold hidden sm:inline">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Location Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-950/30 via-slate-900 to-slate-900 border border-rose-500/30 hover:border-rose-400 transition-all duration-300 shadow-xl flex items-center gap-3.5 group">
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 shrink-0 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-rose-400 uppercase tracking-wider block font-semibold">Current Location</span>
              <p className="text-sm sm:text-base text-white font-bold">
                {profileData.location}
              </p>
            </div>
          </div>

        </div>

        {/* Social Media Platforms - Compact Box Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>Social Media Profiles</span>
            </h3>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
              {socialLinks.length} Platforms
            </span>
          </div>

          {/* Forced 3 Columns Grid Side-by-Side across all screens */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
            {socialLinks.map((social) => {
              const style = getPlatformStyle(social.platform);
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-br ${style.bg} border ${style.border} shadow-md ${style.glow} transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1 relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <div className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl ${style.accentBg} shrink-0 group-hover:scale-110 transition-transform`}>
                      {getSocialIcon(social.platform)}
                    </div>
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                      {social.platform}
                    </h4>
                    <p className={`text-[10px] sm:text-[11px] font-mono font-medium ${style.tagColor} truncate mt-0.5`}>
                      {social.handle}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};



