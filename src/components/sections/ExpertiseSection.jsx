import expertiseData from '../../data/expertise.json';

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-24 md:py-32 bg-zinc-900 relative overflow-hidden border-t border-zinc-800">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[45rem] bg-violet-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-400">Core Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-black mt-3 mb-6 tracking-tight text-white">
            {expertiseData.title}
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-500 to-indigo-500 mx-auto rounded-full mb-6" />
          <p className="text-zinc-400 md:text-lg">
            {expertiseData.subtitle}
          </p>
        </div>

        {/* 6 Domains in a single row (flex-wrap) shown as rounded background pills/capsules */}
        <div className="flex flex-wrap items-center justify-center gap-4 max-w-5xl mx-auto">
          {expertiseData.domains.map((domain) => (
            <div
              key={domain.id}
              className="px-6 py-4 rounded-full bg-zinc-950/50 hover:bg-zinc-950/85 text-zinc-100 hover:text-violet-400 text-sm sm:text-base font-extrabold tracking-tight uppercase shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-[1.03] select-none text-center cursor-default"
            >
              {domain.title}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
