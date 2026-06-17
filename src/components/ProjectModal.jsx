import { X, Globe, Code, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Dark Overlay with blur */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-850 rounded-[2rem] overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Cover Image */}
        <div className="relative w-full h-48 sm:h-56 shrink-0 border-b border-zinc-800">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-black/40" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-950/60 backdrop-blur border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all focus:outline-none"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          {/* Floating Category Badge */}
          <span className="absolute bottom-4 left-6 px-3 py-1 rounded-full text-[10px] font-bold bg-violet-600/90 text-white uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Title & Description */}
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-3">
              {project.title}
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features Bullet List */}
          <div>
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
              Key Features
            </h4>
            <ul className="space-y-2.5">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-violet-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Categories Grid */}
          <div>
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
              Architecture & Tech Stack
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Frontend Card */}
              <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">Frontend</span>
                <span className="text-xs font-medium text-zinc-300">{project.techStack.frontend}</span>
              </div>

              {/* Backend Card */}
              <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Backend</span>
                <span className="text-xs font-medium text-zinc-300">{project.techStack.backend}</span>
              </div>

              {/* Database Card */}
              <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Database</span>
                <span className="text-xs font-medium text-zinc-300">{project.techStack.database}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="p-6 bg-zinc-950/60 border-t border-zinc-850 flex flex-col sm:flex-row gap-3 items-center justify-end shrink-0">
          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-sm font-semibold text-zinc-300 hover:text-white transition-colors w-full sm:w-auto"
          >
            <Code size={16} />
            <span>Source Repository</span>
          </a>

          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-bold text-white transition-colors shadow-lg shadow-violet-900/10 w-full sm:w-auto"
          >
            <Globe size={16} />
            <span>Launch Live App</span>
          </a>
        </div>
      </div>
    </div>
  );
}
