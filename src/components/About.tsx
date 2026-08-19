import React from "react";
import { profileData } from "../data/profile";
import { UserCheck, GraduationCap, Building2, ShieldCheck } from "lucide-react";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-12 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Underlined Cyan Heading (Exact match to screenshot 1) */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 tracking-tight inline-block">
            About Me
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-cyan-400 rounded-full mt-1.5"></div>
        </div>

        {/* Bio Text Paragraphs (Exact content from screenshot 1) */}
        <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
          <p>
            My name is Najmul Zayan, officially Md Najmul Islam. I live in Dhakaya Para village, Kaliganj Union, Debiganj Upazila, Panchagarh District, Bangladesh. I work with website development and love to learn about new technologies. Alongside my education, I help with my father&apos;s business.
          </p>

          <p>
            I completed SSC from Kaliganj Pradhanabad Chaliya Dakhil Madrasa, and currently I&apos;m studying at Kaliganj BMT College. I&apos;m passionate about programming, web development, and have interest in ethical hacking and cybersecurity.
          </p>
        </div>

        {/* Additional Highlights Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-800/80">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
            <UserCheck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs text-slate-300 font-medium">Web Developer</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
            <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs text-slate-300 font-medium">BMT College</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
            <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs text-slate-300 font-medium">Family Business</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs text-slate-300 font-medium">Ethical Hacking</span>
          </div>
        </div>

      </div>
    </section>
  );
};
