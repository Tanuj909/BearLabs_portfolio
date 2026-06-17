import { useState } from 'react';
import projectsData from '../../data/projects.json';
import { Eye } from 'lucide-react';
import ProjectModal from '../ProjectModal';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 md:py-32 bg-zinc-900 relative overflow-hidden border-t border-zinc-900">
      {/* Decorative gradient blur orbs */}
      <div className="absolute top-0 right-1/4 w-[30rem] h-[30rem] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Featured Work</span>
          <h2 className="text-3xl md:text-5xl font-black mt-3 mb-6 tracking-tight text-white">
            Our Portfolio
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full mb-6" />
          <p className="text-zinc-400 md:text-lg">
            A showcase of selected projects built with precise layouts, clean code, and robust styling systems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group border border-zinc-800 bg-zinc-900 shadow-2xl transition-all duration-500 hover:border-zinc-700 hover:shadow-cyan-950/10"
            >
              {/* Background Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />

              {/* Gentle shadow overlay overlaying top of image */}
              <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-transparent to-zinc-950/80 transition-opacity duration-300 group-hover:opacity-90" />

              {/* Floating category tag at the top left */}
              <span className="absolute top-6 left-6 px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-zinc-950/60 backdrop-blur border border-zinc-800 text-zinc-300">
                {project.category}
              </span>

              {/* Frost blurred below panel - Title and Button */}
              <div className="absolute bottom-4 left-4 right-4 p-5 rounded-2xl bg-zinc-950/65 backdrop-blur-md border border-zinc-800/80 shadow-2xl flex items-center justify-between gap-4 transform transition-all duration-500 group-hover:-translate-y-2 group-hover:bg-zinc-950/80">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {project.title}
                </h3>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-violet-600 hover:bg-violet-500 text-white transition-all shadow-md shadow-violet-900/10 hover:shadow-violet-900/30 shrink-0 cursor-pointer"
                >
                  <span>View More</span>
                  <Eye size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
