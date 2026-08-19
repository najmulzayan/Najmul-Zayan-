import React, { useState } from "react";
import { profileData } from "../data/profile";
import { MessageSquare, ExternalLink, Terminal } from "lucide-react";
import profileImage from "../assets/images/najmul_profile_pic_1786563452851.jpg";

interface HeroProps {
  onOpenAiAssistant: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAiAssistant }) => {
  const [messengerModalOpen, setMessengerModalOpen] = useState(false);

  return (
    <section id="home" className="relative pt-24 pb-12 overflow-hidden text-center">
      
      {/* Top Floating Messenger Button (As shown in screenshot top right) */}
      <div className="fixed top-5 right-5 z-40">
        <button
          onClick={() => setMessengerModalOpen(true)}
          title="Contact on Messenger"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-blue-600 via-pink-500 to-purple-600 p-0.5 shadow-lg shadow-pink-500/20 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center cursor-pointer"
        >
          <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
            {/* Messenger Icon SVG */}
            <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.45 5.51 3.727 7.185V22l3.418-1.876c.925.257 1.906.398 2.855.398 5.523 0 10-4.145 10-9.264C22 6.145 17.523 2 12 2zm1.066 12.449l-2.548-2.718-4.972 2.718 5.469-5.806 2.61 2.718 4.91-2.718-5.469 5.806z" />
            </svg>
          </div>
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
        
        {/* Animated Glowing Profile Avatar */}
        <div className="relative mb-6 group cursor-pointer">
          {/* Animated Rotating Gradient Background Ring */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-300 opacity-90 blur-md animate-spin-slow group-hover:opacity-100 transition-opacity"></div>
          
          {/* Main Avatar Container with Glow */}
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-sky-300 to-teal-400 profile-glow-ring transition-transform duration-500 group-hover:scale-[1.03]">
            <img
              src={profileData.avatarUrl || "/profile.jpg"}
              alt={profileData.displayName}
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.dataset.triedImgur) {
                  target.dataset.triedImgur = "true";
                  target.src = "https://i.imgur.com/OV5gDmp.jpg";
                } else {
                  target.src = profileImage;
                }
              }}
              className="w-full h-full rounded-full object-cover border-2 border-slate-950"
            />
          </div>
          {/* Online Active Badge */}
          <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-950 shadow-[0_0_10px_#34d399] animate-pulse"></span>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
          {profileData.displayName}
        </h1>

        {/* Subtitle */}
        <p className="text-slate-300 font-medium text-sm sm:text-base md:text-lg max-w-xl">
          Web Developer | Programmer | Dreamer
        </p>

      </div>

      {/* Messenger Popup Modal */}
      {messengerModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-5 text-left relative shadow-2xl">
            <button
              onClick={() => setMessengerModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-pink-400" />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">{profileData.displayName}</h3>
                <p className="text-xs text-slate-400">Facebook Messenger Direct</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Want to get in touch directly on Messenger or chat with Zayan AI? Choose an option below:
            </p>

            <div className="space-y-3 pt-2">
              <a
                href="https://m.me/najmulzayan"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMessengerModalOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <span>Open in Facebook Messenger</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => {
                  setMessengerModalOpen(false);
                  onOpenAiAssistant();
                }}
                className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-cyan-400 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Terminal className="w-4 h-4" />
                <span>Chat with Zayan AI Assistant</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
