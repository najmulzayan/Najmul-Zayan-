import React, { useState } from "react";
import { projectsData, ProjectItem } from "../data/projects";
import { ProjectModal } from "./ProjectModal";
import { Github, ExternalLink, Info, Star, Wrench, AlertCircle } from "lucide-react";

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("All");

  const categories = ["All", "Web Development", "Cybersecurity", "Programming"];

  const filteredProjects = filterCategory === "All"
    ? projectsData
    : projectsData.filter(p => p.category === filterCategory);

  return (
    <section id="projects" className="py-12 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Underlined Cyan Heading */}
        <div className="mb-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 tracking-tight inline-block">
            Projects & Code Showcase
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-cyan-400 rounded-full mt-1.5"></div>
        </div>

        {/* Global Work In Progress Notification Banner */}
        <div className="mb-6 p-3 sm:p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between gap-3 text-xs text-amber-300 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
            <Wrench className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-semibold text-slate-200">
              🚧 সাইট স্ট্যাটাস: প্রজেক্টগুলোতে বর্তমানে কাজ চলছে (Work In Progress)
            </span>
          </div>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">
            Active Updates
          </span>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                filterCategory === cat
                  ? "bg-cyan-500 text-slate-950 font-bold"
                  : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid - 2 Columns Side-by-Side */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-lg group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div>
                {/* Project Image & Badges */}
                <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 flex flex-wrap items-center gap-1">
                    <span className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-[9px] sm:text-[10px] font-mono text-cyan-400">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded bg-slate-950/90 border border-amber-500/40 text-amber-300 text-[9px] sm:text-[10px] font-mono items-center gap-0.5">
                        <Star className="w-2.5 h-2.5 fill-amber-300" /> Featured
                      </span>
                    )}
                  </div>

                  {/* Pulsating Work In Progress Badge */}
                  <div className="absolute top-2 right-2">
                    <span className="px-1.5 py-0.5 rounded bg-amber-950/90 border border-amber-500/50 text-[9px] font-mono text-amber-300 flex items-center gap-1 backdrop-blur-sm animate-pulse">
                      <span className="w-1 h-1 rounded-full bg-amber-400"></span>
                      <span>কাজ চলছে</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-3 sm:p-4 space-y-1.5">
                  <h3 className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-[9px] sm:text-[10px] font-mono text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-1 py-0.5 rounded bg-slate-950 text-[9px] font-mono text-slate-500">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div 
                className="p-3 sm:p-4 pt-2 flex items-center justify-between gap-1 border-t border-slate-800/80 mt-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-[11px] sm:text-xs font-mono text-cyan-400 hover:underline font-semibold flex items-center gap-1"
                >
                  <Info className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Details
                </button>

                <div className="flex items-center gap-1.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub Code"
                    className="p-1 sm:p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                  <button
                    onClick={() => setSelectedProject(project)}
                    title="Work in progress - Click to view status"
                    className="p-1 sm:p-1.5 rounded-lg bg-slate-800 border border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition-all flex items-center gap-1 text-[11px] font-semibold"
                  >
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Demo (WIP)</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Modal View */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
};

